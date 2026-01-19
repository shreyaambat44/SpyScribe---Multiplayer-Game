// const path = require('path');
// const http = require('http');
// const express = require('express');
// const socketio = require('socket.io');
// const formatMessage = require('./utils/messages');
// const { userJoin, getCurrentUser, userLeave, getRoomUsers, users } = require('./utils/users');

// const app = express();
// const server = http.createServer(app);
// const io = socketio(server);

// app.use(express.static(path.join(__dirname, 'changes2')));

// app.get('/users/count', (req, res) => {
//   const room = req.query.room;
//   const roomUsers = getRoomUsers(room);
//   res.json({ count: roomUsers.length });
// });

// // Add word pairs
// const wordPairs = [
//   ["Coffee", "Harpic"],
//   ["Sunshine", "Storm"],
//   ["Chocolate", "Medicine"],
//   ["Diamond", "Coal"],
//   ["Ocean", "Desert"],
//   ["Library", "Landfill"],
//   ["Pillow", "Rock"],
//   ["Soap", "Mud"],
//   ["Honey", "Vinegar"],
//   ["Flower", "Weed"]
// ];

// io.on('connection', socket => {
//   socket.on('joinRoom', ({ username, room }) => {
//     const user = userJoin(socket.id, username, room);
//     socket.join(user.room);

//     socket.emit('message', formatMessage('SpyScribe Bot', 'Welcome to SpyScribe!'));
//     socket.broadcast.to(user.room).emit('message', formatMessage('SpyScribe Bot', `${user.username} has joined the chat`));
//     io.to(user.room).emit('roomUsers', {
//       room: user.room,
//       users: getRoomUsers(user.room)
//     });

//     socket.on('startGameRequest', () => {
//       const room = getCurrentUser(socket.id).room;
//       const roomUsers = getRoomUsers(room);

//       // Choose a random word pair
//       const randomPair = wordPairs[Math.floor(Math.random() * wordPairs.length)];
//       const spyWord = randomPair[1]; // The second word is the spy's word
//       const comradeWord = randomPair[0]; // The first word is the comrades' word

//       // Choose a random index to assign the spy word
//       const randomIndex = Math.floor(Math.random() * roomUsers.length);

//       // Assign words to each user
//       roomUsers.forEach((user, index) => {
//         const word = index === randomIndex ? spyWord : comradeWord;
//         io.to(user.id).emit('startGame', { word });
//       });
//     });

//     socket.on('chatMessage', msg => {
//       const user = getCurrentUser(socket.id);
//       io.to(user.room).emit('message', formatMessage(user.username, msg));
//     });

//     socket.on('votePlayer', votedPlayer => {
//       const user = getCurrentUser(socket.id);
//       io.to(user.room).emit('message', formatMessage('SpyScribe Bot', `${user.username} voted for ${votedPlayer}`));
//     });

//     socket.on('disconnect', () => {
//       const user = userLeave(socket.id);
//       if (user) {
//         io.to(user.room).emit('message', formatMessage('SpyScribe Bot', `${user.username} has left the chat `));
//         io.to(user.room).emit('roomUsers', {
//           room: user.room,
//           users: getRoomUsers(user.room)
//         });
//       }
//     });
//   });
// });

// const PORT = process.env.PORT || 4000;
// server.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const path = require('path');
const http = require('http');
const express = require('express');
const socketio = require('socket.io');
const formatMessage = require('./utils/messages');
const { userJoin, getCurrentUser, userLeave, getRoomUsers, users } = require('./utils/users');

const app = express();
const server = http.createServer(app);
const io = socketio(server);

app.use(express.static(path.join( __dirname, 'public')));

app.get('/users/count', (req, res) => {
  const room = req.query.room;
  const roomUsers = getRoomUsers(room);
  res.json({ count: roomUsers.length });
});

const wordPairs = [
  ["Coffee", "Harpic"],
  ["Sunshine", "Storm"],
  ["Chocolate", "Medicine"],
  ["Diamond", "Coal"],
  ["Ocean", "Desert"],
  ["Library", "Landfill"],
  ["Pillow", "Rock"],
  ["Soap", "Mud"],
  ["Honey", "Vinegar"],
  ["Flower", "Weed"]
];

// Add rooms object to track game states
const rooms = {};

io.on('connection', socket => {
  socket.on('joinRoom', ({ username, room }) => {
    // Check if the game is already in progress
    if (rooms[room] && rooms[room].gameStarted) {
      socket.emit('gameInProgress'); // Alert the new player
      return; // Do not proceed with joining the room
    }

    const user = userJoin(socket.id, username, room);
    socket.join(user.room);

    // Initialize room state if it doesn't exist
    if (!rooms[user.room]) {
      rooms[user.room] = { gameStarted: false };
    }

    socket.emit('message', formatMessage('SpyScribe Bot', 'Welcome to SpyScribe!'));
    socket.broadcast.to(user.room).emit('message', formatMessage('SpyScribe Bot', `${user.username} has joined the chat`));
    io.to(user.room).emit('roomUsers', {
      room: user.room,
      users: getRoomUsers(user.room)
    });

    socket.on('startGameRequest', () => {
      const room = getCurrentUser(socket.id).room;
      const roomUsers = getRoomUsers(room);

      // Set gameStarted to true
      rooms[room].gameStarted = true;

      const randomPair = wordPairs[Math.floor(Math.random() * wordPairs.length)];
      const spyWord = randomPair[1];
      const comradeWord = randomPair[0];

      const randomIndex = Math.floor(Math.random() * roomUsers.length);

      roomUsers.forEach((user, index) => {
        const word = index === randomIndex ? spyWord : comradeWord;
        io.to(user.id).emit('startGame', { word });
      });
    });

    socket.on('chatMessage', msg => {
      const user = getCurrentUser(socket.id);
      io.to(user.room).emit('message', formatMessage(user.username, msg));
    });

    socket.on('votePlayer', votedPlayer => {
      const user = getCurrentUser(socket.id);
      io.to(user.room).emit('message', formatMessage('SpyScribe Bot', `${user.username} voted for ${votedPlayer}`));
    });

    socket.on('disconnect', () => {
      const user = userLeave(socket.id);
      if (user) {
        io.to(user.room).emit('message', formatMessage('SpyScribe Bot', `${user.username} has left the chat `));
        io.to(user.room).emit('roomUsers', {
          room: user.room,
          users: getRoomUsers(user.room)
        });
      }
    });
  });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));