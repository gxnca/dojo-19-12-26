// ==========================================================
// santa.js - escolher a rota à mão (página santa.html)
// ==========================================================

const routeMessage = document.getElementById("route-message");
const magicFill = document.getElementById("magic-fill");
const magicText = document.getElementById("magic-text");

// Esta função já está feita. Mostra uma mensagem ao Ninja.
// O type pode ser "success" (verde) ou "error" (vermelho).
function showMessage(text, type) {
    routeMessage.textContent = text;
    routeMessage.className = "message " + type;
}

// Esta função já está feita. Atualiza a barra da magia do trenó, conforme os km já gastos.
function showMagic(km) {
    const left = Math.max(0, MAX_KM - km);

    magicFill.style.width = (left / MAX_KM * 100) + "%";
    magicFill.classList.toggle("low", left < MAX_KM / 4);
    magicText.textContent = "Magia para mais " + Math.round(left) + " km";
}

// As casas da aldeia que construíste no Desafio 1.
const houses = getHouses();
drawHouses(houses);
showMagic(0);

if (houses.length === 0) {
    showMessage("A aldeia ainda não tem casas. Vai primeiro à página Aldeia!", "error");
}

// A rota que o Ninja vai escolhendo. Começa sempre no Polo Norte.
let route = [NORTH_POLE];

// Esta função já está feita. Diz se a viagem acabou (todas as casas, mais o Polo no início e no fim).
function isFinished() {
    return route.length === houses.length + 2;
}


// ---------------- DESAFIO 2 ----------------

const routeKm = document.getElementById("route-km");

// Desenha a rota e mostra os km.
function updateRoute() {
    const km = routeLength(route);

    drawRoute(route);
    routeKm.textContent = Math.round(km) + " km";
    showMagic(km);

    if (!isFinished()) {
        showMessage("", "");
    } else if (km <= MAX_KM) {
        showMessage("Natal salvo! A viagem teve " + Math.round(km) + " km.", "success");
    } else {
        showMessage("Fiquei sem magia! Foram " + Math.round(km) + " km e só dava para " + MAX_KM + ".", "error");
    }
}

// Esta função corre quando o Ninja clica numa casa ou no Polo Norte.
// O place é o sítio onde clicou.
function visitPlace(place) {
    if (place === NORTH_POLE) {
        // Só se volta ao Polo depois de visitar todas as casas.
        if (route.length < houses.length + 1) {
            showMessage("Ainda faltam casas! Só depois é que voltas ao Polo Norte.", "error");
            return;
        }
    } else if (route.includes(place)) {
        showMessage("Já deixaste presentes na casa " + place.name + ".", "error");
        return;
    }

    route.push(place);
    updateRoute();
}

// Esta parte já está feita. Liga os cliques no mapa à tua função visitPlace().
// Depois de a viagem acabar, os cliques deixam de contar.
onPlaceClick(function (place) {
    if (houses.length > 0 && !isFinished()) {
        visitPlace(place);
    }
});

document.getElementById("reset-route").addEventListener("click", function () {
    route = [NORTH_POLE];
    updateRoute();
});


// ---------------- BÓNUS: mudar as cores das luzes ----------------

const palettes = [
    ["#ff4d4d", "#ffd24d", "#4ddb7a", "#4db8ff"],
    ["#ffe9a8", "#ffd24d"],
    ["#ffffff", "#8fd3ff", "#4db8ff"],
    ["#ff4d4d", "#ffffff"]
];
let paletteNumber = 0;

document.getElementById("change-lights").addEventListener("click", function () {
    // O resto da divisão faz-nos voltar à primeira paleta depois da última.
    paletteNumber = (paletteNumber + 1) % palettes.length;
    lightColors = palettes[paletteNumber];
    drawRoute(route);
});
