// базовий вузол
class LightNode {
    get outerHTML() { return ""; }
}

// текстовий вузол
class LightTextNode extends LightNode {
    constructor(text) { super(); this.text = text; }
    get outerHTML() { return this.text; }
}

// елементний вузол (тег) з підтримкою подій
class LightElementNode extends LightNode {
    constructor(tag, display, closing, classes = []) {
        super();
        this.tag = tag;
        this.display = display;
        this.closing = closing;
        this.classes = classes;
        this.children = [];
        this.events = {}; // сховище для підписників (спостерігачів)
    }

