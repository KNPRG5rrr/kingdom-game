function generateEvent(){

  let char = getRandomCharacter();

  let text = char.name + " сообщает о проблеме в королевстве";

  return {
    text,
    choices: [

      {
        text:"Жестко",
        effect:()=>{
          state.army -= 5;
          state.people -= 10;
          hidden.fear += 2;
          return "Вы подавили ситуацию силой";
        }
      },

      {
        text:"Мягко",
        effect:()=>{
          state.gold -= 10;
          state.people += 8;
          hidden.respect += 2;
          return "Вы помогли народу";
        }
      },

      {
        text:"Игнор",
        effect:()=>{
          hidden.chaos += 2;
          return "Вы ничего не сделали";
        }
      }

    ]
  };
}