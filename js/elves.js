// ==========================================================
// elves.js - as duendes ao trabalho (página elves.html)
// Aqui ligamos as ideias das duendes (route.js) à página.
// ==========================================================

// As casas da aldeia que construíste no Desafio 1.
const houses = getHouses();
drawHouses(houses);

if (houses.length === 0) {
    const elvesMessage = document.getElementById("elves-message");
    elvesMessage.textContent = "A aldeia ainda não tem casas. Vai primeiro à página Aldeia!";
    elvesMessage.className = "message error";
}

// Esta função já está feita. Transforma uma rota num texto, por exemplo "Polo → A → B → Polo".
function routeToText(route) {
    const names = route.map(function (place) {
        return place.name;
    });

    return names.join(" → ");
}


// ---------------- DESAFIO 3 ----------------

// Mostra a rota da Andreia e manda o trenó voar.
// É "async" porque usa "await" para esperar pelo fim do voo.
async function runLazyElf() {
    const route = lazyRoute(houses);
    const km = routeLength(route);

    document.getElementById("lazy-km").textContent = Math.round(km) + " km";
    document.getElementById("lazy-route").textContent = routeToText(route);
    showScore("lazy", km);

    await flyRoute(route);
}

document.getElementById("lazy-button").addEventListener("click", runLazyElf);


// ---------------- DESAFIO 4 ----------------

// Mostra a rota da Matilde, quantas rotas ela testou e quanto tempo demorou.
async function runHardworkingElf() {
    const count = countRoutes(houses.length);
    document.getElementById("hard-count").textContent = count;

    // O cronómetro só mede a procura da rota, e não o voo do trenó.
    const start = performance.now();
    const route = hardworkingRoute(houses);
    const milliseconds = performance.now() - start;
    const km = routeLength(route);

    document.getElementById("hard-time").textContent = Math.round(milliseconds) + " ms";
    document.getElementById("hard-km").textContent = Math.round(km) + " km";
    document.getElementById("hard-route").textContent = routeToText(route);
    showScore("hard", km);
    showForecast(count, milliseconds);

    await flyRoute(route);
}

document.getElementById("hard-button").addEventListener("click", runHardworkingElf);


// ---------------- DESAFIO 5 ----------------

// A Sofia começa com a rota da Andreia e melhora-a.
async function runCleverElf() {
    const route = improveRoute(lazyRoute(houses));
    const km = routeLength(route);

    document.getElementById("clever-km").textContent = Math.round(km) + " km";
    document.getElementById("clever-route").textContent = routeToText(route);
    showScore("clever", km);

    await flyRoute(route);
}

document.getElementById("clever-button").addEventListener("click", runCleverElf);


// ---------------- BÓNUS: quadro das duendes ----------------

// Escreve no quadro os km de uma duende e se a magia chegou.
function showScore(elf, km) {
    document.getElementById("score-" + elf + "-km").textContent = Math.round(km) + " km";

    if (km <= MAX_KM) {
        document.getElementById("score-" + elf + "-magic").textContent = "Natal salvo";
    } else {
        document.getElementById("score-" + elf + "-magic").textContent = "Sem magia";
    }
}


// ---------------- BÓNUS: previsão do tempo da Matilde ----------------

// Usa a velocidade que acabámos de medir para adivinhar quanto demorariam 15 e 20 casas.
function showForecast(count, milliseconds) {
    const forecast = document.getElementById("hard-forecast");

    // Com poucas casas é tão rápido que o cronómetro não consegue medir bem.
    if (milliseconds < 20) {
        forecast.textContent = "Para uma previsão, experimenta uma aldeia com 8 ou 9 casas.";
        return;
    }

    const routesPerDay = count / milliseconds * 1000 * 60 * 60 * 24;
    const days = Math.round(countRoutes(15) / routesPerDay);
    const years = Math.round(countRoutes(20) / routesPerDay / 365);

    forecast.textContent = "A esta velocidade, 15 casas demoravam " + days.toLocaleString("pt-PT")
        + " dias e 20 casas demoravam " + years.toLocaleString("pt-PT") + " anos!";
}
