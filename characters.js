let characters = {
  general:{name:"Генерал", loyalty:50, memory:[]},
  advisor:{name:"Советник", loyalty:50, memory:[]},
  priest:{name:"Жрец", loyalty:50, memory:[]},
  spy:{name:"Шпион", loyalty:50, memory:[]}
};

function getRandomCharacter(){
  let keys = Object.keys(characters);
  return characters[keys[Math.floor(Math.random()*keys.length)]];
}