const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

// створено базовий обробник
class Handler {
    setNext(handler) {
        this.next = handler;
        return handler;
    }

    handle(request) {
        if (this.next) return this.next.handle(request);
        return null;
    }
}

// рівень 1: загальні питання
class Level1 extends Handler {
    handle(request) {
        if (request === '1') {
            console.log("--- Відповідь рівня 1: Ваша гра оновиться автоматично ---");
            return true;
        }
        return super.handle(request);
    }
}

// рівень 2: оплата
class Level2 extends Handler {
    handle(request) {
        if (request === '2') {
            console.log("--- Відповідь рівня 2: Кошти повернуто на ваш баланс ---");
            return true;
        }
        return super.handle(request);
    }
}

// рівень 3: технічні баги
class Level3 extends Handler {
    handle(request) {
        if (request === '3') {
            console.log("--- Відповідь рівня 3: Надішліть нам лог-файли з папки з грою ---");
            return true;
        }
        return super.handle(request);
    }
}

// рівень 4: спеціаліст (VIP)
class Level4 extends Handler {
    handle(request) {
        if (request === '4') {
            console.log("--- Відповідь рівня 4: З вами зв'яжеться старший розробник. ---");
            return true;
        }
        return super.handle(request);
    }
}

const h1 = new Level1();
h1.setNext(new Level2()).setNext(new Level3()).setNext(new Level4());

function startMenu() {
    console.log("\nВітаємо у техпідтримці! Оберіть проблему:");
    console.log("1 - Оновлення гри | 2 - Оплата | 3 - Краш гри | 4 - Інше");

    readline.question("Ваш вибір: ", (answer) => {
        const result = h1.handle(answer);
        if (!result) {
            console.log("Помилка! Такого пункту немає. Повторіть вибір");
            startMenu();
        } else {
            console.log("Дякуємо, що звернулися!");
            readline.close();
        }
    });
}

startMenu();