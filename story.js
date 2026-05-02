function storyEvent(){
  if(state.people < 30){
    return {
      text:"Люди умирают от голода",
      choices:[
        {
          text:"Помочь",
          effect:()=>{state.gold-=20;state.people+=15;return "Вы спасли людей";}
        },
        {
          text:"Игнор",
          effect:()=>{state.people-=20;return "Многие погибли";}
        }
      ]
    };
  }
  return null;
}