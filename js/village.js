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
    // TODO 1.1: Transformar o número numa letra.
    //
    // Lembras-te do "A".charCodeAt(0), da última sessão? Dava 65.
    // Agora queremos o contrário: de um número para uma letra.
    // Experimenta na consola do navegador:  String.fromCharCode(65)  e  String.fromCharCode(66)
}

// Acrescenta uma casa à aldeia, na posição (x, y).
function addHouse(x, y) {
    // TODO 1.2: a) Ir buscar a lista de casas com getHouses().
    //           b) Acrescentar à lista uma casa nova (método .push()), com esta forma:
    //              { name: "...", x: ..., y: ... }
    //           c) Guardar a lista com saveHouses().
    // Dica: se a aldeia já tem 3 casas, a nova é a número 3 (porque começamos a contar no 0).
}
