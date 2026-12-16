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

- Código formatado com o Prettier.
- Shared values do Reanimated passam a ser escritos com `set()` em vez da propriedade `value`, como pede a regra do React Compiler.

### Corrigido

- Arrays de dependência de hooks incompletos apontados pelo ESLint.
