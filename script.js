console.log("Script Running");

const changePosition = (horse, position) => (position <= 5 ? horse.style.setProperty('grid-column', position) : null);

// Query Selectors

let win = document.getElementById("winner");
let restart = document.getElementById("restartButton");
let steps = document.getElementById("steps");
let randomAdvance = document.getElementById("randomAdvanceButton");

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

const horseList = Object.values(horses);
const randomHorse = horseList[Math.floor(Math.random() * horseList.length)]

console.log(horseList);

restart.style.display = "none";

// Object.values(horses).forEach((horseName) => {
//   if(horseName.position == 4) {
//     horseName.position += Math.abs(randomSteps(0) - 1);
//   }
//   else {
//     horseName.position += randomSteps(0);
//   }
//   changePosition(horseName.horse, horseName.position);
//   checkWinner(horseName.position, horseName.color);
//   })

// OnClick Functions Here

// const advanceBlue = (e) => {
//   if (horses.blue.position == 4) {
//     horses.blue.position += randomSteps2(0);
//   }
//   else {
//     horses.blue.position += randomSteps(0);
//   }
//   changePosition(horses.blue.horse, horses.blue.position);
//   checkWinner(horses.blue.position, horses.blue.color);
// };
// const advancePink = (e) => {
//   if (horses.pink.position == 4) {
//     horses.pink.position += randomSteps2(0);
//   }
//   else {
//     horses.pink.position += randomSteps(0);
//   }
//   changePosition(horses.pink.horse, horses.pink.position);
//   checkWinner(horses.pink.position, horses.pink.color);
// };
// const advanceBrown = (e) => {
//   if (horses.brown.position == 4) {
//     horses.brown.position += randomSteps2(0);
//   }
//   else {
//     horses.brown.position += randomSteps(0);
//   }
//   changePosition(horses.brown.horse, horses.brown.position);
//   checkWinner(horses.brown.position, horses.brown.color);
// };
// const advancePurple = (e) => {
//   if (horses.purple.position == 4) {
//     horses.purple.position += randomSteps2(0);
//   }
//   else {
//     horses.purple.position += randomSteps(0);
//   }
//       changePosition(horses.purple.horse, horses.purple.position);
//     checkWinner(horses.purple.position, horses.purple.color);
// };

const advanceHorse = (horseColor) => {
  if (horseColor.position == 4) {
    horseColor.position += randomSteps2(0);
  }
  else {
    horseColor.position += randomSteps(0);
  }
  changePosition(horseColor.horse, horseColor.position);
  checkWinner(horseColor.position, horseColor.color);
}

const randomAdvanceHorse = (randomHorse) => {
  if (randomHorse.position == 4) {
    randomHorse.position += randomSteps2(0);
  }
  else {
    randomHorse.position += randomSteps(0);
  }
  changePosition(randomHorse.horse, randomHorse.position);
  checkWinner(randomHorse.position, randomHorse.color);
}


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
  steps.innerHTML = `Click the "STEP" button to move a random horse or click the "run" button to move a specific horse!`
  restart.style.display = "none";
}

const randomSteps = (number) => {
  let randomNumber = Math.floor(Math.random() * 3) + number;
  steps.innerHTML = `<p>The horse moved ${randomNumber} steps!</p>`;
  return randomNumber;
}

const randomSteps2 = (number) => {
  let randomNumber = Math.floor(Math.random() * 2) + number;
  steps.innerHTML = `<p>The horse moved ${randomNumber} steps!</p>`;
  return randomNumber;
}

// Event Listeners Here
// horses.blue.button.addEventListener("click", advanceBlue);

// horses.pink.button.addEventListener("click", advancePink);

// horses.brown.button.addEventListener("click", advanceBrown);

// horses.purple.button.addEventListener("click", advancePurple);

Object.values(horses).forEach((horseColor) => {
  horseColor.button.addEventListener("click", () => advanceHorse(horseColor));
})


// keeping const horseList and const randomHorse inside the randomAdvance event listener ensures that each time the Advance! button is clicked, a new horse is randomly assigned each time.
randomAdvance.addEventListener("click", () => {
  const horseList = Object.values(horses);
  const randomHorse = horseList[Math.floor(Math.random() * horseList.length)];
  randomAdvanceHorse(randomHorse)});

restart.addEventListener("click", restartGame);