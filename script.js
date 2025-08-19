let userEmail = null;
let players = [];
let selectedSquad = [];

function login() {
  const emailInput = document.getElementById('email').value;
  if (!emailInput) {
    alert("Please enter an email!");
    return;
  }
  userEmail = emailInput;
  localStorage.setItem("user", userEmail);
  document.getElementById("welcome").innerText = "Welcome, " + userEmail;
  document.getElementById("squad").style.display = "block";
}

function importCSV(event) {
  const file = event.target.files[0];
  const reader = new FileReader();
  reader.onload = function(e) {
    const rows = e.target.result.split('\n').map(r => r.split(','));
    players = rows.map(r => ({name: r[0], position: r[1], price: parseFloat(r[2])}));
    displayPlayers();
  };
  reader.readAsText(file);
}

function displayPlayers() {
  const list = document.getElementById("playerList");
  list.innerHTML = "";
  players.forEach((p, index) => {
    if (!p.name) return;
    const div = document.createElement("div");
    div.className = "player";
    div.innerHTML = `${p.name} - ${p.position} - ${p.price}M 
      <button onclick="addPlayer(${index})">Add</button>`;
    list.appendChild(div);
  });
}

function addPlayer(index) {
  if (selectedSquad.length >= 8) {
    alert("Squad is full! Max 8 players.");
    return;
  }
  selectedSquad.push(players[index]);
  alert(players[index].name + " added to squad!");
}

function finalizeSquad() {
  if (selectedSquad.length !== 8) {
    alert("You must pick exactly 8 players!");
    return;
  }
  alert("Squad finalized for " + userEmail);
  saveToLeaderboard();
}

function saveToLeaderboard() {
  let leaderboard = JSON.parse(localStorage.getItem("leaderboard") || "[]");
  leaderboard.push({user: userEmail, squad: selectedSquad, points: 0});
  localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
  showLeaderboard();
}

function showLeaderboard() {
  document.getElementById("leaderboard").style.display = "block";
  let leaderboard = JSON.parse(localStorage.getItem("leaderboard") || "[]");
  const div = document.getElementById("leaderboardTable");
  div.innerHTML = "<ul>" + leaderboard.map(e => `<li>${e.user} - ${e.points} pts</li>`).join("") + "</ul>";
}
