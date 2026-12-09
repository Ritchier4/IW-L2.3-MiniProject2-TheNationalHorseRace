console.log("Script Running");

const changePosition = (horse, position) => (position <= 5 ? horse.style.setProperty('grid-column', position) : null);

// Query Selectors Here

let horses = {
  "blue" : {
    position : 1 ,
    button : document.querySelector("#blue-button") ,
    horse : document.querySelector("#blue-horse") ,
    color : 'blue' ,
 } ,
  "pink" : {
    position : 1 ,
    button : document.querySelector("#pink-button") ,
    horse : document.querySelector("#pink-horse") ,
    color : 'pink' ,
  } ,
  "brown" : {
    position : 1 ,
    button : document.querySelector("#brown-button") ,
    horse : document.querySelector("#brown-horse") ,
    color: 'brown' ,
  } ,
  "purple" : {
    position : 1,
    button : document.querySelector("#purple-button") ,
    horse : document.querySelector("#purple-horse") ,
    color: 'purple' ,
  } ,
}

Object.values(horses).forEach((horseName) => {
  console.log(horseName.color);
}

) 

// const fruits = ["apple", "banana", "cherry"];

// fruits.forEach((fruit) => {
//   console.log(fruit);
// });
// Output: apple, banana, cherry

let win = document.getElementById("winner");
let restart = document.getElementById("restartButton");
let steps = document.getElementById("steps");

restart.style.display = "none";

Object.values(horses).forEach((horseName) => {
  if(horseName.position == 4) {
    horseName.position += Math.abs(randomSteps(0) - 1);
  }
  else {
    horseName.position += randomSteps(0);
  }
  changePosition(horseName.horse, horseName.position);
  checkWinner(horseName.position, horseName.color);
  })

// OnClick Functions Here
// const advanceBlue = (e) => {
//   if (horses.blue.position == 4) {
//     horses.blue.position += Math.abs(randomSteps(0) - 1);
//     changePosition(horses.blue.horse, horses.blue.position);
//     checkWinner(horses.blue.position, horses.blue.color);
//   }
//   else {
//     horses.blue.position += randomSteps(0);
//     changePosition(horses.blue.horse, horses.blue.position);
//     checkWinner(horses.blue.position, horses.blue.color);
//   }
// };
// const advancePink = (e) => {
//   if (horses.pink.position == 4) {
//     horses.pink.position += Math.abs(randomSteps(0) - 1);;
//     changePosition(horses.pink.horse, horses.pink.position);
//     checkWinner(horses.pink.position, horses.pink.color);
//   }
//   else {
//     horses.pink.position += randomSteps(0);
//     changePosition(horses.pink.horse, horses.pink.position);
//     checkWinner(horses.pink.position, horses.pink.color);
//   }
// };
// const advanceBrown = (e) => {
//   if (horses.brown.position == 4) {
//     horses.brown.position += Math.abs(randomSteps(0) - 1);;
//     changePosition(horses.brown.horse, horses.brown.position);
//     checkWinner(horses.brown.position, horses.brown.color);
//   }
//   else {
//     horses.brown.position += randomSteps(0);
//     changePosition(horses.brown.horse, horses.brown.position);
//     checkWinner(horses.brown.position, horses.brown.color);
//   }
// };
// const advancePurple = (e) => {
//   if (horses.purple.position == 4) {
//     horses.purple.position += Math.abs(randomSteps(0) - 1);
//     changePosition(horses.purple.horse, horses.purple.position);
//     checkWinner(horses.purple.position, horses.purple.color);
//   }
//   else {
//     horses.purple.position += randomSteps(0);
//     changePosition(horses.purple.horse, horses.purple.position);
//     checkWinner(horses.purple.position, horses.purple.color);
//   }
// };

console.log(horses.pink.position)

// const advance = (e) => {
//   for (let i=0; i <5; i++)
// };

// Check for a winner
const checkWinner = (position, color) => {
  if (horses.blue.position >= 5) {
    win.innerHTML = `<p class="winnerText">The winner of the race is ${color}!</p>`
    horses.blue.button.disabled = true;
    horses.pink.button.disabled = true;
    horses.brown.button.disabled = true;
    horses.purple.button.disabled = true;
    restart.style.display = "block";
  }
  if (horses.pink.position >= 5) {
    win.innerHTML = `<p class="winnerText">The winner of the race is ${color}!</p>`
    horses.blue.button.disabled = true;
    horses.pink.button.disabled = true;
    horses.brown.button.disabled = true;
    horses.purple.button.disabled = true;
    restart.style.display = "block";
  }
  if (horses.brown.position >= 5) {
    win.innerHTML = `<p class="winnerText">The winner of the race is ${color}!</p>`
    horses.blue.button.disabled = true;
    horses.pink.button.disabled = true;
    horses.brown.button.disabled = true;
    horses.purple.button.disabled = true;
    restart.style.display = "block";
  }
  if (horses.purple.position >= 5) {
    win.innerHTML = `<p class="winnerText">The winner of the race is ${color}!</p>`
    horses.blue.button.disabled = true;
    horses.pink.button.disabled = true;
    horses.brown.button.disabled = true;
    horses.purple.button.disabled = true;
    restart.style.display = "block";
  }
};

const randomSteps = (number) => {

  let randomNumber = Math.floor(Math.random() * 3) + number;
  steps.innerHTML = `<p>The horse moved ${randomNumber} steps!</p>`;
  return randomNumber;

}

const restartGame = (e) => {
  horses.blue.position = 1
  changePosition(horses.blue.horse, horses.blue.position);

  horses.pink.position = 1
  changePosition(horses.pink.horse, horses.pink.position);

  horses.brown.position = 1
  changePosition(horses.brown.horse, horses.brown.position);

  horses.purple.position = 1
  changePosition(horses.purple.horse, horses.purple.position);

  horses.blue.button.disabled = false;
  horses.pink.button.disabled = false;
  horses.brown.button.disabled = false;
  horses.purple.button.disabled = false;

  win.innerHTML = ``;
  restart.style.display = "none";
}

// Event Listeners Here
// horses.blue.button.addEventListener("click", advanceBlue);

// horses.pink.button.addEventListener("click", advancePink);

// horses.brown.button.addEventListener("click", advanceBrown);

// horses.purple.button.addEventListener("click", advancePurple);

Object.values(horses).forEach((horseName) => {
  horseName.button.addEventListener("click", )
}

restart.addEventListener("click", restartGame);