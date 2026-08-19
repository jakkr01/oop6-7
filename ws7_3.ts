class Character {
  name: string;
  health: number;
  level: number;

  constructor(name: string, health: number, level: number) {
    this.name = name;
    this.health = health;
    this.level = level;
  }

  takeDamage(amount: number): void {
    this.health -= amount;
    console.log(`${this.name} took ${amount} damage. Health: ${this.health}`);
  }

  attack(): void {
    console.log(`${this.name} attacks!`);
  }
}

class Mage extends Character {
  mana: number;

  constructor(name: string, health: number, level: number, mana: number) {
    super(name, health, level);
    this.mana = mana;
  }

  attack(): void {
    console.log(`${this.name} attacks with Spell! (Mana: ${this.mana})`);
  }
}

class Warrior extends Character {
  stamina: number;

  constructor(name: string, health: number, level: number, stamina: number) {
    super(name, health, level);
    this.stamina = stamina;
  }

  attack(): void {
    console.log(`${this.name} attacks with Sword! (Stamina: ${this.stamina})`);
  }
}

const mage: Mage = new Mage("Kirito", 100, 10, 50);
const warrior: Warrior = new Warrior("Saitama", 999, 999, 999);

mage.attack();
warrior.attack();

mage.takeDamage(20);
warrior.takeDamage(35);