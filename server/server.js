const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");
const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;
const rooms = new Map();
const bank = [
["En quelle année YouTube a-t-il été créé ?","2005",["2002","2005","2008","2010"],"YouTube"],
["Quel réseau social s'appelait auparavant Musical.ly ?","TikTok",["Instagram","TikTok","Snapchat","Twitch"],"TikTok"],
["En quelle année Instagram a-t-il été lancé ?","2010",["2008","2010","2012","2015"],"Instagram"],
["Qui a créé Facebook ?","Mark Zuckerberg",["Bill Gates","Mark Zuckerberg","Steve Jobs","Jack Dorsey"],"Facebook"],
["Comment s'appelle le format vidéo court de YouTube ?","Shorts",["Reels","Shorts","Stories","Clips"],"YouTube"],
["Que signifie « DM » ?","Message privé",["Donnée mobile","Message privé","Mode direct","Document média"],"Culture web"],
["Quel site est connu pour ses pages modifiables par les internautes ?","Wikipédia",["Netflix","Wikipédia","Spotify","Vinted"],"Internet"],
["Quel réseau est historiquement associé au hashtag ?","Twitter",["Twitter","WhatsApp","YouTube","Discord"],"X / Twitter"],
["Quel service est connu pour le streaming de jeux vidéo ?","Twitch",["Twitch","Dropbox","Shazam","Waze"],"Internet"],
["Que désigne un mème Internet ?","Un contenu humoristique repris et partagé",["Un antivirus","Un contenu humoristique repris et partagé","Un mot de passe","Un navigateur"],"Culture web"],
["Quel navigateur est développé par Google ?","Chrome",["Firefox","Safari","Chrome","Edge"],"Internet"],
["En quelle année Twitter a-t-il été lancé ?","2006",["2004","2006","2009","2011"],"X / Twitter"]
];
const shuffle = a => [...a].sort(() => Math.random() - 0.5);
app.use(express.static(path.join(__dirname, "..", "www")));
app.get("/health", (_req, res) => res.json({ ok: true, rooms: rooms.size }));
function publicPlayers(room) { return [...room.players.values()].map(p => ({ name: p.name, score: p.score, finished: p.finished })).sort((a,b) => b.score-a.score); }
function sendPlayers(code) { const room=rooms.get(code); if(room) io.to(code).emit("players-update", publicPlayers(room)); }
io.on("connection", socket => {
  socket.on("create-room", ({name}) => {
    let code; do { code=Math.random().toString(36).slice(2,8).toUpperCase(); } while(rooms.has(code));
    const questions=shuffle(bank).slice(0,10);
    const room={host:socket.id,status:"waiting",questions,players:new Map()};
    room.players.set(socket.id,{name:String(name||"Joueur").slice(0,18),score:0,index:0,finished:false});
    rooms.set(code,room); socket.join(code); socket.data.room=code;
    socket.emit("room-created",{code,questions,players:publicPlayers(room)}); sendPlayers(code);
  });
  socket.on("join-room",({name,code})=>{
    code=String(code||"").toUpperCase(); const room=rooms.get(code);
    if(!room||room.status!=="waiting"){socket.emit("room-error","Code invalide ou partie déjà commencée.");return;}
    if(room.players.size>=20){socket.emit("room-error","Ce salon est complet (20 joueurs maximum).");return;}
    room.players.set(socket.id,{name:String(name||"Joueur").slice(0,18),score:0,index:0,finished:false});
    socket.join(code);socket.data.room=code;
    socket.emit("room-joined",{code,questions:room.questions,players:publicPlayers(room)});sendPlayers(code);
  });
  socket.on("start-room",({code})=>{
    const room=rooms.get(code);if(!room||room.host!==socket.id||room.status!=="waiting")return;
    room.status="playing";io.to(code).emit("game-started",{questions:room.questions});
  });
  socket.on("answer",({code,answer,questionIndex})=>{
    const room=rooms.get(code),p=room?.players.get(socket.id);
    if(!room||room.status!=="playing"||!p||p.finished||questionIndex!==p.index||questionIndex<0||questionIndex>=10)return;
    if(answer===room.questions[questionIndex][1])p.score++;
    p.index++;io.to(code).emit("leaderboard",publicPlayers(room));
  });
  socket.on("finished",({code})=>{
    const room=rooms.get(code),p=room?.players.get(socket.id);if(!room||!p)return;
    p.finished=true;const leaderboard=publicPlayers(room);
    io.to(code).emit("player-finished",{leaderboard});io.to(code).emit("leaderboard",leaderboard);
  });
  socket.on("leave-room",()=>leave(socket));
  socket.on("disconnect",()=>leave(socket));
});
function leave(socket){
  const code=socket.data.room;if(!code)return;const room=rooms.get(code);socket.data.room=null;socket.leave(code);
  if(!room)return;room.players.delete(socket.id);
  if(room.players.size===0){rooms.delete(code);return;}
  if(room.host===socket.id)room.host=room.players.keys().next().value;
  sendPlayers(code);
}
server.listen(PORT,"0.0.0.0",()=>console.log("SOCIAL QUIZ disponible sur http://localhost:"+PORT));
