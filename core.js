let state = {
  gold: 100,
  people: 60,
  army: 50,
  faith: 40,
  year: 1
};

let hidden = {
  fear: 0,
  chaos: 0,
  respect: 0
};

function updateStats() {
  document.getElementById("stats").innerText =
`Год ${state.year}
💰${state.gold} 🙂${state.people} ⚔️${state.army} ⛪${state.faith}
🔥${hidden.fear} ⚠️${hidden.chaos} ⭐${hidden.respect}`;
}