class Character {
  #health;

  constructor(name, health, attackPower) {
    this.name = name;
    this.#health = health;
    this.attackPower = attackPower;
  }

  get health() {
    return this.#health;
  }

  takeDamage(amount) {
    const actualDamage = Math.max(0, amount);
    this.#health = Math.max(0, this.#health - actualDamage);
  }

  heal(amount) {
    if (amount > 0 && this.isAlive()) {
      this.#health += amount;
    }
  }

  attack(target) {
    console.log(`${this.name} атакує ${target.name}!`);
    target.takeDamage(this.attackPower);
    console.log(`Здоров'я ${target.name}: ${target.health} HP\n`);
  }

  isAlive() {
    return this.#health > 0;
  }

  showStatus() {
    console.log(`Персонаж: ${this.name}`);
    console.log(`Здоров'я: ${this.health} HP\n`);
  }
}

class Player extends Character {
  constructor(name = "Герой", health = 100, attackPower = 20, inventory = ["меч", "щит", "зілля здоров'я"]) {
    super(name, health, attackPower);
    this.inventory = inventory;
  }

  attack(target) {
    let damage = this.attackPower;
    if (this.inventory.includes("меч")) {
      damage += 5;
    }
    console.log(`${this.name} атакує ${target.name}!`);
    target.takeDamage(damage);
    console.log(`Здоров'я ${target.name}: ${target.health} HP\n`);
  }

  takeDamage(amount) {
    let damage = amount;
    if (this.inventory.includes("щит")) {
      damage = Math.max(0, damage - 3);
    }
    super.takeDamage(damage);

    if (this.isAlive() && this.health < 30 && this.inventory.includes("зілля здоров'я")) {
      this.heal(25);
      const index = this.inventory.indexOf("зілля здоров'я");
      this.inventory.splice(index, 1);
      console.log(`🧪 ${this.name} випив зілля здоров'я! Поточне HP: ${this.health}\n`);
    }
  }

  showStatus() {
    console.log(`Гравець: ${this.name}`);
    console.log(`Здоров'я: ${this.health} HP\n`);
  }
}

class Monster extends Character {
  constructor(name = "Гоблін", health = 80, attackPower = 15) {
    super(name, health, attackPower);
  }

  showStatus() {
    console.log(`Монстр: ${this.name}`);
    console.log(`Здоров'я: ${this.health} HP\n`);
  }
}

const player = new Player("Герой", 100, 20);
const monster = new Monster("Гоблін", 80, 15);

console.log("Гра «Битва з монстром»\n");
player.showStatus();
monster.showStatus();

let round = 1;

while (player.isAlive() && monster.isAlive()) {
  console.log(`=== Раунд ${round} ===`);
  player.attack(monster);

  if (monster.isAlive()) {
    monster.attack(player);
  }

  round++;
}

if (player.isAlive()) {
  console.log("🏆 Перемога!");
  console.log(`${player.name} переміг монстра!`);
} else {
  console.log("💀 Поразка!");
  console.log(`${monster.name} виявився сильнішим...`);
}