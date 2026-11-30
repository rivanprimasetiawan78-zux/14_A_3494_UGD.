class Coffee {
    constructor(name, size) {
        this.name = name;
        this.size = size;
        this.price = size === "small" ? 15000 : 22000;
    }

    describe() {
        return `Coffee ${this.name} (${this.size}) - Rp${this.price}`;
    }
}

class Tea {
    constructor(name, size) {
        this.name = name;
        this.size = size;
        this.price = size === "small" ? 12000 : 18000;
    }

    describe() {
        return `Tea ${this.name} (${this.size}) - Rp${this.price}`;
    }
}

class DrinkFactory {
    createDrink(type, name, size) {
        const normalizedSize = size.toLowerCase();
        const normalizedType = type.toLowerCase();

        // Ukuran diperiksa lebih dulu sesuai aturan
        if (normalizedSize !== "small" && normalizedSize !== "large") {
            throw new Error("Invalid size!");
        }

        if (normalizedType === "coffee") {
            return new Coffee(name, normalizedSize);
        } else if (normalizedType === "tea") {
            return new Tea(name, normalizedSize);
        } else {
            throw new Error("Unknown drink type!");
        }
    }
}

class OrderManager {
    constructor() {
        if (OrderManager.instance) {
            return OrderManager.instance;
        }
        this.orders = [];
        OrderManager.instance = this;
    }

    addOrder(drink) {
        this.orders.push(drink);
    }

    printReceipt() {
        this.orders.forEach((drink) => {
            console.log(drink.describe());
        });

        const totalPesanan = this.orders.length;
        const subtotal = this.orders.reduce((sum, drink) => sum + drink.price, 0);
        const diskon = totalPesanan >= 2 ? subtotal * 0.1 : 0;
        const totalBayar = subtotal - diskon;

        console.log(`Total pesanan: ${totalPesanan}`);
        console.log(`Subtotal: Rp${subtotal}`);
        console.log(totalPesanan >= 2 ? `Diskon (10%): Rp${diskon}` : `Diskon: Rp0`);
        console.log(`Total bayar: Rp${totalBayar}`);
    }
}

const factory = new DrinkFactory();
const m1 = new OrderManager();
const m2 = new OrderManager();

console.log(`Singleton valid: ${m1 === m2}`);

m1.addOrder(factory.createDrink("coffee", "Latte", "large"));
m2.addOrder(factory.createDrink("TEA", "Lemon", "small"));

try {
    factory.createDrink("juice", "Mango", "small");
} catch (error) {
    console.log(`Error: ${error.message}`);
}

try {
    factory.createDrink("tea", "Lemon", "medium");
} catch (error) {
    console.log(`Error: ${error.message}`);
}

m1.printReceipt();