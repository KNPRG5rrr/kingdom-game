function characterAI(){

  for(let key in characters){
    let c = characters[key];

    if(c.loyalty < 20){
      return {
        text: c.name + " готов предать вас",
        choices:[
          {
            text:"Казнить",
            effect:()=>{
              delete characters[key];
              return "Вы устранили угрозу";
            }
          },
          {
            text:"Игнор",
            effect:()=> gameOver("Вас предали")
          }
        ]
      };
    }
  }

  return null;
}