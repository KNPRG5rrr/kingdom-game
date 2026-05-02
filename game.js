function nextEvent(){

  state.year++;

  let event =
    characterAI() ||
    storyEvent() ||
    generateEvent();

  document.getElementById("story").innerText = event.text;
  document.getElementById("result").innerText = "";

  let choicesDiv = document.getElementById("choices");
  choicesDiv.innerHTML = "";

  event.choices.forEach(choice=>{
    let btn = document.createElement("button");
    btn.innerText = choice.text;

    btn.onclick = ()=>{
      let res = choice.effect();
      document.getElementById("result").innerText =
        "Последствия: " + res;

      updateStats();
      checkGame();

      setTimeout(nextEvent,1200);
    };

    choicesDiv.appendChild(btn);
  });
}

function checkGame(){
  if(state.people <= 0) gameOver("Народ погиб");
  if(state.gold <= 0) gameOver("Казна пуста");
  if(state.army <= 0) gameOver("Армия уничтожена");
}

function gameOver(text){
  alert(text);
  location.reload();
}

updateStats();
nextEvent();