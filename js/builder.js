// ==========================================================
// builder.js - construir a aldeia (página index.html)
// ==========================================================

const villageMessage = document.getElementById("village-message");

// Esta função já está feita. Mostra uma mensagem ao Ninja.
// O type pode ser "success" (verde) ou "error" (vermelho).
function showMessage(text, type) {
    villageMessage.textContent = text;
    villageMessage.className = "message " + type;
}


// ---------------- DESAFIO 1 ----------------

const houseCount = document.getElementById("house-count");

// Desenha as casas e mostra quantas são.
function updateVillage() {
    const houses = getHouses();

    drawHouses(houses);
    houseCount.textContent = houses.length;
}

// Assim a aldeia guardada aparece logo ao abrir a página.
updateVillage();

// Esta função corre quando o Ninja clica na neve.
// O sítio do clique está em position.x e position.y
onMapClick(function (position) {
    if (getHouses().length >= MAX_HOUSES) {
        showMessage("A aldeia está cheia! Só cabem " + MAX_HOUSES + " casas.", "error");
        return;
    }

    addHouse(position.x, position.y);
    updateVillage();
    showMessage("", "");
});


// ---------------- Já está feito ----------------

// Os botões das aldeias prontas e o botão de apagar.
const villageButtons = document.querySelectorAll(".example");

for (const button of villageButtons) {
    button.addEventListener("click", function () {
        saveHouses(READY_VILLAGES[button.dataset.village]);
        updateVillage();
        showMessage("", "");
    });
}

document.getElementById("clear-village").addEventListener("click", function () {
    saveHouses([]);
    updateVillage();
    showMessage("", "");
});


// ---------------- BÓNUS: aldeia aleatória ----------------

// Devolve um número inteiro ao acaso entre min e max.
function randomNumber(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
}

// Procura ao acaso uma posição que não fique em cima do Polo nem de outra casa.
function randomPosition() {
    const places = [NORTH_POLE, ...getHouses()];
    let position;
    let tooClose = true;

    while (tooClose) {
        position = { x: randomNumber(30, 450), y: randomNumber(50, 320) };

        tooClose = places.some(function (place) {
            return distance(place, position) < 45;
        });
    }

    return position;
}

document.getElementById("random-village").addEventListener("click", function () {
    saveHouses([]);

    for (let i = 0; i < 7; i++) {
        const position = randomPosition();
        addHouse(position.x, position.y);
    }

    updateVillage();
    showMessage("", "");
});


// ---------------- BÓNUS: apagar uma casa com um clique ----------------

onPlaceClick(function (place) {
    if (place === NORTH_POLE) {
        showMessage("O Polo Norte não se pode apagar!", "error");
        return;
    }

    removeHouse(place.name);
    updateVillage();
    showMessage("", "");
});
