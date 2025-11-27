
class Spaceship {
    constructor(name) {
        this.id = Date.now() + Math.floor(Math.random() * 1000);
        this.name = name;
        this.fuel = 100;
        this.shield = 100;
        this.status = "Docked";
    }

    refuel(amount) {
        if (this.fuel + amount > 100) {
            this.fuel = 100;
        } else {
            this.fuel += amount;
        }
    }

    takeDamage(amount) {
        this.shield -= amount;
        if (this.shield < 0) this.shield = 0;
    }

    getDiagnostic() {
        return {
            name: this.name,
            fuel: this.fuel,
            shield: this.shield,
            status: this.status
        };
    }
}

class Fighter extends Spaceship {
    constructor(name, weaponType) {
        super(name);
        this.weaponType = weaponType;
    }

    attack() {
        if (this.fuel >= 10) {
            this.fuel -= 10;
            console.log(`${this.name} attacks with ${this.weaponType}!`);
        } else {
            console.log("Not enough fuel to attack.");
        }
    }
}

class Transporter extends Spaceship {
    constructor(name, cargoCapacity) {
        super(name);
        this.cargoCapacity = cargoCapacity;
    }

    loadCargo() {
        if (this.shield > 50) {
            console.log("Loading cargo...");
        } else {
            console.log("Shield too low to load cargo safely!");
        }
    }
}

// Test du code (ne pas modifier cette partie, sauf pour corriger des erreurs de typage si nécessaire)
const xwing = new Fighter("Red Five", "Laser Cannon");
xwing.refuel(20);
xwing.attack();
// xwing.fuel = 0; // Ceci devrait être interdit par TypeScript !
console.log(xwing.getDiagnostic());

const freighter = new Transporter("Millennium Falcon", 500);
freighter.takeDamage(60);
freighter.loadCargo();
