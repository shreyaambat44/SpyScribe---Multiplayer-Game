// const chatForm = document.getElementById('chat-form');
// const chatMessages = document.querySelector('.chat-messages');
// const roomName = document.getElementById('room-name');
// const userList = document.getElementById('users');

// // Get username and room from URL
// const { username, room } = Qs.parse(location.search, {
//   ignoreQueryPrefix: true
// });

// const socket = io();

// // Join game room
// socket.emit('joinRoom', { username, room });

// // Get room and users
// socket.on('roomUsers', ({ room, users }) => {
//   outputRoomName(room);
//   outputUsers(users);
// });

// // Message from server
// socket.on('message', message => {
//   outputMessage(message);
// });

// // Message submit
// chatForm.addEventListener('submit', e => {
//   e.preventDefault();
//   const msg = e.target.elements.msg.value;
//   socket.emit('chatMessage', msg);
//   e.target.elements.msg.value = '';
//   e.target.elements.msg.focus();
// });

// socket.on("startGame", (data) => {
//   const assignedWord = data.word;
//   displayWord(assignedWord);
// });

// function displayWord(word) {
//   const wordElement = document.querySelector('.word');
//   wordElement.textContent = word;
// }

// function outputMessage(message) {
//   const div = document.createElement('div');
//   div.classList.add('message');
//   div.innerHTML = `<p class="meta">${message.username} <span>${message.time}</span></p>
//                    <p class="text">${message.text}</p>`;
//   document.querySelector('.chat-messages').appendChild(div);
// }

// function outputRoomName(room) {
//   roomName.innerHTML = room;
// }

// function outputUsers(users) {
//   userList.innerHTML = `
//     ${users.map(user => `<li>${user.username}</li>`).join('')}
//   `;
// }

// function getCurrentRoom() {
//   return room;
// }

// window.getCurrentRoom = getCurrentRoom;

// function populateVoteList(users) {
//   voteList.innerHTML = `
//     ${users.map(user => `<li><button class="vote-player">${user.username}</button></li>`).join('')}
//   `;
// }

// // Show vote popup
// voteBtn.addEventListener('click', () => {
//   votePopup.style.display = 'flex';
// });

// // Close vote popup
// closeBtn.addEventListener('click', () => {
//   votePopup.style.display = 'none';
// });

// closeVotePopupBtn.addEventListener('click', () => {
//   votePopup.style.display = 'none';
// });

// // Vote for player
// voteList.addEventListener('click', (e) => {
//   if (e.target.classList.contains('vote-player')) {
//     const votedPlayer = e.target.textContent;
//     socket.emit('votePlayer', votedPlayer);
//     votePopup.style.display = 'none';
//   }
// });









// const chatForm = document.getElementById('chat-form');
// const chatMessages = document.querySelector('.chat-messages');
// const roomName = document.getElementById('room-name');
// const userList = document.getElementById('users');

// // Get username and room from URL
// const { username, room } = Qs.parse(location.search, {
//   ignoreQueryPrefix: true
// });

// const socket = io();

// // Join game room
// socket.emit('joinRoom', { username, room });

// // Get room and users
// socket.on('roomUsers', ({ room, users }) => {
//   outputRoomName(room);
//   outputUsers(users);
// });

// // Message from server
// socket.on('message', message => {
//   outputMessage(message);
// });

// // Message submit
// chatForm.addEventListener('submit', e => {
//   e.preventDefault();
//   const msg = e.target.elements.msg.value;
//   socket.emit('chatMessage', msg);
//   e.target.elements.msg.value = '';
//   e.target.elements.msg.focus();
// });

// socket.on("startGame", (data) => {
//   const assignedWord = data.word;
//   displayWord(assignedWord);
// });

// function displayWord(word) {
//   const wordElement = document.querySelector('.word');
//   wordElement.textContent = word;
// }

// function outputMessage(message) {
//   const div = document.createElement('div');
//   div.classList.add('message');
//   div.innerHTML = `<p class="meta">${message.username} <span>${message.time}</span></p>
//                    <p class="text">${message.text}</p>`;
//   document.querySelector('.chat-messages').appendChild(div);
// }

// function outputRoomName(room) {
//   roomName.innerHTML = room;
// }

// function outputUsers(users) {
//   userList.innerHTML = `
//     ${users.map(user => `<li>${user.username}</li>`).join('')}
//   `;
// }

// function getCurrentRoom() {
//   return room;
// }

// window.getCurrentRoom = getCurrentRoom;

// // Vote functionality
// const voteBtn = document.querySelector('.vote-btn');
// const votePopup = document.getElementById('vote-popup');
// const voteList = document.getElementById('vote-list');
// const closeBtn = document.getElementById('close-popup');
// const closeVotePopupBtn = document.getElementById('close-vote-popup');

// voteBtn.addEventListener('click', () => {
//   votePopup.style.display = 'flex';
// });

// closeBtn.addEventListener('click', () => {
//   votePopup.style.display = 'none';
// });

// closeVotePopupBtn.addEventListener('click', () => {
//   votePopup.style.display = 'none';
// });

// socket.on('voteScreen', (players) => {
//   populateVoteList(players);
// });

// function populateVoteList(players) {
//   voteList.innerHTML = `
//     ${players.map(player => `<li><button class="vote-player">${player.username}</button></li>`).join('')}
//   `;

//   const voteButtons = document.querySelectorAll('.vote-player');
//   voteButtons.forEach(button => {
//     button.addEventListener('click', () => {
//       const votedPlayer = button.textContent;
//       socket.emit('votePlayer', votedPlayer);
//       votePopup.style.display = 'none';
//     });
//   });
// }

/////// old code//////////////////////////////////////////////////////////////////

const chatForm = document.getElementById('chat-form');
const chatMessages = document.querySelector('.chat-messages');
const roomName = document.getElementById('room-name');
const userList = document.getElementById('users');
const voteBtn = document.querySelector('.vote-btn');
const votePopup = document.getElementById('vote-popup');
const closeBtn = document.getElementById('close-popup');
const voteList = document.getElementById('vote-list');

// Get username and room from URL
const { username, room } = Qs.parse(location.search, {
  ignoreQueryPrefix: true
});

const socket = io();

// Join game room
socket.emit('joinRoom', { username, room });

// Get room and users
socket.on('roomUsers', ({ room, users }) => {
  outputRoomName(room);
  outputUsers(users);
  populateVoteList(users);
});

// Message from server
socket.on('message', message => {
  outputMessage(message);
});


socket.on('redirect', data => {
  window.location.href = data.url; // Redirect to the appropriate page (comrade.html or spy.html)
});

//new code
socket.on('gameInProgress', () => {
  alert('The game is already in progress. Please join another room.');
  window.location.href = 'join.html'; // Redirect to the join room page
});


// Message submit
chatForm.addEventListener('submit', e => {
  e.preventDefault();
  const msg = e.target.elements.msg.value;
  socket.emit('chatMessage', msg);
  e.target.elements.msg.value = '';
  e.target.elements.msg.focus();
});

socket.on("startGame", (data) => {
  const assignedWord = data.word;
  displayWord(assignedWord);
});

function displayWord(word) {
  const wordElement = document.querySelector('.word');
  wordElement.textContent = word;
}

function outputMessage(message) {
  const div = document.createElement('div');
  div.classList.add('message');
  div.innerHTML = `<p class="meta">${message.username} <span>${message.time}</span></p>
                   <p class="text">${message.text}</p>`;
  document.querySelector('.chat-messages').appendChild(div);
}

function outputRoomName(room) {
  roomName.innerHTML = room;
}

function outputUsers(users) {
  userList.innerHTML = `
    ${users.map(user => `<li>${user.username}</li>`).join('')}
  `;
}

function populateVoteList(users) {
    voteList.innerHTML = `
      ${users.map(user => `<li><button class="vote-player">${user.username}</button></li>`).join('')}
    `;
  }

  // Show vote popup
  voteBtn.addEventListener('click', () => {
    votePopup.style.display = 'flex';
  });
  
  // Close vote popup
  closeBtn.addEventListener('click', () => {
    votePopup.style.display = 'none';
  });

function getCurrentRoom() {
  return room;
}

// Vote for player
voteList.addEventListener('click', (e) => {
    if (e.target.classList.contains('vote-player')) {
      const votedPlayer = e.target.textContent;
      socket.emit('votePlayer', votedPlayer);
      votePopup.style.display = 'none';
    }
  });

window.getCurrentRoom = getCurrentRoom;







































































































































// // Vote functionality
// const voteBtn = document.querySelector('.vote-btn');
// const votePopup = document.getElementById('vote-popup');
// const voteList = document.getElementById('vote-list');
// const closeBtn = document.getElementById('close-popup');
// const closeVotePopupBtn = document.getElementById('close-vote-popup');

// voteBtn.addEventListener('click', () => {
//   votePopup.style.display = 'flex';
// });

// closeBtn.addEventListener('click', () => {
//   votePopup.style.display = 'none';
// });

// closeVotePopupBtn.addEventListener('click', () => {
//   votePopup.style.display = 'none';
// });

// socket.on('voteScreen', (players) => {
//   populateVoteList(players);
// });

// function populateVoteList(players) {
//   voteList.innerHTML = ''; // Clear the list before populating

//   players.forEach(player => {
//     const li = document.createElement('li');
//     const button = document.createElement('button');
//     button.textContent = player.username;
//     button.addEventListener('click', () => {
//       socket.emit('votePlayer', player.username);
//       votePopup.style.display = 'none';
//     });
//     li.appendChild(button);
//     voteList.appendChild(li);
//   });
// }