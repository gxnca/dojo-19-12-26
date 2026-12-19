# 🎄 Aldeia de Natal - Guia para mentores

Este guia acompanha o ramo `mentor`, que contém a solução completa da sessão **O caminho mais curto** (2 horas).

- Ramo `main`: projeto inicial para os Ninjas (com `TODO` por resolver).
- Ramo `mentor`: solução de todos os desafios, bónus incluídos, e este guia.

> **Não partilhes o ramo `mentor` com os Ninjas antes do fim da sessão.** Se distribuíres o projeto em ZIP ou num repositório próprio, inclui só o ramo `main`.

## Preparação

```text
git checkout mentor        # ver a solução
git checkout main          # voltar ao projeto dos Ninjas
git diff main mentor       # ver tudo o que os Ninjas têm de escrever
```

Para correr: abrir a pasta no VS Code e usar o **Live Server**, ou `python -m http.server 8000` na pasta do projeto.

Coisas a saber antes da sessão:

- **A aldeia fica guardada no `localStorage`**, que é separado por origem. `localhost:5500` e `127.0.0.1:5500` têm aldeias diferentes. Se "a aldeia desapareceu", confirma o endereço.
- **As páginas Pai Natal e Duendes usam a aldeia construída na página Aldeia.** Se um Ninja não acabou o Desafio 1, pode escrever `saveHouses(READY_VILLAGES.reindeer)` na consola, atualizar a página e continuar.
- **O mapa já está feito** (`js/map.js`). Os Ninjas só usam as funções listadas no topo desse ficheiro.
- **A Aldeia das renas é a aldeia do guião de Scratch**, com outras letras: Casa 1 = B, Casa 2 = E, Casa 3 = A, Casa 4 = C, Casa 5 = D. Os resultados (925 km e 872 km) são os mesmos. A duende que testa tudo chama-se Rita no guião de Scratch e Matilde aqui.
- Testa num dos computadores da sala: abre as três páginas no ramo `main` e confirma que a consola não tem erros.

## Horário sugerido

| Tempo | Duração | Atividade |
|-------|---------|-----------|
| 0:00 | 10 min | Introdução ao problema (desenho no quadro com 3 casas) |
| 0:10 | 20 min | Desafio 1: construir a aldeia |
| 0:30 | 25 min | Desafio 2: escolher a rota à mão |
| 0:55 | 20 min | Desafio 3: Andreia |
| 1:15 | 10 min | Intervalo |
| 1:25 | 20 min | Desafio 4: Matilde |
| 1:45 | 15 min | Desafio 5 (Sofia), bónus e demonstrações |

Pontos de controlo: se aos **0:30** um Ninja ainda não acabou o Desafio 1, usa o truque do `READY_VILLAGES` e avança. Os Desafios 3, 4 e 5 precisam de `distance` e `routeLength` (TODO 2.1 a 2.4). Se o tempo apertar, a página do Pai Natal (TODO 2.5 a 2.10) pode ficar para o fim.

## Introdução (10 min)

Ideias para a conversa inicial, sem computador:

1. Desenha no quadro o Polo Norte e 3 casas. "Por que ordem é que o Pai Natal deve visitar as casas?" Pede duas ou três propostas e compara-as.
2. "Quantas ordens diferentes existem?" Escreve as 6 com a ajuda deles. "E com 4 casas?" (24)
3. Deixa a pergunta no ar: "Como é que um computador descobre a melhor?"

## Desafio 1: Construir a aldeia

**Solução:** `houseName` e `addHouse` em `js/village.js`, e `js/builder.js`.

**Respostas às perguntas**

- *`y` pequeno*: a casa fica em cima. Nas páginas web o `y` cresce para baixo, ao contrário do Scratch e da matemática.
- *Local Storage*: está lá a lista de casas em texto, no formato JSON.
- *Mudar o `x` à mão*: a casa muda de sítio depois do F5.

**Dificuldades comuns**

| Sintoma | Causa provável | Dica a dar |
|---------|----------------|------------|
| A casa só aparece depois do F5 | Falta chamar `updateVillage()` no TODO 1.7 | "A casa foi guardada. Quem é que avisa o mapa?" |
| A casa chama-se `undefined` | `houseName` sem `return` | "A função faz a conta... e depois? Como é que entrega o resultado?" |
| As casas começam no B | Usam `houses.length + 1`, ou calculam o nome depois do `.push()` | "Quantas casas existem antes de construir a primeira?" |
| Nada acontece ao clicar | `addHouse` não chama `saveHouses()` | "A casa está na lista. E a lista, está guardada?" |
| A 10.ª casa é construída na mesma | Falta o `return` depois do `showMessage` | "Depois de mostrar o erro, a função continua ou pára?" |

## Desafio 2: Tu és o Pai Natal!

**Solução:** `distance` e `routeLength` em `js/route.js`, botão em `santa.html` e `js/santa.js`.

**Resultados esperados**

| Aldeia | Rota | Quilómetros |
|--------|------|-------------|
| Renas | Polo → A → B → C → D → E → Polo | 1544 |
| Renas | Polo → B → E → A → C → D → Polo | 872 (a melhor) |
| Armadilha | Polo → A → B → C → D → E → Polo | 1344 |
| Armadilha | Polo → A → E → C → D → B → Polo | 872 (a melhor) |

**Respostas às perguntas**

- *Menos de 900 km*: em cada aldeia só há 2 rotas em 120 que chegam, a melhor e a mesma ao contrário.
- *Ao contrário*: os quilómetros são iguais, porque a distância de A a B é a mesma de B a A.
- *Luzes cruzadas*: mau sinal. Uma rota com um cruzamento pode sempre ser encurtada, desfazendo-o. É a deixa para a Sofia.
- *É mesmo a mais curta?* Só se sabe comparando com todas. É a deixa para a Matilde.

> Nas aldeias construídas pelos Ninjas pode **não existir** nenhuma rota com menos de 900 km, sobretudo com muitas casas. Com 7 casas ao acaso, só cerca de 1 em cada 10 aldeias o permite. A Matilde tira as dúvidas.

**Dificuldades comuns**

| Sintoma | Causa | Dica |
|---------|-------|------|
| `Cannot read properties of undefined (reading 'x')` | O ciclo vai até `route.length`, em vez de `route.length - 1` | "No último sítio, qual é o próximo?" |
| Os km são `NaN` | `distance` sem `return`, ou um `.x` mal escrito | "Experimenta o `distance` sozinho na consola." |
| Não dá para voltar ao Polo | A verificação do `route.includes(place)` também apanha o Polo, que está na rota desde o início | "O Polo já está na rota? Desde quando?" |
| O Polo aceita o clique cedo demais | Comparam com `houses.length` em vez de `houses.length + 1` | "O Polo do início também conta?" |
| `Cannot read properties of null (reading 'addEventListener')` | Falta o botão do TODO 2.5, ou o `id` está diferente | "Compara letra a letra com o `id` no HTML." |
| `Assignment to constant variable` | Mudaram o `let route` para `const` | - |

## Desafio 3: Andreia

**Solução:** `closestHouse` e `lazyRoute` em `js/route.js`, caixa em `elves.html` e `runLazyElf` em `js/elves.js`.

**Resultados esperados:** 925 km na Aldeia das renas e 1156 km na Aldeia armadilha. Em nenhuma das duas a magia chega.

**Respostas às perguntas**

- *Casa esquecida*: na Aldeia armadilha é a E. A viagem da B à E tem 352 km.
- *Enganar a Andreia*: pôr uma casa sozinha de um lado e um grupo de casas próximas do outro.
- *A Andreia acerta*: por exemplo, com as casas (e o Polo) em círculo, todas à mesma distância umas das outras. Com 7 casas ao acaso, acerta na melhor rota em cerca de 16% das aldeias.

**Dificuldades comuns**

| Sintoma | Causa | Dica |
|---------|-------|------|
| A página bloqueia | Não riscam a casa da lista `toVisit` | Fechar o separador. "O que é que faz o ciclo parar?" |
| O trenó anda sempre à volta da mesma casa, ou a rota repete casas | O `splice` sem o `1` no fim, ou com o índice errado | "Mostra o `toVisit` com `console.log` em cada volta." |
| Vai sempre à casa mais próxima do Polo | Usam `NORTH_POLE` em vez do último sítio da rota | "De onde é que o trenó está a partir agora?" |
| Vai à casa mais distante | O sinal `<` está trocado | - |
| O trenó voa, mas não volta ao Polo | Falta o último `push` (TODO 3.3) | "Onde é que a viagem acaba?" |
| `Cannot set properties of null` | Falta a caixa do TODO 3.4 | "Que caixa é que o JavaScript está a tentar preencher?" |
| `await is only valid in async functions` | Falta o `async` na função | "Onde é que se pode usar `await`?" |

## Desafio 4: Matilde

**Solução:** `countRoutes` e `hardworkingRoute` em `js/route.js`, e `runHardworkingElf` em `js/elves.js`.

Vale a pena parar a sala para discutir isto. A força bruta acerta sempre, mas cada casa nova multiplica o trabalho.

| Casas | Rotas |
|-------|-------|
| 5 | 120 |
| 7 | 5040 |
| 8 | 40 320 |
| 9 | 362 880 |
| 10 | 3 628 800 |
| 15 | 1 307 674 368 000 |
| 20 | 2 432 902 008 176 640 000 |

Num portátil, o tempo com 9 casas anda à volta de um quarto de segundo. Num computador mais antigo pode demorar alguns segundos, e a página fica parada durante esse tempo. Com 5 casas é normal aparecer `0 ms`. É por isso que a aldeia está limitada a 9 casas (`MAX_HOUSES`).

**Respostas às perguntas**

- *De 8 para 9 casas*: 9 vezes mais rotas, e mais ou menos 9 vezes mais tempo.
- *20 casas*: mesmo com um milhão de rotas por segundo, eram mais de 77 mil anos.
- *Quem é melhor?* Com poucas casas, a Matilde, porque acerta sempre. Com muitas, só a Andreia acaba a tempo.

**Dificuldades comuns**

| Sintoma | Causa | Dica |
|---------|-------|------|
| `countRoutes` dá sempre `0` | O total começa em 0 | "Quanto é 0 a multiplicar por qualquer coisa?" |
| Os km são muito poucos | Faltam os dois Polos na rota | "De onde parte o trenó? E onde acaba?" |
| A rota não é a mais curta | Guardam a rota mas esquecem-se de atualizar os km da melhor | "Com que valor estás a comparar a próxima?" |
| `bestRoute` é sempre `null` | Os km começam em `0` em vez de `Infinity` | "Alguma rota tem menos de 0 km?" |
| O tempo é de vários segundos com 5 casas | O cronómetro só pára depois do `await flyRoute(route)` | "Estás a medir a Matilde a pensar ou o trenó a voar?" |

## Desafio 5: Sofia (opcional)

**Solução:** `reverseSection` e `improveRoute` em `js/route.js`, e `runCleverElf` em `js/elves.js`.

Esta ideia existe mesmo e chama-se **2-opt**. Inverter um troço troca duas ligações da rota por outras duas, e é exatamente isso que desfaz um cruzamento.

**Respostas às perguntas**

- *Acerta sempre?* Não. Com 7 casas ao acaso acerta em cerca de 80% das aldeias, muito mais do que os 16% da Andreia. Às vezes fica presa numa rota boa que nenhum retoque melhora.
- *Força bruta ou heurística?* Heurística: é rápida e boa, mas não garante a melhor.

**Dificuldades comuns**

| Sintoma | Causa | Dica |
|---------|-------|------|
| Falta uma casa na rota | `route.slice(start, end)` sem o `+ 1` | "O `slice` inclui a última posição?" |
| O Polo aparece no meio da rota | Os ciclos começam em 0 ou vão até ao fim da lista | "Que posições não podem sair do sítio?" |
| A página bloqueia | Usam `<=` em vez de `<` ao comparar os km, ou não voltam a pôr `improved` a `false` | "Se a rota nova for igual, vale a pena trocar?" |

## Bónus (implementados no ramo `mentor`)

| Bónus | Onde está |
|-------|-----------|
| Aldeia aleatória | `randomPosition()` e botão `random-village`, em `js/builder.js` |
| Apagar uma casa | `removeHouse()` em `js/village.js` e fim de `js/builder.js` |
| Cores das luzes | `palettes`, no fim de `js/santa.js` |
| Quadro das duendes | `showScore()` em `js/elves.js` |
| Previsão do tempo da Matilde | `showForecast()` em `js/elves.js` (precisa de uma aldeia com 8 ou 9 casas) |
| Design | Variáveis de cor no topo de `css/style.css` |

## Demonstrações finais (últimos 5 minutos)

- Pede a 2 ou 3 Ninjas que mostrem a sua versão (uma aldeia, um bónus, um design diferente).
- No fim, recorda que a força bruta acerta sempre mas não chega para problemas grandes, e que uma heurística é rápida mas não garante a melhor resposta.

## Reiniciar tudo

- **Aldeia:** botão "Apagar tudo" na página Aldeia, ou `saveHouses([])` na consola.
- **Viagem:** botão "Recomeçar a viagem", ou F5.
- **Tudo:** F12 → Application → Storage → "Clear site data".
