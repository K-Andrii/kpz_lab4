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


