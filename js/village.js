// ==========================================================
// village.js - a nossa aldeia
// Este ficheiro é usado em todas as páginas do site.
//
// Tal como na Ninja Network, guardamos tudo no localStorage.
// Assim, a aldeia que construíres numa página aparece nas outras!
//
// Cada casa é um objeto com um nome e uma posição no mapa:
//   { name: "A", x: 120, y: 80 }
// ==========================================================

// O nome da "gaveta" do localStorage onde guardamos as casas.
const STORAGE_KEY = "christmasVillage";

// O sítio de onde o Pai Natal parte e onde tem de voltar.
const NORTH_POLE = { name: "Polo", x: 46, y: 306 };

// O trenó só tem magia para estes quilómetros.
const MAX_KM = 900;

// Com mais casas do que isto, o navegador fica bloqueado no Desafio 4.
const MAX_HOUSES = 9;

// Duas aldeias já prontas, para as experiências.
const READY_VILLAGES = {
    reindeer: [
        { name: "A", x: 390, y: 140 },
        { name: "B", x: 85, y: 210 },
        { name: "C", x: 337, y: 262 },
        { name: "D", x: 205, y: 260 },
        { name: "E", x: 263, y: 106 }
    ],
    trap: [
        { name: "A", x: 185, y: 306 },
        { name: "B", x: 46, y: 121 },
        { name: "C", x: 231, y: 167 },
        { name: "D", x: 92, y: 121 },
        { name: "E", x: 369, y: 260 }
    ]
};

// Esta função já está feita. Devolve a lista de casas guardadas.
// Se ainda não houver nenhuma, devolve uma lista vazia.
function getHouses() {
    const text = localStorage.getItem(STORAGE_KEY);

    if (text === null) {
        return [];
    }

    return JSON.parse(text);
}

// Esta função já está feita. Guarda a lista de casas (a lista antiga é substituída).
function saveHouses(houses) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(houses));
}


// ---------------- DESAFIO 1 ----------------

// Devolve o nome da casa número index: 0 → "A", 1 → "B", 2 → "C", ...
function houseName(index) {
    // O código do "A" é 65, o do "B" é 66, ...
    return String.fromCharCode(65 + index);
}

// Acrescenta uma casa à aldeia, na posição (x, y).
function addHouse(x, y) {
    const houses = getHouses();

    // A primeira casa é a número 0, por isso o tamanho da lista é o número da próxima.
    houses.push({
        name: houseName(houses.length),
        x: x,
        y: y
    });

    saveHouses(houses);
}


// ---------------- BÓNUS: apagar uma casa ----------------

// Apaga a casa com este nome e dá nomes novos às que ficam (A, B, C, ...),
// senão a próxima casa podia ficar com um nome repetido.
function removeHouse(name) {
    const houses = getHouses().filter(function (house) {
        return house.name !== name;
    });

    for (let i = 0; i < houses.length; i++) {
        houses[i].name = houseName(i);
    }

    saveHouses(houses);
}
