# 🎄 Aldeia de Natal

**CoderDojo Braga - Desenvolvimento Web: o caminho mais curto**

> **Ramo `mentor`**: estás a ver a **solução completa** (desafios e bónus). O guia da sessão está em **[docs/mentores.md](docs/mentores.md)**. O projeto para os Ninjas está no ramo `main`. O resto deste README é o texto que os Ninjas recebem.

Olá, Ninja! É véspera de Natal e o Pai Natal tem um problema: tem de sair do **Polo Norte**, deixar presentes em todas as casas e voltar, mas o trenó só tem magia para **900 km**. Hoje vais construir a **Aldeia de Natal**, um site onde desenhas a aldeia, escolhes a rota do trenó e ensinas três duendes a encontrar o caminho mais curto.

> Este problema é muito conhecido e chama-se **Problema do Caixeiro-Viajante** (em inglês, *Traveling Salesman Problem*).

## O que vais aprender

- Como funcionam as coordenadas `(x, y)` numa página web.
- A guardar uma rota numa lista e a medir o seu comprimento.
- O que é a **força bruta** e porque é que às vezes não chega.
- O que é uma **heurística**, uma ideia rápida que dá uma resposta boa, mas nem sempre a melhor.
- O que é o **fatorial** e porque é que cresce tão depressa.
- A usar listas, ciclos, eventos e `async`/`await` em JavaScript.

## Preparar o projeto

1. Abre a pasta `aldeia-de-natal` no **VS Code** (`Ficheiro → Abrir Pasta`).
2. Instala a extensão **Live Server** (se ainda não a tiveres).
3. Clica com o botão direito em `index.html` e escolhe **Open with Live Server**.
4. O site abre no navegador. Carrega em **F12** para abrir as ferramentas de programador, vais precisar da **Consola**!

<details>
<summary>Não tens o Live Server?</summary>

Abre um terminal na pasta do projeto e escreve um destes comandos:

```text
python -m http.server 8000
npx serve
```

Depois abre `http://localhost:8000` (ou o endereço que aparecer) no navegador.
</details>

O site já abre e já neva, mas a aldeia está vazia e o trenó não sai do sítio. Essa parte é contigo! Procura os comentários `TODO` nos ficheiros: estão numerados pela ordem dos desafios.

## O que é uma rota?

Uma rota é uma **lista de sítios, pela ordem da visita**. Começa e acaba no Polo Norte:

```text
Polo → A → B → C → Polo
```

As regras do Pai Natal são simples:

- Visita **todas** as casas, cada uma **só uma vez**.
- Volta ao Polo Norte no fim.
- Faz o caminho **mais curto** possível.

As casas são sempre as mesmas, mas se mudares a **ordem**, mudam os quilómetros.

## Os desafios

Aqui tens o resumo de cada desafio. As instruções passo a passo e as dicas estão em **[docs/desafios.md](docs/desafios.md)**.

### Desafio 1: Construir a aldeia

Vais fazer com que cada clique na neve construa uma casa.

- **Ficheiros:** `js/village.js` e `js/builder.js`
- **Como sei que funciona?**
  - Cada clique na neve cria uma casa: primeiro a A, depois a B, a C...
  - O número de casas aparece por baixo do mapa.
  - Se atualizares a página (F5), a aldeia continua lá.
- **Para pensar:**
  - Onde fica o ponto (0, 0) do mapa? E para que lado cresce o `y`?
  - Onde é que a aldeia fica guardada?

### Desafio 2: Tu és o Pai Natal!

Vais medir rotas e escolher o caminho à mão, clicando nas casas.

- **Ficheiros:** `js/route.js`, `santa.html` e `js/santa.js`
- **Como sei que funciona?** Na **Aldeia das renas**, a rota Polo → A → B → C → D → E → Polo tem **1544 km**.
- **Para pensar:**
  - Consegues salvar o Natal com menos de 900 km na Aldeia das renas? E na Aldeia armadilha?
  - Se fizeres a mesma rota ao contrário, os quilómetros mudam?

### Desafio 3: Andreia, a preguiçosa

A Andreia não gosta de pensar muito e vai sempre à casa mais próxima que ainda não visitou.

- **Ficheiros:** `js/route.js`, `elves.html` e `js/elves.js`
- **Como sei que funciona?**

  | Aldeia | Rota da Andreia | Quilómetros |
  |--------|-----------------|-------------|
  | Aldeia das renas | Polo → B → D → C → A → E → Polo | 925 km |
  | Aldeia armadilha | Polo → A → C → D → B → E → Polo | 1156 km |

- **Para pensar:**
  - A magia do trenó chega?
  - Olha para a última viagem de cada rota. O que correu mal?

### Intervalo

### Desafio 4: Matilde, a trabalhadora

A Matilde experimenta **todas** as rotas possíveis e escolhe a mais curta.

- **Ficheiros:** `js/route.js` e `js/elves.js`
- **Como sei que funciona?** Nas duas aldeias prontas, a Matilde testa **120** rotas e encontra uma com **872 km**.
- **Para pensar:**
  - Constrói uma aldeia com 8 casas e depois acrescenta mais uma. Quantas vezes mais rotas há para testar?
  - Com 20 casas, quantas rotas havia? A Matilde acabava antes do Natal?

### Desafio 5: Sofia, a esperta (opcional)

Para quem acabou os desafios anteriores! A Sofia pega na rota da Andreia e vai-lhe dando uns retoques, até já não conseguir melhorá-la. É quase tão rápida como a Andreia e acerta muito mais vezes.

### Desafios bónus

Ainda tens tempo? Escolhe o que te apetecer:

- Um botão que cria uma aldeia aleatória.
- Apagar uma casa com um clique.
- Um botão para mudar as cores das luzes.
- Um quadro que compara os resultados das três duendes.
- Uma previsão de quanto tempo a Matilde demorava com 15 e 20 casas.
- Um design ao teu gosto (`css/style.css` é todo teu).

## O que há em cada ficheiro

```text
aldeia-de-natal/
├── index.html        → Construir a aldeia (Desafio 1)
├── santa.html        → Escolher a rota à mão (Desafio 2)
├── elves.html        → As duendes ao trabalho (Desafios 3, 4 e 5)
├── css/style.css     → O aspeto do site
├── js/village.js     → As casas da aldeia (localStorage)
├── js/map.js         → O desenho do mapa (já está feito)
├── js/route.js       → As contas das rotas e as ideias das duendes
├── js/builder.js     → Liga a página da aldeia
├── js/santa.js       → Liga a página do Pai Natal
├── js/elves.js       → Liga a página das duendes
└── docs/desafios.md  → Instruções passo a passo
```

Bom trabalho, Ninja! Se ficares preso, lê a dica, experimenta na consola e, se for preciso, chama um mentor.
