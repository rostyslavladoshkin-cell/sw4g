const player = {
  name: "Герой",
  health: 100,
  attackPower: 20,
};

const monster = {
  name: "Гоблін",
  health: 80,
  attackPower: 15,
};

const inventory = ["меч", "щит", "зілля здоров'я"];

function showStatus() {
  console.log(`Гравець: ${player.name}`);
  console.log(`Здоров'я: ${player.health} HP\n`);
  console.log(`Монстр: ${monster.name}`);
  console.log(`Здоров'я: ${monster.health} HP\n`);
}

function attack() {
  let damage = player.attackPower;

  if (inventory.includes("меч")) {
    damage += 5;
  }

  monster.health -= damage;
  if (monster.health < 0) {
    monster.health = 0;
  }

  console.log(`${player.name} атакує монстра!`);
  console.log(`Здоров'я монстра: ${monster.health} HP\n`);
}

function monsterAttack() {
  let damage = monster.attackPower;

  if (inventory.includes("щит")) {
    damage -= 3;
  }

  player.health -= damage;
  if (player.health < 0) {
    player.health = 0;
  }

  console.log(`Монстр атакує героя!`);
  console.log(`Здоров'я героя: ${player.health} HP\n`);
}

console.log("Гра «Битва з монстром»\n");
showStatus();

let round = 1;

while (player.health > 0 && monster.health > 0) {
  console.log(`=== Раунд ${round} ===`);
  attack();

  if (monster.health > 0) {
    monsterAttack();
  }

  round++;
}

if (player.health > 0) {
  console.log("🏆 Перемога!");
  console.log(`${player.name} переміг монстра!`);
} else {
  console.log("💀 Поразка!");
  console.log(`${monster.name} виявився сильнішим...`);
}