// let disableStartBtn = document.getElementsByClassName('start-btn');

// function check(){
//   window.location.href = "index.html";
// }

// async function getUserCount(room) {
//   const response = await fetch(`/users/count?room=${room}`);
//   const data = await response.json();
//   return data.count;
// }

// async function startGame() {
//   const room = window.getCurrentRoom(); // Get the current room name
//   const numPlayers = await getUserCount(room);
//   console.log('Clicked start button ');
//   console.log(`Number of players: ${numPlayers}`);
//   if(numPlayers < 3){
//     alert("There should be at least three players to start the game.");
//   } else {
//     // disableStartBtn[0].disabled = true;
//     socket.emit('startGameRequest'); // Request game start from server
//   }
// }

// let words= ['Coffee', 'Harpic'];

// document.querySelector('.start-btn').addEventListener('click', startGame);

let disableStartBtn = document.getElementsByClassName('start-btn');

function check(){
  window.location.href = "index.html";
}

async function getUserCount(room) {
  const response = await fetch(`/users/count?room=${room}`);
  const data = await response.json();
  return data.count;
}

async function startGame() {
  const room = window.getCurrentRoom(); // Get the current room name
  const numPlayers = await getUserCount(room);
  console.log('Clicked start button ');
  console.log(`Number of players: ${numPlayers}`);
  if(numPlayers < 3){
    alert("There should be at least three players to start the game.");
  } else {
    // disableStartBtn[0].disabled = true;
    socket.emit('startGameRequest'); // Request game start from server
  }
}

document.querySelector('.start-btn').addEventListener('click', startGame);