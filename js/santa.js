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

// Desenha a rota e mostra os km.
function updateRoute() {
    // TODO 2.6: a) Desenhar a rota com drawRoute().
    //           b) Calcular os km com routeLength().
    //           c) Mostrar os km em "route-km", arredondados com Math.round().
    //           d) Atualizar a barra da magia com showMagic().

    // TODO 2.9: Se a viagem acabou (isFinished()), comparar os km com MAX_KM
    // e mostrar uma mensagem: "Natal salvo!" ou "Fiquei sem magia!".
}

// Esta função corre quando o Ninja clica numa casa ou no Polo Norte.
// O place é o sítio onde clicou.
function visitPlace(place) {
    // TODO 2.7: Há cliques que não valem. Nestes casos, mostrar um erro e parar:
    //   a) clicou no Polo Norte (place === NORTH_POLE), mas ainda faltam casas;
    //   b) clicou numa casa que já está na rota.
    // Dica: antes de voltar ao Polo, a rota tem de ter houses.length + 1 sítios.
    // Dica: route.includes(place) diz se um sítio já está na rota.

    // TODO 2.8: Acrescentar o sítio à rota e atualizar a página.
}

// Esta parte já está feita. Liga os cliques no mapa à tua função visitPlace().
// Depois de a viagem acabar, os cliques deixam de contar.
onPlaceClick(function (place) {
    if (houses.length > 0 && !isFinished()) {
        visitPlace(place);
    }
});

// TODO 2.10: Quando o Ninja clicar no botão "reset-route" (criado no TODO 2.5):
//   a) pôr a rota outra vez só com o Polo Norte;
//   b) apagar a mensagem, com showMessage("", "");
//   c) atualizar a página.
// Dica: elemento.addEventListener("click", function () { ... })
