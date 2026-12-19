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
    // TODO 2.1: Calcular a distância.
    //
    // Dica: Math.hypot(largura, altura) dá a distância em linha reta
    // (usa o teorema de Pitágoras).
    // Experimenta na consola do navegador:  Math.hypot(3, 4)
    // Que contas tens de fazer com os .x e os .y para saber a largura e a altura?
}

// Devolve o comprimento de uma rota inteira, em km.
function routeLength(route) {
    // TODO 2.2: Criar uma variável para o total, a começar em 0.

    // TODO 2.3: Percorrer a rota e somar a distância de cada "salto":
    // do sítio i para o sítio i + 1.
    // Dica: uma rota com 4 sítios só tem 3 saltos. Onde é que o ciclo "for" tem de parar?

    // TODO 2.4: Devolver o total.
}


// ---------------- DESAFIO 3 ----------------
// A Andreia é preguiçosa e vai sempre à casa mais próxima.

// Devolve a casa da lista que está mais perto do sítio onde estamos.
function closestHouse(place, houses) {
    // TODO 3.1: Encontrar a casa mais próxima.
    //   a) Começar por fingir que a mais próxima é a primeira (houses[0]).
    //   b) Percorrer todas as casas. Se alguma estiver mais perto, passa a ser essa.
    //   c) Devolver a mais próxima.
    // Dica: usa a função distance() que já fizeste.
}

// Devolve a rota da Andreia.
function lazyRoute(houses) {
    // Estas duas linhas já estão feitas. A rota começa no Polo Norte, e fazemos
    // uma cópia da lista de casas, para podermos ir riscando as visitadas.
    const route = [NORTH_POLE];
    const toVisit = houses.slice();

    // TODO 3.2: Enquanto houver casas por visitar (ciclo "while"):
    //   a) descobrir onde estamos agora, que é o último sítio da rota;
    //   b) descobrir a casa mais próxima com closestHouse();
    //   c) acrescentá-la à rota;
    //   d) riscá-la da lista toVisit.
    // Dica: o último sítio é route[route.length - 1].
    // Dica: para riscar uma casa:  toVisit.splice(toVisit.indexOf(casa), 1)
    // Atenção: se te esqueceres de riscar a casa, o ciclo nunca mais acaba!

    // TODO 3.3: Voltar ao Polo Norte e devolver a rota.
}


// ---------------- DESAFIO 4 ----------------
// A Matilde é trabalhadora e experimenta todas as rotas possíveis.

// Devolve quantas rotas existem com este número de casas.
// Com 3 casas: 3 × 2 × 1 = 6. A esta conta chama-se fatorial.
function countRoutes(numberOfHouses) {
    // TODO 4.1: Calcular o fatorial.
    // Dica: começa com um total de 1 e usa um ciclo "for" para multiplicar
    // por 1, por 2, por 3, ... até numberOfHouses.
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
    // TODO 4.2: Criar duas variáveis: a melhor rota até agora (null, ainda não há nenhuma)
    // e os km da melhor rota (Infinity, ou seja, infinito: qualquer rota ganha a isto!).

    // TODO 4.3: Para cada ordem de allOrders(houses):
    //   a) criar a rota completa, com o Polo Norte no início e no fim;
    //   b) medir a rota com routeLength();
    //   c) se for mais curta do que a melhor, guardar a rota e os km.
    // Dica: [NORTH_POLE, ...order, NORTH_POLE] cria uma lista com tudo seguido.

    // TODO 4.4: Devolver a melhor rota.
}


// ---------------- DESAFIO 5 (opcional) ----------------
// A Sofia é esperta. Pega numa rota já feita e vai-lhe dando uns retoques.

// Devolve uma rota nova, igual à que recebe, mas com o troço entre as
// posições start e end (as duas incluídas) feito ao contrário.
function reverseSection(route, start, end) {
    // TODO 5.1: Inverter um troço da rota.
    // Dica: corta a rota em três partes com .slice(): antes, o troço e depois.
    // Vira o troço com .reverse() e junta tudo:  [...before, ...section, ...after]
    // Atenção: o .slice(a, b) não inclui a posição b!
}

// Devolve a rota depois dos retoques da Sofia.
function improveRoute(route) {
    // TODO 5.2: Experimentar inverter todos os troços possíveis, e ficar com a rota nova
    // sempre que for mais curta. Repetir tudo até já nenhum troço melhorar a rota.
    // Dica: precisas de dois ciclos "for" (um para o start e outro para o end) dentro de um "while".
    // Atenção: o Polo Norte (a primeira e a última posição) não pode sair do sítio!
}
