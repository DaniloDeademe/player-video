# [cite_start]Player de Vídeo com Playlist (TypeScript + POO)

[cite_start]Este projeto é uma implementação de um sistema de player de vídeo com playlists, desenvolvido em TypeScript para consolidar os quatro pilares da Programação Orientada a Objetos[cite: 2].

## Como Executar

1.  **Clone o repositório:**
    ```bash
    # git clone <link-do-seu-repositorio-github>
    # cd <nome-da-pasta>
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Execute a simulação:**
    O arquivo `main.ts` contém um script que simula a criação de vídeos, playlists e o uso do player para demonstrar todas as funcionalidades[cite: 6].
    ```bash
    npx ts-node src/main.ts
    ```

## [cite_start]Aplicação dos Pilares de POO [cite: 7]

### [cite_start]1. Abstração 

A abstração foi utilizada para modelar as entidades principais do sistema, focando em suas características essenciais e ocultando complexidades.
* [cite_start]**Interfaces `Playable` e `Describable`**: Definem "contratos" que especificam o que um objeto "reproduzível" ou "descritível" deve ser capaz de fazer (`play()`, `info()`), sem detalhar a implementação[cite: 20, 21].
* [cite_start]**Classe `Video`**: Representa a ideia abstrata de um vídeo, com atributos e comportamentos fundamentais como `título`, `duração`, e o método `play()`[cite: 17].

### [cite_start]2. Encapsulamento 

O encapsulamento foi aplicado para proteger o estado interno dos objetos, evitando acessos diretos e garantindo a integridade dos dados.
* **Atributos `private` e `protected`**:
    * [cite_start]Em `Video`, o `currentTime` é `private`, sendo controlado apenas pelos métodos internos da classe (`play`, `stop`)[cite: 19].
    * [cite_start]Em `Player`, o estado (`state`), o histórico (`history`) e as configurações de modo (`loop`, `shuffle`) são todos `private`[cite: 28, 44].
    * [cite_start]Em `Playlist`, a lista de vídeos (`videos`) e o índice atual (`currentIndex`) são `private`, sendo manipulados apenas por métodos públicos como `add()`, `next()`, etc..
* [cite_start]**Getters/Setters**: Métodos como `getHistory()` no `Player` fornecem acesso controlado aos dados, retornando uma cópia para que o array original não seja modificado externamente[cite: 45].

### 3. Herança

A herança foi usada para criar especializações da classe `Video`, permitindo o reuso de código e a criação de uma hierarquia de tipos.
* [cite_start]**`AdVideo extends Video`**: A classe `AdVideo` herda todos os atributos e métodos de `Video` e adiciona os seus próprios (`advertiser`, `skippableAfterSeconds`).
* [cite_start]**`LiveStream extends Video`**: Similarmente, `LiveStream` é um tipo de `Video` com características únicas, como `isLive` e `concurrentViewers`.

### [cite_start]4. Polimorfismo 

O polimorfismo permite que objetos de diferentes classes respondam à mesma mensagem (chamada de método) de maneiras distintas.
* **Métodos `play()` e `info()`**:
    * Quando `play()` é chamado em um objeto `Video`, ele imprime "Reproduzindo...".
    * [cite_start]Em um `AdVideo`, ele imprime uma mensagem de anúncio[cite: 35].
    * [cite_start]Em um `LiveStream`, ele exibe uma mensagem sobre entrar na transmissão ao vivo.
* **Uso na `Playlist`**: A `Playlist` armazena um array de `Video` (`Video[]`), que pode conter instâncias de `Video`, `AdVideo` e `LiveStream`. [cite_start]Quando o `Player` chama o método `play()` do item atual, o TypeScript/JavaScript determina em tempo de execução qual implementação do método `play()` deve ser executada, dependendo do tipo real do objeto[cite: 37].