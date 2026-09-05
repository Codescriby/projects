const text = document.querySelector("#text");

const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");

const xpText = document.querySelector("#xpText");
const healthText = document.querySelector("#healthText");
const goldText = document.querySelector("#goldText");

const monsterStats = document.querySelector("#monsterStats");
const monsterName = document.querySelector("#monsterName");
const monsterHealth = document.querySelector("#monsterHealth");

const inventory = document.querySelector("#inventory");

const player = {
  xp: 0,
  health: 100,
  gold: 50,
  inventory: []
};

let currentLocation = 0;

xpText.textContent = player.xp;
healthText.textContent = player.health;
goldText.textContent = player.gold;

const locations = [
  {
    name: "Town",
    description: "You are standing in the center of a small town.",
    buttonText: ["Go to Shop", "Enter the Cave", "Go to the Gate"],
    buttonFunctions: []
  },
  {
    name: "Shop",
    description: "You enter a small shop filled with useful supplies.",
    buttonText: ["Buy Potion", "Return to Town", "Leave"],
    buttonFunctions: []
  },
  {
    name: "Cave",
    description: "A dark cave stretches into the distance.",
    buttonText: ["Attack", "Run", "Explore"],
    buttonFunctions: []
  },
  {
    name: "Gate",
    description: "A massive gate stands before you.",
    buttonText: ["Enter the Gate", "Return to Town", "Wait"],
    buttonFunctions: []
  }
];

function update() {
  const location = locations[currentLocation];

  text.textContent = location.description;

  button1.textContent = location.buttonText[0];
  button2.textContent = location.buttonText[1];
  button3.textContent = location.buttonText[2];
}

update();

button1.onclick = function() {
  currentLocation = 1;
  update();
};

button2.onclick = function() {
  currentLocation = 2;
  update();
};

button3.onclick = function() {
  currentLocation = 3;
  update();
};

const monsters = [
  {
    name: "Slime",
    health: 30,
    level: 1
  },
  {
    name: "Goblin",
    health: 50,
    level: 2
  }
];

let currentMonster = monsters[0];

monsterName.textContent = currentMonster.name;
monsterHealth.textContent = currentMonster.health;

monsterStats.style.display = "block";

function attack() {
  currentMonster.health -= 10;

  monsterHealth.textContent = currentMonster.health;

  if (currentMonster.health <= 0) {
    text.textContent = "You defeated the " + currentMonster.name + "!";

    player.xp += 10;
    player.gold += 10;

    xpText.textContent = player.xp;
    goldText.textContent = player.gold;

    monsterStats.style.display = "none";

    currentLocation = 0;

    update();
  } else {
    monsterAttack();
  }
}

button1.onclick = attack;

function monsterAttack() {
  player.health -= 5;

  healthText.textContent = player.health;

  if (player.health <= 0) {
    text.textContent = "You were defeated! Game over.";

    button1.disabled = true;
  }
}

function run() {
  currentLocation = 0;

  monsterStats.style.display = "none";

  update();
}

button2.onclick = run;

function addItem(item) {
  player.inventory.push(item);

  inventory.textContent = player.inventory.join(", ");
}

addItem("Potion");

const items = [
  {
    name: "Health Potion",
    price: 20
  }
];

function buyItem(item) {
  player.gold -= item.price;

  addItem(item.name);

  goldText.textContent = player.gold;
}
