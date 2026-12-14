# Ng Pokedex

![Game Boy Pokédex reference layout](src/assets/layout-ref.webp)

_Visual reference: the original Game Boy Pokédex layout used as inspiration for this interface._

## English

### Project goal

**Ng Pokedex** is a portfolio project created to demonstrate practical proficiency with Angular,
NgRx, TypeScript, RxJS, and modern front-end development patterns.

The application uses the [PokeAPI](https://pokeapi.co/) to display Kanto Pokémon, search by name,
and show details for the selected Pokémon. Beyond the visual result, the project is structured to
show architectural decisions, separation of concerns, strong typing, predictable state management,
and focused testing.

The interface is inspired by the original Game Boy Pokédex layout. The reference image used by the
project is [`layout-ref.webp`](src/assets/layout-ref.webp).

### Tools and patterns demonstrated

#### Angular 20

- Standalone component architecture.
- Modern `ApplicationConfig` setup with functional providers.
- Zoneless change detection through `provideZonelessChangeDetection`.
- Components organized by responsibility:
  - `main-screen` coordinates the main page.
  - `list` renders the list and search field.
  - `info` renders the selected Pokémon details.
  - Shared components such as `red-label` and `type-chip`.
- Modern `input()` and `output()` APIs.
- Signals for reactive consumption of NgRx state.

#### NgRx Store

NgRx centralizes application state in a feature state named `pokedex`.

- **Actions:** describe application intentions such as loading the list, loading details, filtering
  the list, and clearing the selection.
- **Reducer:** applies immutable changes and manages the list, search term, selected Pokémon,
  loading states, and errors.
- **Selectors:** expose derived state. `selectFilteredPokemonList` filters the stored list without
  issuing a new HTTP request for every search term.
- **Feature state:** `createFeature` registers the reducer and selectors consistently.
- **Store provider:** `provideStore`, `provideState`, and `provideEffects` register the state in the
  application bootstrap.

#### NgRx Effects

Effects isolate HTTP side effects:

- `loadPokemonList$` loads the initial 151 Pokémon.
- `loadPokemonDetails$` loads details for the selected Pokémon.
- Success and failure responses become dedicated actions.
- Errors are captured and stored in state instead of being handled directly by the component.
- `switchMap` ensures a newer request replaces the previous one.

#### RxJS and HTTP integration

- `HttpClient` performs requests to PokeAPI.
- `map`, `catchError`, `switchMap`, and `of` transform responses and handle failures.
- The service maps external API data into typed internal models.
- Components do not know API details or manage manual subscriptions.

#### TypeScript and typing

- Strict TypeScript enabled.
- Interfaces for API responses, Pokémon lists, and details.
- Strongly typed action payloads.
- Explicit contracts for state, selectors, and HTTP responses.
- External API data is mapped into application models.

#### Local filtering

PokeAPI does not provide partial-name search through the `pokemon/{name}` endpoint. Therefore, the
project:

1. Loads the initial list once.
2. Stores that list in NgRx.
3. Stores the search term in state.
4. Uses a memoized selector to filter names locally.

This approach demonstrates an architectural decision based on the API's actual behavior and avoids
unnecessary requests.

#### Testing

- Jasmine and Karma provide unit testing.
- Reducer tests focus on state transitions.
- The filter test validates normalized terms and selector output.
- Isolated tests verify state rules without HTTP or DOM dependencies.

#### Style and quality

- Prettier keeps formatting consistent.
- SCSS provides component-scoped styles.
- VS Code configuration uses Prettier as the default formatter with `formatOnSave`.
- Angular CLI manages builds, development, and tests.

### Architecture

```text
src/app/
├── core/                 # Structural application components
├── features/
│   └── main-screen/
│       ├── info/         # Pokémon details
│       ├── list/         # Pokémon list and search
│       └── state/        # Actions, reducer, effects, and tests
└── shared/
    ├── components/       # Reusable components
    ├── models/           # TypeScript contracts
    ├── services/         # PokeAPI integration
    └── utils/            # Helper functions
```

### How to run

```bash
npm install
npm start
```

The application is available at `http://localhost:4200/`.

### Build and tests

```bash
npm run build
npm test
```

To run only the reducer tests:

```bash
npx ng test --no-watch --no-progress --browsers=ChromeHeadless \
  --include="src/app/features/main-screen/state/pokedex.reducer.spec.ts"
```

### Technologies

- Angular 20
- NgRx Store and Effects 20
- TypeScript 5.9
- RxJS 7.8
- SCSS
- Jasmine and Karma
- Prettier
- PokeAPI

---

## Português

### Objetivo do projeto

O **Ng Pokedex** é um projeto de portfólio criado para demonstrar domínio prático de Angular,
NgRx, TypeScript, RxJS e padrões modernos de desenvolvimento front-end.

A aplicação consulta a [PokeAPI](https://pokeapi.co/) para exibir os Pokémon da região de Kanto,
permitir a busca por nome e mostrar os detalhes do Pokémon selecionado. Além do resultado visual,
o projeto foi estruturado para evidenciar decisões arquiteturais, separação de responsabilidades,
tipagem forte, gerenciamento de estado previsível e testes focados.

A interface foi inspirada no layout original do Pokédex de Game Boy. A imagem de referência usada
pelo projeto é [`layout-ref.webp`](src/assets/layout-ref.webp).

### Ferramentas e padrões aplicados

#### Angular 20

- Aplicação baseada em componentes standalone.
- Configuração moderna com `ApplicationConfig` e providers funcionais.
- Change detection zoneless com `provideZonelessChangeDetection`.
- Componentes organizados por responsabilidade:
  - `main-screen` coordena a tela principal.
  - `list` apresenta a lista e o campo de busca.
  - `info` apresenta os detalhes do Pokémon selecionado.
  - Componentes compartilhados, como `red-label` e `type-chip`.
- Inputs e outputs modernos com `input()` e `output()`.
- Signals para consumir estado do NgRx de forma reativa.

#### NgRx Store

O NgRx centraliza o estado da aplicação em um feature state chamado `pokedex`.

- **Actions:** descrevem todas as intenções da aplicação, como carregar a lista, carregar detalhes,
  filtrar a lista e limpar a seleção.
- **Reducer:** aplica mudanças de forma imutável e mantém a lista, o termo de busca, o Pokémon
  selecionado, estados de carregamento e erros.
- **Selectors:** expõem dados derivados do estado. O selector `selectFilteredPokemonList` aplica o
  filtro de nome sobre a lista já armazenada, evitando uma nova chamada HTTP para cada termo.
- **Feature state:** utiliza `createFeature` para registrar reducer e selectors com uma estrutura
  consistente.
- **Store provider:** o estado é registrado no bootstrap da aplicação com `provideStore`,
  `provideState` e `provideEffects`.

#### NgRx Effects

Os effects isolam os efeitos colaterais de HTTP:

- `loadPokemonList$` busca os 151 Pokémon iniciais.
- `loadPokemonDetails$` busca os detalhes do Pokémon selecionado.
- Sucesso e falha são transformados em actions específicas.
- Erros são capturados e enviados ao state, em vez de serem tratados diretamente no componente.
- `switchMap` garante que uma nova requisição substitua a anterior.

#### RxJS e integração com HTTP

- `HttpClient` realiza as requisições à PokeAPI.
- Operadores `map`, `catchError`, `switchMap` e `of` transformam respostas e tratam falhas.
- O serviço mapeia os dados externos para modelos internos tipados.
- O componente não conhece detalhes da API nem executa subscriptions manualmente.

#### TypeScript e tipagem

- Strict TypeScript habilitado.
- Interfaces para respostas da API, lista de Pokémon e detalhes.
- Props de actions fortemente tipadas.
- Estado, selectors e respostas HTTP com contratos explícitos.
- Mapeamento de dados externos para modelos usados pela aplicação.

#### Filtro local

A PokeAPI não oferece busca parcial por nome no endpoint `pokemon/{name}`. Por esse motivo, o
projeto:

1. Carrega a lista inicial uma única vez.
2. Armazena essa lista no NgRx.
3. Guarda o termo digitado no state.
4. Usa um selector memoizado para filtrar os nomes localmente.

Essa abordagem demonstra uma decisão arquitetural baseada no comportamento real da API e evita
requisições desnecessárias.

#### Testes

- Jasmine e Karma são usados para testes unitários.
- O reducer possui testes focados em mudanças de estado.
- O teste de filtro valida o termo normalizado e o resultado derivado pelo selector.
- Testes isolados permitem verificar regras de estado sem depender de HTTP ou do DOM.

#### Estilo e qualidade

- Prettier mantém formatação consistente.
- SCSS é utilizado para estilos encapsulados por componente.
- Configuração do VS Code define o Prettier como formatter padrão e habilita `formatOnSave`.
- Angular CLI controla build, desenvolvimento e testes.

### Arquitetura

```text
src/app/
├── core/                 # Componentes estruturais da aplicação
├── features/
│   └── main-screen/
│       ├── info/         # Detalhes do Pokémon
│       ├── list/         # Lista e busca
│       └── state/        # Actions, reducer, effects e testes
└── shared/
    ├── components/       # Componentes reutilizáveis
    ├── models/           # Contratos TypeScript
    ├── services/         # Integração com a PokeAPI
    └── utils/            # Funções auxiliares
```

### Como executar

```bash
npm install
npm start
```

A aplicação estará disponível em `http://localhost:4200/`.

### Build e testes

```bash
npm run build
npm test
```

Para executar apenas os testes do reducer:

```bash
npx ng test --no-watch --no-progress --browsers=ChromeHeadless \
  --include="src/app/features/main-screen/state/pokedex.reducer.spec.ts"
```

### Tecnologias

- Angular 20
- NgRx Store e Effects 20
- TypeScript 5.9
- RxJS 7.8
- SCSS
- Jasmine e Karma
- Prettier
- PokeAPI
