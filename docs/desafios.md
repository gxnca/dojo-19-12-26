# 🎄 Aldeia de Natal - Desafios passo a passo

Cada passo corresponde a um comentário `TODO` no código, com o mesmo número. Segue a ordem!

**Antes de começar:** abre o site com o Live Server e carrega em **F12** para veres a **Consola**. Se alguma coisa não funcionar, é lá que aparecem os erros (a vermelho).

---

## Desafio 1: Construir a aldeia

**Objetivo:** clicar na neve e ver aparecer uma casa.

O mapa tem 480 de largura e 360 de altura. Cada sítio tem duas coordenadas: o `x` (quanto andas para a direita) e o `y` (quanto andas para baixo). Atenção: numa página web, o ponto (0, 0) é o canto de **cima**, à esquerda!

Cada casa guardada vai ter esta forma:

```javascript
{
    name: "A",
    x: 120,
    y: 80
}
```

### Em `js/village.js`

- **TODO 1.1**: `houseName(index)`: transforma o número de uma casa numa letra.
  - Na consola, experimenta `String.fromCharCode(65)` e `String.fromCharCode(66)`. Vês o padrão?
  - Testa na consola: `houseName(0)` tem de dar `"A"` e `houseName(3)` tem de dar `"D"`.
- **TODO 1.2**: `addHouse(x, y)`: acrescenta uma casa à aldeia e guarda-a.
  - `houses.length` é o número de casas que já existem.
  - Testa na consola: `addHouse(200, 100)` e depois `getHouses()`.

### Em `js/builder.js`

- **TODO 1.3**: Guarda numa constante o elemento `house-count`.
- **TODO 1.4**: Completa a função `updateVillage()`.
  - Para escrever num elemento da página: `elemento.textContent = ...`.
- **TODO 1.5**: Chama a função `updateVillage()` ao abrir a página.
- **TODO 1.6**: Não deixes construir mais do que `MAX_HOUSES` casas.
  - Para mostrar mensagens usa a função que já está feita: `showMessage("texto", "error")`.
- **TODO 1.7**: Acrescenta a casa no sítio do clique e atualiza a página.

### Resultado esperado

| O que fazes | O que acontece |
|-------------|----------------|
| Clicas na neve | Aparece uma casa e o número aumenta |
| Clicas em "Aldeia das renas" ou "Aldeia armadilha" | Aparece uma aldeia com 5 casas |
| Atualizas a página (F5) | A aldeia continua lá |
| Tentas construir a 10.ª casa | Mensagem de erro |
| Clicas em "Apagar tudo" | A aldeia fica vazia |

### Para pensar

1. Se uma casa tem um `y` muito pequeno, fica em cima ou em baixo no mapa?
2. Abre o **F12** → **Application** (ou **Armazenamento**) → **Local Storage** e procura a chave `christmasVillage`. Reconheces as tuas casas?
3. O que acontece se mudares lá o `x` de uma casa e atualizares a página?

---

## Desafio 2: Tu és o Pai Natal!

**Objetivo:** escolher a rota com cliques e ver a magia do trenó a gastar-se.

No nosso mapa fazemos de conta que cada passo vale **1 km**.

**Antes de começar:** na página Aldeia, escolhe a **Aldeia das renas**.

### Em `js/route.js`

- **TODO 2.1**: `distance(place1, place2)`: devolve a distância em linha reta entre dois sítios.
  - Na consola, experimenta `Math.hypot(3, 4)`. Se andares 3 para o lado e 4 para baixo, ficas a 5 do sítio de onde saíste.
  - Testa na consola: `Math.round(distance(NORTH_POLE, getHouses()[0]))` tem de dar `382`.
- **TODO 2.2 a 2.4**: `routeLength(route)`: soma a distância de todos os saltos.
  - Num ciclo `for`, `route[i]` é o sítio onde estás e `route[i + 1]` é o sítio a seguir.
  - Testa na consola: `Math.round(routeLength([NORTH_POLE, ...getHouses(), NORTH_POLE]))` tem de dar `1544`.

### Em `santa.html`

- **TODO 2.5**: Cria o botão para recomeçar a viagem, com `id="reset-route"`.

### Em `js/santa.js`

A variável `route` guarda a rota que estás a fazer. No início só tem o Polo Norte.

- **TODO 2.6**: Completa a função `updateRoute()`, que desenha a rota e mostra os km.
- **TODO 2.7**: Em `visitPlace(place)`, trata dos cliques que não valem.
  - `return;` pára a função a meio.
- **TODO 2.8**: Acrescenta o sítio à rota (`.push()`) e atualiza a página.
- **TODO 2.9**: Volta à função `updateRoute()`. Quando a viagem acabar, diz se o Natal está salvo.
- **TODO 2.10**: Faz o botão de recomeçar funcionar.

### Resultado esperado

Na **Aldeia das renas**:

| O que fazes | O que acontece |
|-------------|----------------|
| Clicas numa casa | O trenó voa até lá, as janelas acendem-se e os km aumentam |
| Clicas outra vez na mesma casa | Mensagem de erro |
| Clicas no Polo Norte antes do fim | Mensagem de erro |
| Fazes A, B, C, D, E e Polo | 1544 km: "Fiquei sem magia!" |
| Clicas em recomeçar | O trenó volta ao Polo Norte |

### Para pensar

1. Há duas rotas com menos de 900 km. Consegues encontrar uma?
2. Faz a mesma rota ao contrário. Os quilómetros mudam? Porquê?
3. Quando as luzes da tua rota se cruzam, é bom ou mau sinal?
4. Como é que sabes que a tua rota é **mesmo** a mais curta?

---

## Desafio 3: Andreia, a preguiçosa

**Objetivo:** ensinar o computador a escolher sempre a casa mais próxima.

A Andreia diz: *"Em cada casa, vamos sempre para a mais próxima que ainda não visitámos!"* É como arrumar o quarto apanhando sempre o brinquedo que está mais perto.

A uma ideia destas, que é rápida e dá uma resposta boa, mas nem sempre a melhor, chama-se **heurística**.

### Em `js/route.js`

- **TODO 3.1**: `closestHouse(place, houses)`: devolve a casa mais próxima.
  - Começa com a primeira casa e vai trocando sempre que encontrares uma mais perto.
  - Testa na consola, com a Aldeia das renas: `closestHouse(NORTH_POLE, getHouses())` tem de dar a casa `B`.
- **TODO 3.2**: `lazyRoute(houses)`: enquanto houver casas por visitar, vai à mais próxima.
  - Não te esqueças de riscar a casa da lista `toVisit`! Senão o ciclo nunca acaba e a página bloqueia. Se isso acontecer, fecha o separador, corrige o código e abre a página outra vez.
- **TODO 3.3**: Volta ao Polo Norte e devolve a rota.

### Em `elves.html`

- **TODO 3.4**: Cria a caixa dos quilómetros da Andreia, com `id="lazy-km"`.

### Em `js/elves.js`

- **TODO 3.5**: Cria a função `async runLazyElf()`.
  - Lembras-te do `await`? O voo do trenó demora um bocadinho, e o `await` espera que ele acabe. Só o podes usar dentro de uma função marcada com `async`.
- **TODO 3.6**: Liga a função ao botão `lazy-button`.

### Resultado esperado

| Aldeia | Rota da Andreia | Quilómetros |
|--------|-----------------|-------------|
| Aldeia das renas | Polo → B → D → C → A → E → Polo | 925 km |
| Aldeia armadilha | Polo → A → C → D → B → E → Polo | 1156 km |

### Para pensar

1. O Natal está salvo?
2. Na Aldeia armadilha, que casa ficou esquecida para o fim? Quanto custou lá ir?
3. Constrói uma aldeia onde a Andreia se engane muito. Qual é o truque?
4. E consegues construir uma aldeia onde ela acerte na melhor rota?

---

## Intervalo

Estica as pernas, bebe um chocolate quente e volta com energia de rena!

---

## Desafio 4: Matilde, a trabalhadora

**Objetivo:** experimentar todas as rotas e ficar com a mais curta.

A Matilde diz: *"Se experimentarmos todas, a melhor não nos escapa!"* A isto chama-se **força bruta**. Mas quantas rotas são?

Com 3 casas, há 3 escolhas para a primeira, sobram 2 para a segunda e 1 para a terceira: 3 × 2 × 1 = **6** rotas. Em matemática, a esta conta chama-se **fatorial**.

### Em `js/route.js`

- **TODO 4.1**: `countRoutes(numberOfHouses)`: calcula o fatorial.
  - Testa na consola: `countRoutes(3)` tem de dar `6` e `countRoutes(5)` tem de dar `120`.
- **TODO 4.2 a 4.4**: `hardworkingRoute(houses)`: mede todas as rotas e devolve a melhor.
  - A função `allOrders()` já está feita. Experimenta na consola: `allOrders(["A", "B", "C"])`.
  - Os três pontinhos em `[NORTH_POLE, ...order, NORTH_POLE]` despejam as casas todas para dentro da lista nova.

### Em `js/elves.js`

- **TODO 4.5**: Cria a função `async runHardworkingElf()`, com um cronómetro.
  - `performance.now()` diz que horas são, em milissegundos. Vê as horas antes e depois, e faz a diferença.
- **TODO 4.6**: Liga a função ao botão `hard-button`.

### Resultado esperado

| Aldeia | Rotas testadas | Quilómetros |
|--------|----------------|-------------|
| Aldeia das renas | 120 | 872 km |
| Aldeia armadilha | 120 | 872 km |

Na Aldeia das renas, a rota é Polo → B → E → A → C → D → Polo. Na Aldeia armadilha, é Polo → A → E → C → D → B → Polo. (Ao contrário também está certo!)

### Para pensar

1. Constrói aldeias com 7, 8 e 9 casas e aponta o tempo da Matilde. O que acontece a cada casa nova?
2. Experimenta `countRoutes(10)`, `countRoutes(15)` e `countRoutes(20)` na consola. Que números são esses?
3. O Pai Natal tem milhões de casas para visitar. A Matilde consegue ajudá-lo?
4. Quem é melhor, a Andreia ou a Matilde? Depende de quê?

---

## Desafio 5: Sofia, a esperta (opcional)

Só para quem já tem os Desafios 3 e 4 a funcionar!

### Primeiro, investiga

Na Aldeia das renas, manda voar a Andreia e olha para as luzes. Há dois fios que se cruzam! Agora manda voar a Matilde. Ainda há cruzamentos?

### A ideia

A Sofia pega numa rota já feita, escolhe um troço e faz esse troço **ao contrário**:

```text
antes:   Polo → B → [D → C → A → E] → Polo      925 km
depois:  Polo → B → [E → A → C → D] → Polo      872 km
```

Se a rota nova for mais curta, fica com ela. Depois experimenta outro troço, e outro, até já nenhum ajudar.

### Em `js/route.js`

- **TODO 5.1**: `reverseSection(route, start, end)`: faz um troço da rota ao contrário.
  - Testa na consola: `reverseSection(["Polo", "A", "B", "C", "Polo"], 1, 3)` tem de dar `["Polo", "C", "B", "A", "Polo"]`.
- **TODO 5.2**: `improveRoute(route)`: experimenta todos os troços até não haver mais melhorias.

### Em `js/elves.js`

- **TODO 5.3**: Cria a função `async runCleverElf()` e liga-a ao botão `clever-button`.

### Resultado esperado

- Nas duas aldeias prontas, a Sofia chega aos **872 km**, tal como a Matilde.

### Para pensar

1. Constrói várias aldeias com 8 casas. A Sofia acerta sempre na melhor rota?
2. A Sofia usa força bruta ou uma heurística?

### E no mundo real?

As empresas de entregas têm um problema parecido com o do Pai Natal. Com muitas paragens, não dá para testar todas as rotas. Por isso usam **heurísticas**, parecidas com a da Sofia, que encontram rotas muito boas em pouco tempo.

---

## Desafios bónus

Escolhe os que quiseres, por qualquer ordem:

- Um botão que constrói uma aldeia aleatória com 7 casas. Investiga `Math.random()`. Consegues evitar que as casas fiquem umas em cima das outras?
- Apagar uma casa com um clique, na página da aldeia. Usa `onPlaceClick()` para saber em que casa se clicou. Que nome devem ter as casas que ficam?
- Um botão que muda as cores das luzes. As cores estão na variável `lightColors`, no topo de `js/map.js`.
- Uma tabela com os km de cada duende, que também diz se a magia chegou.
- Uma previsão do tempo da Matilde. Se ela demorou um certo tempo com 9 casas, quanto demorava com 15? E com 20?
- Um design ao teu gosto. Muda as cores no topo de `css/style.css`, ou desenha renas para o trenó em `js/map.js`.
