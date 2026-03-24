// класи стратегій завантаження
class NetworkLoadStrategy {
    load(href) { console.log(`[STRATEGY]: Завантаження картинки "${href}" через HTTP/HTTPS...`); }
}

class FileSystemLoadStrategy {
    load(href) { console.log(`[STRATEGY]: Завантаження картинки "${href}" з локального диска...`); }
}

// базовий вузол
class LightNode {
    get outerHTML() { return ""; }
}

// вузол для картинки
class LightImageNode extends LightNode {
    constructor(href, strategy) {
        super();
        this.href = href;
        this.strategy = strategy; // об'єкт стратегії
    }

    // зміна стратегії на льоту
    setStrategy(strategy) { this.strategy = strategy; }

    get outerHTML() {
        this.strategy.load(this.href);
        return `<img src="${this.href}">`;
    }
}

// перевірка
const img = new LightImageNode('strelok.png', new FileSystemLoadStrategy());

console.log("--- Спроба 1 (локальна) ---");
console.log(img.outerHTML);

console.log("\n--- Спроба 2 (мережа) ---");
img.setStrategy(new NetworkLoadStrategy()); // змінено стратегію
img.setStrategy(new NetworkLoadStrategy());
img.href = 'https://stalker.com/logo.jpg';
console.log(img.outerHTML);