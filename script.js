//Завдання 1
const weekData = {
    ua: ["Понеділок", "Вівторок", "Середа", "Четвер", "П’ятниця", "Субота", "Неділя"],
    en: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
};

let lang;
while (true) {
    lang = prompt("Виберіть мову 'ua' або 'en'?").toLowerCase();
    if (lang === "ua" || lang === "en") break;
    alert("Помилка! Введіть тільки 'ua' або 'en'.");
}

let dayNumber;
const question = lang === "ua" ? "Введіть номер дня неділі від 1 до 7?" : "Enter the day number of the week (from 1 to 7)?";

while (true) {
    dayNumber = parseInt(prompt(question));
    if (dayNumber >= 1 && dayNumber <= 7) break;
    alert(lang === "ua" ? "Неправильний ввід!" : "Invalid input!");
}

// Вивід результату з об'єкта
alert(weekData[lang][dayNumber - 1]);


//Завдання 2
// Базовий клас елемента мережі
class NetworkElement {
    constructor(name) {
        this.name = name;
    }
}

// Електростанція
class PowerPlant extends NetworkElement {
    constructor(name, production) {
        super(name);
        this.production = production; // фіксована потужність (МВт)
    }
    getProduction(isDay) { return this.production; }
}

// Сонячна панель
class SolarPanel extends NetworkElement {
    constructor(name, dayProduction) {
        super(name);
        this.dayProduction = dayProduction;
    }
    getProduction(isDay) { return isDay ? this.dayProduction : 0; }
}

// Житловий будинок
class Building extends NetworkElement {
    constructor(name, apartments) {
        super(name);
        this.apartments = apartments;
    }
    getConsumption(isDay) {
        const perApartment = isDay ? 4 : 1; // 4 кВт вдень, 1 кВт вночі
        return (this.apartments * perApartment) / 1000; // Переводимо в МВт
    }
}

// Лінія електропередачі (імпорт/експорт)
class PowerLine extends NetworkElement {
    constructor(name, capacity, pricePerMw) {
        super(name);
        this.capacity = capacity;
        this.pricePerMw = pricePerMw;
    }
}

// Головна функція розрахунку
function calculateGrid(elements, isDay) {
    let totalProduction = 0;
    let totalConsumption = 0;

    elements.forEach(el => {
        if (el instanceof PowerPlant || el instanceof SolarPanel) {
            totalProduction += el.getProduction(isDay);
        } else if (el instanceof Building) {
            totalConsumption += el.getConsumption(isDay);
        }
    });

    let balance = totalProduction - totalConsumption; // Позитивний - надлишок, негативний - дефіцит
    console.log(isDay ? "--- ДЕНЬ ---" : "--- НІЧ ---");
    console.log(`Виробництво: ${totalProduction.toFixed(2)} МВт`);
    console.log(`Споживання: ${totalConsumption.toFixed(2)} МВт`);
    
    if (balance >= 0) {
        console.log(`Надлишок: ${balance.toFixed(2)} МВт (можна продати)`);
    } else {
        console.log(`Дефіцит: ${Math.abs(balance).toFixed(2)} МВт (треба закупити)`);
    }
}

// Приклад даних
const grid = [
    new PowerPlant("ТЕС-1", 50),
    new SolarPanel("Сонячне поле", 5),
    new Building("ЖК Світло", 300),
    new Building("ЖК Темрява", 100),
    new PowerLine("Магістраль", 100, 2500)
];

calculateGrid(grid, true);  // Розрахунок для дня
calculateGrid(grid, false); // Розрахунок для ночі