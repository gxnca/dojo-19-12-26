// ==========================================================
// map.js - o desenho do mapa
// Este ficheiro já está feito, não precisas de mexer.
// Se quiseres, podes mudar as cores das luzes.
//
// O mapa tem 480 de largura e 360 de altura. O ponto (0, 0) é o canto
// de cima, à esquerda. O x cresce para a direita e o y cresce para baixo.
//
// O que podes usar nos outros ficheiros:
//   drawHouses(houses)       desenha as casas
//   drawRoute(route)         desenha a rota com luzes de Natal
//   await flyRoute(route)    o trenó voa pela rota, casa a casa
//   onMapClick(funcao)       chama a função quando clicas na neve
//   onPlaceClick(funcao)     chama a função quando clicas numa casa ou no Polo
// ==========================================================

// As cores das luzes de Natal. Experimenta mudá-las!
let lightColors = ["#ff4d4d", "#ffd24d", "#4ddb7a", "#4db8ff"];

const map = document.getElementById("map");

// Cria um elemento de desenho (SVG) e põe-no dentro de outro.
function createShape(type, attributes, parent) {
    const shape = document.createElementNS("http://www.w3.org/2000/svg", type);

    for (const name in attributes) {
        shape.setAttribute(name, attributes[name]);
    }

    parent.appendChild(shape);
    return shape;
}

// As camadas do mapa, de baixo para cima.
map.setAttribute("viewBox", "0 0 480 360");
const landscapeLayer = createShape("g", {}, map);
const lightsLayer = createShape("g", {}, map);
const poleLayer = createShape("g", {}, map);
const housesLayer = createShape("g", {}, map);
const sleighLayer = createShape("g", { class: "sleigh" }, map);
const snowLayer = createShape("g", { class: "snow" }, map);


// ---------------- A paisagem ----------------

function drawTree(x, y, size) {
    const tree = createShape("g", { transform: "translate(" + x + " " + y + ") scale(" + size + ")" }, landscapeLayer);
    createShape("rect", { x: -2, y: 8, width: 4, height: 6, fill: "#4a3426" }, tree);
    createShape("path", { d: "M0 -16 L10 0 H-10 Z M0 -8 L13 10 H-13 Z", fill: "#1f5c48" }, tree);
    createShape("path", { d: "M0 -16 L4 -9.6 Q0 -7 -4 -9.6 Z", fill: "#e8f0fb" }, tree);
}

function drawLandscape() {
    createShape("rect", { width: 480, height: 360, fill: "#1b2b4f" }, landscapeLayer);

    // Montes de neve.
    createShape("path", { d: "M0 80 Q120 30 250 75 T480 60 V360 H0 Z", fill: "#223660" }, landscapeLayer);
    createShape("path", { d: "M0 190 Q140 130 280 185 T480 170 V360 H0 Z", fill: "#2a4171" }, landscapeLayer);
    createShape("path", { d: "M0 300 Q150 235 300 290 T480 275 V360 H0 Z", fill: "#334d82" }, landscapeLayer);

    const trees = [
        [24, 60, 0.9], [44, 70, 0.7], [160, 46, 0.8], [330, 50, 0.9], [350, 62, 0.7],
        [455, 85, 1], [140, 165, 0.9], [300, 200, 0.8], [448, 215, 1], [430, 226, 0.7],
        [18, 225, 0.8], [130, 340, 0.9], [265, 330, 1], [284, 338, 0.7], [440, 325, 1]
    ];

    for (const [x, y, size] of trees) {
        drawTree(x, y, size);
    }
}

function drawSnow() {
    for (let i = 0; i < 45; i++) {
        const flake = createShape("circle", {
            cx: Math.random() * 480,
            cy: -5,
            r: 0.6 + Math.random() * 1.4
        }, snowLayer);

        // Cada floco cai à sua velocidade. O atraso negativo faz com que já comece a meio da queda.
        const seconds = 8 + Math.random() * 10;
        flake.style.animationDuration = seconds + "s";
        flake.style.animationDelay = (-Math.random() * seconds) + "s";
    }
}


// ---------------- O Polo Norte, as casas e o trenó ----------------

let placeClickFunction = null;

// Escreve o nome por baixo de uma casa (ou do Polo) e deixa-a pronta para receber cliques.
function finishPlace(shape, place) {
    const label = createShape("text", { y: 29, class: "place-label" }, shape);
    label.textContent = place.name;

    shape.addEventListener("click", function () {
        if (placeClickFunction !== null) {
            placeClickFunction(place);
        }
    });
}

function drawNorthPole() {
    const pole = createShape("g", {
        class: "place",
        transform: "translate(" + NORTH_POLE.x + " " + NORTH_POLE.y + ")"
    }, poleLayer);

    createShape("ellipse", { cy: 13, rx: 18, ry: 4, fill: "#e8f0fb" }, pole);
    createShape("rect", { x: -3.5, y: -18, width: 7, height: 31, rx: 2, fill: "white" }, pole);
    createShape("path", {
        d: "M-3.5 -11 L3.5 -15 V-10 L-3.5 -6 Z M-3.5 -1 L3.5 -5 V0 L-3.5 4 Z M-3.5 9 L3.5 5 V10 L-3.5 13 Z",
        fill: "#d92b2b"
    }, pole);
    createShape("circle", { cy: -21, r: 5, fill: "#ffd24d" }, pole);
    finishPlace(pole, NORTH_POLE);
}

// Desenha todas as casas da lista (as que lá estavam são apagadas).
function drawHouses(houses) {
    housesLayer.innerHTML = "";

    for (const house of houses) {
        const shape = createShape("g", {
            class: "place house",
            "data-name": house.name,
            transform: "translate(" + house.x + " " + house.y + ")"
        }, housesLayer);

        createShape("ellipse", { cy: 13, rx: 18, ry: 4, fill: "#e8f0fb" }, shape);
        createShape("rect", { x: 5, y: -14, width: 4, height: 9, fill: "#8a4b3a" }, shape);
        createShape("rect", { x: -12, y: -3, width: 24, height: 16, fill: "#b5523b" }, shape);
        createShape("path", { d: "M-16 -2 L0 -16 L16 -2 Z", fill: "#f4f8ff" }, shape);
        createShape("rect", { x: -9, y: 1, width: 6, height: 6, class: "window" }, shape);
        createShape("rect", { x: 3, y: 1, width: 6, height: 6, class: "window" }, shape);

        // O presente só aparece depois de o Pai Natal passar por lá.
        const gift = createShape("g", { class: "gift", transform: "translate(17 9)" }, shape);
        createShape("rect", { x: -5, y: -5, width: 10, height: 9, fill: "#2e9e5b" }, gift);
        createShape("path", { d: "M-1 -5 H1 V4 H-1 Z M-5 -2 H5 V0 H-5 Z M0 -5 L-4 -9 V-5 Z M0 -5 L4 -9 V-5 Z", fill: "#ffd24d" }, gift);

        finishPlace(shape, house);
    }
}

function drawSleigh() {
    // Trenó.
    createShape("path", { d: "M-16 -8 Q-15 2 -8 2 H6 Q11 2 11 -5 L4 -3 H-8 Q-12 -3 -12 -8 Z", fill: "#d92b2b" }, sleighLayer);
    createShape("path", { d: "M-15 6 H10 Q15 6 14 1 M-8 2 V6 M5 2 V6", fill: "none", stroke: "#ffd24d", "stroke-width": 1.6 }, sleighLayer);

    // Saco dos presentes e Pai Natal.
    createShape("circle", { cx: -7, cy: -7, r: 5, fill: "#9a6b3f" }, sleighLayer);
    createShape("circle", { cx: 2, cy: -5, r: 4, fill: "#d92b2b" }, sleighLayer);
    createShape("circle", { cx: 2, cy: -11, r: 3.2, fill: "#f6cfae" }, sleighLayer);
    createShape("path", { d: "M-1.2 -10 Q2 -4 5.2 -10 Q2 -8 -1.2 -10 Z", fill: "white" }, sleighLayer);
    createShape("path", { d: "M-1.5 -12.5 L5.5 -12.5 Q3 -18 -3 -17 Z", fill: "#d92b2b" }, sleighLayer);
    createShape("circle", { cx: -3, cy: -17, r: 1.5, fill: "white" }, sleighLayer);

    moveSleigh(NORTH_POLE);
}

// O trenó fica um bocadinho acima da casa, para não a tapar.
function moveSleigh(place) {
    sleighLayer.style.transform = "translate(" + place.x + "px, " + (place.y - 24) + "px)";
}


// ---------------- A rota ----------------

// Desenha a rota (uma lista de sítios) com luzes de Natal,
// acende as casas visitadas e leva o trenó até ao último sítio.
function drawRoute(route) {
    lightsLayer.innerHTML = "";
    let lightNumber = 0;

    for (let i = 0; i < route.length - 1; i++) {
        const from = route[i];
        const to = route[i + 1];
        createShape("line", { x1: from.x, y1: from.y, x2: to.x, y2: to.y, class: "wire" }, lightsLayer);

        // Uma luz a cada 12 km, mais ou menos.
        const lights = Math.floor(Math.hypot(to.x - from.x, to.y - from.y) / 12);

        for (let j = 1; j < lights; j++) {
            const light = createShape("circle", {
                cx: from.x + (to.x - from.x) * j / lights,
                cy: from.y + (to.y - from.y) * j / lights,
                r: 2.6,
                fill: lightColors[lightNumber % lightColors.length],
                class: "light"
            }, lightsLayer);

            light.style.animationDelay = (lightNumber % 4) * -0.4 + "s";
            lightNumber = lightNumber + 1;
        }
    }

    const visitedNames = route.map(function (place) {
        return place.name;
    });

    for (const shape of housesLayer.children) {
        shape.classList.toggle("visited", visitedNames.includes(shape.dataset.name));
    }

    if (route.length > 0) {
        moveSleigh(route[route.length - 1]);
    }
}

// O número do voo atual. Se começar um voo novo, o antigo percebe que tem de parar.
let currentFlight = 0;

// O trenó voa pela rota, casa a casa. É "async" porque o voo demora um bocadinho.
async function flyRoute(route) {
    currentFlight = currentFlight + 1;
    const flight = currentFlight;

    map.scrollIntoView({ behavior: "smooth", block: "nearest" });

    for (let stops = 1; stops <= route.length; stops++) {
        drawRoute(route.slice(0, stops));

        await new Promise(function (resolve) {
            setTimeout(resolve, 650);
        });

        if (flight !== currentFlight) {
            return;
        }
    }
}


// ---------------- Os cliques ----------------

// Chama a função sempre que alguém clica numa casa ou no Polo Norte.
// A função recebe o sítio onde se clicou, por exemplo { name: "A", x: 120, y: 80 }.
function onPlaceClick(clickFunction) {
    placeClickFunction = clickFunction;
    map.classList.add("places-clickable");
}

// Chama a função sempre que alguém clica na neve (fora das casas).
// A função recebe a posição do clique, por exemplo { x: 120, y: 80 }.
function onMapClick(clickFunction) {
    map.classList.add("snow-clickable");

    map.addEventListener("click", function (event) {
        if (event.target.closest(".place") !== null) {
            return;
        }

        // Converter os píxeis do ecrã para as medidas do mapa.
        const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(map.getScreenCTM().inverse());

        // Longe das bordas, para a casa não ficar cortada.
        clickFunction({
            x: Math.round(Math.min(455, Math.max(25, point.x))),
            y: Math.round(Math.min(325, Math.max(45, point.y)))
        });
    });
}

drawLandscape();
drawNorthPole();
drawSleigh();
drawSnow();
