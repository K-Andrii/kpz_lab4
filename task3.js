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

    // можливість підписки на івент
    on(event, callback) {
        if (!this.events[event]) this.events[event] = [];
        this.events[event].push(callback);
        console.log(`підписано на подію "${event}" для тега <${this.tag}>`);
    }

    // виконано запуск івенту
    trigger(event) {
        if (this.events[event]) {
            this.events[event].forEach(callback => callback());
        }
    }

    add(node) { this.children.push(node); }

    get innerHTML() {
        return this.children.map(c => c.outerHTML).join('');
    }

    get outerHTML() {
        const cls = this.classes.length ? ` class="${this.classes.join(' ')}"` : '';
        const open = `<${this.tag}${cls}>`;
        if (this.closing === 'single') return open;
        return `${open}${this.innerHTML}</${this.tag}>`;
    }
}

// перевірка роботи
const btn = new LightElementNode('button', 'inline', 'double', ['btn-primary']);
btn.add(new LightTextNode("Натисни мене"));

// підписка на різні події
btn.on('click', () => console.log("--- [EVENT]: Кнопку натиснуто! (Сталкер пішов у Зону) ---"));
btn.on('mouseover', () => console.log("--- [EVENT]: Курсор наведено на кнопку. ---"));

// імітація дій користувача
btn.trigger('click');
btn.trigger('mouseover');