// стан документа
class TextDocument {
    constructor(content) { this.content = content; }
}

// сам знімок (Memento)
class Memento {
    constructor(content) { this.state = content; }
}

// редактор
class TextEditor {
    constructor() { this.document = new TextDocument(""); }

    type(words) { this.document.content += words; }

    save() {
        console.log("Збережено стан...");
        return new Memento(this.document.content);
    }

    undo(memento) {
        console.log("Відміна змін...");
        this.document.content = memento.state;
    }

    show() { console.log(`Текст зараз: "${this.document.content}"`); }
}


const editor = new TextEditor();
editor.type("Привіт, Сталкер! ");
const savePoint1 = editor.save(); // збережено перший стан

editor.type("Іди своєю дорогою. ");
editor.show();

editor.undo(savePoint1); // повернуто до першого стану
editor.show();