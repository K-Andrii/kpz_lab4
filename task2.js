// посередник (центр управління)
class CommandCentre {
    constructor() {
        this.runways = [];
        this.aircrafts = [];
    }

    register(runway, aircraft) {
        this.runways.push(runway);
        this.aircrafts.push(aircraft);
    }

    requestLanding(aircraft) {
        // чи є вільна полоса
        const freeRunway = this.runways.find(r => !r.isBusy);
        if (freeRunway) {
            console.log(`Диспетчер: Посадка дозволена для ${aircraft.name} на смугу ${freeRunway.id}`);
            freeRunway.isBusy = true;
            return true;
        }
        console.log(`Диспетчер: ${aircraft.name}, зачекайте! Всі смуги зайняті`);
        return false;
    }
}

// клас літака
class Aircraft {
    constructor(name, mediator) {
        this.name = name;
        this.mediator = mediator;
    }
    land() {
        this.mediator.requestLanding(this);
    }
}

// клас злітної смуги
class Runway {
    constructor(id) {
        this.id = id;
        this.isBusy = false;
    }
}

// перевірка роботи
const center = new CommandCentre();
const r1 = new Runway("A1");
const plane1 = new Aircraft("Strelok-Air-01", center);
const plane2 = new Aircraft("Scar-Transport-77", center);

center.register(r1, plane1);
center.register(r1, plane2); // реєстрація літаків у системі

plane1.land(); // перша посадка пройде
plane2.land(); // друга посадка відхилена (смуга зайнята)