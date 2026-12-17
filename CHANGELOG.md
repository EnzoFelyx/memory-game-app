# Changelog

Todas as mudanças relevantes do projeto ficam registradas aqui.
O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/).

## [Não lançado]

### Adicionado

- ESLint (config do Expo) e Prettier, com os scripts `lint`, `format`, `format:check`, `typecheck`, `test` e `test:coverage`.
- Testes com Jest para as regras do jogo (`GameService`), a geração de cartas (`CardsService`) e o helper de sequência.
- CI no GitHub Actions rodando lint, formatação, typecheck e testes a cada PR e push na `main`.
- Licença MIT.

### Alterado

- Expo SDK 58 (React Native 0.88.2), com o app gerado no ciclo de vida UIScene, e Jest 30 (586ab41).
- Dependências do Expo alinhadas às versões de patch esperadas pelo SDK 58 (`expo`, `expo-blur`, `expo-router`, `react-native-worklets` e `jest-expo`) (71194f2).
- Código formatado com o Prettier.
- Shared values do Reanimated passam a ser escritos com `set()` em vez da propriedade `value`, como pede a regra do React Compiler.

### Corrigido

- O app fechava ao abrir no iOS 27 quando compilado com o Xcode 27. O iOS mínimo continua 16.4 (586ab41).
- Arrays de dependência de hooks incompletos apontados pelo ESLint.
