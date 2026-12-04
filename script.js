console.log("Script Running");

const changePosition = (horse, position) => (position <= 5 ? horse.style.setProperty('grid-column', position) : null);

// Query Selectors Here

const horses = {
  "blue" : {
    "position" : 1 ,
    "button" : document.querySelector("#blue-button") ,
    "horse" : document.querySelector("#blue-horse") ,
    "color" : `blue` ,
 } ,
  "pink" : {
    "position" : 1 ,
    "button" : document.querySelector("#pink-button") ,
    "horse" : document.querySelector("#pink-horse") ,
    "color" : `pink` ,
  } ,
  "brown" : {
    "position" : 1 ,
    "button" : document.querySelector("#brown-button") ,
    "horse" : document.querySelector("#brown-horse") ,
    "color": `brown` ,
  } ,
  "purple" : {
    "position" : 1 ,
    "button" : document.querySelector("#purple-button") ,
    "horse" : document.querySelector("#purple-horse") ,
    "color": `purple` ,
  } ,
}

let win = document.getElementById("winner");
let restart = document.getElementById("restartButton");

// OnClick Functions Here
const advanceBlue = (e) => {
  horses.blue.position += 1;
  changePosition(horses.blue.horse, horses.blue.position);
  checkWinner(horses.blue.position, horses.blue.color);
};
const advancePink = (e) => {
  horses.pink.position += 1;
  changePosition(horses.pink.horse, horses.pink.position);
  checkWinner(horses.pink.position, horses.pink.color);
};
const advanceBrown = (e) => {
  horses.brown.position += 1;
  changePosition(horses.brown.horse, horses.brown.position);
  checkWinner(horses.brown.position, horses.brown.color);
};
const advancePurple = (e) => {
  horses.purple.position += 1;
  changePosition(horses.purple.horse, horses.purple.position);
  checkWinner(horses.purple.position, horses.purple.color);
};

// const advance = (e) => {
//   for (let i=0; i <5; i++)
// };

// Check for a winner
const checkWinner = (position, color) => {
  if (horses.blue.position == 5) {
    win.innerHTML = `<p class="winnerText">The winner of the race is ${color}!</p>`
    horses.blue.button.disabled = true;
    horses.pink.button.disabled = true;
    horses.brown.button.disabled = true;
    horses.purple.button.disabled = true;
  }
  if (horses.pink.position == 5) {
    win.innerHTML = `<p class="winnerText">The winner of the race is ${color}!</p>`
    horses.blue.button.disabled = true;
    horses.pink.button.disabled = true;
    horses.brown.button.disabled = true;
    horses.purple.button.disabled = true;
  }
  if (horses.brown.position == 5) {
    win.innerHTML = `<p class="winnerText">The winner of the race is ${color}!</p>`
    horses.blue.button.disabled = true;
    horses.pink.button.disabled = true;
    horses.brown.button.disabled = true;
    horses.purple.button.disabled = true;
  }
  if (horses.purple.position == 5) {
    win.innerHTML = `<p class="winnerText">The winner of the race is ${color}!</p>`
    horses.blue.button.disabled = true;
    horses.pink.button.disabled = true;
    horses.brown.button.disabled = true;
    horses.purple.button.disabled = true;
  }
};

const restartGame = (e) => {
  horses.blue.position = 1
  horses.pink.position = 1
  horses.brown.position = 1
  horses.purple.position = 1
}

horses.forEach(horse) => {
  console.log(horse)
};

const fruits = ["apple", "banana", "cherry"];

fruits.forEach((fruit) => {
  console.log(fruit);
});
// Output: apple, banana, cherry

// Event Listeners Here
horses.blue.button.addEventListener("click", advanceBlue);

horses.pink.button.addEventListener("click", advancePink);

horses.brown.button.addEventListener("click", advanceBrown);

horses.purple.button.addEventListener("click", advancePurple);