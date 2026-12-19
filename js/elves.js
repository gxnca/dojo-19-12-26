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

// TODO 3.5: Criar uma função async runLazyElf() que:
//   a) descobre a rota da Andreia com lazyRoute(houses);
//   b) mostra os km em "lazy-km" (arredondados!) e a rota em "lazy-route",
//      com a ajuda de routeToText();
//   c) manda o trenó voar:  await flyRoute(route)


// TODO 3.6: Chamar runLazyElf() quando o Ninja clica no botão "lazy-button".
// Dica: elemento.addEventListener("click", nomeDaFuncao)



// ---------------- DESAFIO 4 ----------------

// TODO 4.5: Criar uma função async runHardworkingElf() que:
//   a) mostra em "hard-count" quantas rotas há, com countRoutes();
//   b) guarda a hora de início:  const start = performance.now();
//   c) descobre a rota da Matilde com hardworkingRoute(houses);
//   d) calcula quanto tempo passou:  performance.now() - start  (em milissegundos)
//      e mostra-o em "hard-time";
//   e) mostra os km em "hard-km" e a rota em "hard-route";
//   f) manda o trenó voar.


// TODO 4.6: Chamar runHardworkingElf() quando o Ninja clica no botão "hard-button".



// ---------------- DESAFIO 5 (opcional) ----------------
// Só depois de os Desafios 3 e 4 estarem a funcionar.

// TODO 5.3: Criar uma função async runCleverElf() que pega na rota da Andreia,
// a melhora com improveRoute(), mostra o resultado em "clever-km" e "clever-route"
// e manda o trenó voar. Depois, ligá-la ao botão "clever-button".
