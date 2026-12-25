# Changelog

Todas as mudanças relevantes do projeto ficam registradas aqui.
O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [Não lançado]

### Adicionado

- ESLint (config do Expo) e Prettier, com os scripts `lint`, `format`, `format:check`, `typecheck`, `test` e `test:coverage`.
- Testes com Jest para as regras do jogo (`GameService`), a geração de cartas (`CardsService`) e o helper de sequência.
- CI no GitHub Actions rodando lint, formatação, typecheck e testes a cada PR e push na `main`.
- Licença MIT.
- Script `build:demo`, que gera a versão web do jogo para rodar dentro do portfólio, com o caminho base e a página única definidos em `app.config.js` (148104d).
- No navegador, o Enter no campo de nome entra no jogo (09b9935).
- Tema de desafio com os integrantes do BTS, com a cor `accent.pink` e o gradiente `lilacDark` (c2eaef6).

### Alterado

- README mais curto, em PT e EN, com o link para jogar no navegador e a partida animada no topo. Os detalhes técnicos foram para `docs/arquitetura.md` e `docs/architecture.md` (4d925eb).
- Ícones importados só da família usada (`MaterialCommunityIcons`), o que tira da versão web as fontes das outras famílias (e9adfbe).
- Expo SDK 58 (React Native 0.88.2), com o app gerado no ciclo de vida UIScene, e Jest 30 (586ab41).
- Dependências do Expo alinhadas às versões de patch esperadas pelo SDK 58 (`expo`, `expo-blur`, `expo-router`, `react-native-worklets` e `jest-expo`) (71194f2).
- Código formatado com o Prettier.
- Shared values do Reanimated passam a ser escritos com `set()` em vez da propriedade `value`, como pede a regra do React Compiler.

### Removido

- Tema de desafio dos integrantes do BTS, com as imagens, a cor `accent.pink` e o gradiente `lilacDark`. O subtítulo da partida volta a ser "Encontre todos os pares dentro do tempo!", e as partidas desse tema salvas no aparelho saem do ranking (6a1e8d0).

### Corrigido

- No navegador, o histórico rola por baixo da barra de status, que fica transparente (3856bb2).
- O destaque da dificuldade escolhida não passa mais da borda quando "Difícil" está selecionado (88c8b2a).
- No navegador, a tela de vitória não mostra mais uma faixa escura embaixo do botão "Jogar novamente" (c0c40de).
- O logo no verso das cartas aparece inteiro em telas estreitas, como a do iPhone SE (8665474).
- No navegador, clicar no campo de nome do login deixa digitar. Antes, o clique também fechava o teclado e tirava o foco do campo na hora (09b9935).
- No navegador, os botões com brilho (Entrar e Jogar novamente) não mostram mais cantos pretos (09b9935).
- No login, o campo de nome e o botão Entrar são elementos separados para o leitor de tela, cada um com o seu rótulo. Antes, a tela inteira era lida como um bloco só e não dava para usar nenhum dos dois com o VoiceOver (7480219).
- A hora e os ícones da barra de status ficam claros em todas as telas. Antes, com o sistema no modo claro, apareciam em preto sobre o fundo escuro. O app passa a se declarar sempre escuro (`userInterfaceStyle`), o que exige um build novo (db8e5f8).
- Logos que não são quadrados, como os do React Native e do Jenkins, aparecem inteiros nas cartas (6454e10).
- Sair da partida durante a entrada ou o preview das cartas agora cancela o início dela. Antes, a partida seguinte começava com o relógio já andando ou abria com o aviso de tempo esgotado (5096d51).
- O tempo mostrado na escolha de dificuldade agora é o da partida: 60, 30 e 15 segundos. Antes aparecia 45, 20 e 10, num texto separado do limite real (cbb7aab).
- O app fechava ao abrir no iOS 27 quando compilado com o Xcode 27. O iOS mínimo continua 16.4 (586ab41).
- Arrays de dependência de hooks incompletos apontados pelo ESLint.
- Texto e imagem da carta ficavam borrados com ela parada: a face em repouso deixa de ter transform 3D (c2eaef6).
