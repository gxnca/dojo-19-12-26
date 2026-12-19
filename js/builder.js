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

// TODO 1.3: Guardar numa constante o elemento "house-count", onde vai aparecer o número de casas.
// Dica: document.getElementById("...")


// Desenha as casas e mostra quantas são.
function updateVillage() {
    // TODO 1.4: a) Ir buscar as casas com getHouses().
    //           b) Desenhá-las no mapa com drawHouses().
    //           c) Mostrar quantas são em "house-count" (propriedade .textContent).
}

// TODO 1.5: Chamar updateVillage(), para a aldeia guardada aparecer logo ao abrir a página.


// Esta função corre quando o Ninja clica na neve.
// O sítio do clique está em position.x e position.y
onMapClick(function (position) {
    // TODO 1.6: Se a aldeia já tiver MAX_HOUSES casas, mostrar uma mensagem de erro e parar.
    // Dica: para parar a função a meio usa "return;"

    // TODO 1.7: Acrescentar a casa com addHouse() e atualizar a página.
});


// ---------------- Já está feito ----------------

// Os botões das aldeias prontas e o botão de apagar.
// Usam a tua função updateVillage(), por isso só se vê o resultado depois do TODO 1.4!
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
