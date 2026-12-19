// ==========================================================
// route.js - as contas das rotas e as ideias das duendes
//
// Uma rota é uma lista de sítios, pela ordem da visita.
// Começa e acaba no Polo Norte:
//   [NORTH_POLE, casa B, casa A, casa C, NORTH_POLE]
// ==========================================================


// ---------------- DESAFIO 2 ----------------

// Devolve a distância em linha reta entre dois sítios, em km.
// Cada sítio tem um .x e um .y
function distance(place1, place2) {
    const width = place2.x - place1.x;
    const height = place2.y - place1.y;

    // Não faz mal se a largura ou a altura forem negativas, porque o resultado é igual.
    return Math.hypot(width, height);
}

// Devolve o comprimento de uma rota inteira, em km.
function routeLength(route) {
    let total = 0;

    // Paramos um sítio antes do fim, porque o último já não tem "próximo".
    for (let i = 0; i < route.length - 1; i++) {
        total = total + distance(route[i], route[i + 1]);
    }

    return total;
}


// ---------------- DESAFIO 3 ----------------
// A Andreia é preguiçosa e vai sempre à casa mais próxima.

// Devolve a casa da lista que está mais perto do sítio onde estamos.
function closestHouse(place, houses) {
    let closest = houses[0];

    for (const house of houses) {
        if (distance(place, house) < distance(place, closest)) {
            closest = house;
        }
    }

    return closest;
}

// Devolve a rota da Andreia.
function lazyRoute(houses) {
    // Fazemos uma cópia da lista de casas, para podermos ir riscando as visitadas.
    const route = [NORTH_POLE];
    const toVisit = houses.slice();

    while (toVisit.length > 0) {
        const current = route[route.length - 1];
        const next = closestHouse(current, toVisit);

        route.push(next);
        toVisit.splice(toVisit.indexOf(next), 1);
    }

    route.push(NORTH_POLE);
    return route;
}


// ---------------- DESAFIO 4 ----------------
// A Matilde é trabalhadora e experimenta todas as rotas possíveis.

// Devolve quantas rotas existem com este número de casas.
// Com 3 casas: 3 × 2 × 1 = 6. A esta conta chama-se fatorial.
function countRoutes(numberOfHouses) {
    let total = 1;

    for (let i = 1; i <= numberOfHouses; i++) {
        total = total * i;
    }

    return total;
}

// Esta função já está feita, não precisas de mexer!
// Devolve uma lista com todas as ordens possíveis das casas.
// Por exemplo, com as casas A e B devolve [[A, B], [B, A]].
function allOrders(houses) {
    const orders = [];
    const order = houses.slice();

    // Escolhe a casa da posição indicada e, depois, todas as que vêm a seguir.
    // A função chama-se a si própria (a isto chama-se recursividade).
    function choose(position) {
        if (position === order.length) {
            orders.push(order.slice());
            return;
        }

        for (let i = position; i < order.length; i++) {
            // Troca duas casas, continua a partir daí, e desfaz a troca no fim.
            [order[position], order[i]] = [order[i], order[position]];
            choose(position + 1);
            [order[position], order[i]] = [order[i], order[position]];
        }
    }

    choose(0);
    return orders;
}

// Devolve a rota da Matilde, que é a mais curta de todas.
function hardworkingRoute(houses) {
    let bestRoute = null;
    let bestKm = Infinity;

    for (const order of allOrders(houses)) {
        const route = [NORTH_POLE, ...order, NORTH_POLE];
        const km = routeLength(route);

        if (km < bestKm) {
            bestKm = km;
            bestRoute = route;
        }
    }

    return bestRoute;
}


// ---------------- DESAFIO 5 ----------------
// A Sofia é esperta. Pega numa rota já feita e vai-lhe dando uns retoques.

// Devolve uma rota nova, igual à que recebe, mas com o troço entre as
// posições start e end (as duas incluídas) feito ao contrário.
function reverseSection(route, start, end) {
    const before = route.slice(0, start);
    // O slice() não inclui a última posição, por isso precisamos do + 1.
    const section = route.slice(start, end + 1);
    const after = route.slice(end + 1);

    return [...before, ...section.reverse(), ...after];
}

// Devolve a rota depois dos retoques da Sofia.
function improveRoute(route) {
    let best = route;
    let improved = true;

    while (improved) {
        improved = false;

        // O start e o end nunca chegam às pontas da lista, porque lá está o Polo Norte.
        for (let start = 1; start < best.length - 2; start++) {
            for (let end = start + 1; end < best.length - 1; end++) {
                const candidate = reverseSection(best, start, end);

                if (routeLength(candidate) < routeLength(best)) {
                    best = candidate;
                    improved = true;
                }
            }
        }
    }

    return best;
}
