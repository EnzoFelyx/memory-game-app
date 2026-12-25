# Memory Game

Jogo da memória para celular em React Native, com cartas em 3D e uma camada própria de animação sobre o Reanimated.

**Português** · [English](README.en.md)

**[Jogar no navegador](https://enzofelyx-dev.vercel.app/demos/memory-game)** · [Vídeo](https://youtu.be/NkITKgMAV6U) · [Estudo de caso](https://enzofelyx-dev.vercel.app/apps/memory-game)

[![CI](https://github.com/EnzoFelyx/memory-game-app/actions/workflows/ci.yml/badge.svg)](https://github.com/EnzoFelyx/memory-game-app/actions/workflows/ci.yml)
![React Native](https://img.shields.io/badge/React_Native-20232A?logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Reanimated](https://img.shields.io/badge/Reanimated-001A72)

<p align="center">
  <img src="docs/screenshots/jogada.gif" width="440" alt="Cartas girando em 3D, um par encontrado e um par errado que treme antes de fechar">
</p>

> **Situação:** pronto. É um projeto de portfólio, feito a partir de um desafio da Rocketseat. Roda inteiro no aparelho, sem backend e sem conta.

## O que faz

- **Três temas e três dificuldades:** linguagens, frameworks ou ferramentas de dev, com 60, 30 ou 15 segundos para as mesmas 12 cartas.
- **Prévia antes de jogar:** contagem regressiva e dois segundos com todas as cartas abertas.
- **Cartas em 3D:** a carta só gira quando a jogada é válida, e o par errado treme antes de fechar.
- **Tempo à vista:** o relógio muda de cor aos 30 s e pulsa nos últimos 10 s. Quando acaba, as cartas caem.
- **Histórico com pódio:** vitórias salvas no aparelho, tempo médio e exclusão com um deslize.
- **Saída protegida:** sair no meio da partida pausa o jogo e pede confirmação, no Android e no iOS.

|                                       Desafios                                        |                                            Prévia                                             |                                                 Partida                                                  |                                         Vitória                                         |                                           Histórico                                            |
| :-----------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------: | :------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------: |
| <img src="docs/screenshots/home.png" width="150" alt="Escolha de tema e dificuldade"> | <img src="docs/screenshots/preview.png" width="150" alt="Prévia com todas as cartas abertas"> | <img src="docs/screenshots/partida.png" width="150" alt="Partida em andamento, com duas cartas abertas"> | <img src="docs/screenshots/vitoria.png" width="150" alt="Aviso de vitória com confete"> | <img src="docs/screenshots/historico.png" width="150" alt="Histórico com pódio e tempo médio"> |

## Decisões técnicas

A regra de um jogo da memória é simples. O que dá vida a ele é o tempo entre as coisas: quanto a carta errada fica visível, quanto treme, quando fecha. Por isso, o movimento aqui é uma camada com valores próprios, e não detalhe de cada tela.

### A regra do jogo usa a duração da animação

A duração do tremor é calculada a partir dos mesmos valores que o geram, e a store agenda o fechamento da carta com ela. Mudar o número de ciclos do tremor ajusta o jogo sozinho.

**O que pesou:** o comum seria avisar o JavaScript no fim de cada animação ou chutar um `setTimeout`. Com a duração calculada, o `runOnJS` aparece só duas vezes no projeto.

### Animações como uma biblioteca interna

A pasta [src/animations/](src/animations/) separa configuração, durações, orquestração e onze hooks. Nenhum hook renderiza tela: todos devolvem um estilo animado.

**O que pesou:** um hook por animação é fácil de reutilizar, mas os cinco estilos da carta se revezam em vez de somar, porque no React Native o último `transform` vence.

### Regra pura e store enxuta

O `GameService` recebe o estado e devolve o novo estado, mais o que aconteceu: virou, acertou, errou ou jogada inválida. A store só cuida do relógio e dos agendamentos.

**O que pesou:** a store repete a mesma casca para cada ação. Em troca, a regra é testada sem renderizar nada.

### Sair da partida em duas plataformas

No iOS, a tela saía e era puxada de volta. O gesto nativo fica desligado durante a partida, e uma faixa de 24 px na borda abre o mesmo aviso que o botão de voltar do Android.

**O que pesou:** desligar um gesto do sistema sem pôr nada no lugar faria o app parecer travado.

O código de cada decisão, o confete, a exclusão em duas fases e o ranking por dificuldade estão em [docs/arquitetura.md](docs/arquitetura.md).

## Qualidade

- **Testes** das regras do jogo, do sorteio das cartas, do ranking e da sequência de abertura, com Jest.
- **CI em todo PR:** lint, formatação, tipos e testes.
- **Tipos que cobram:** cada View é tipada pelo retorno do seu ViewModel, e um nível novo de dificuldade quebra a compilação onde faltar tempo, cor ou peso no ranking.

## Como rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/en/) 22 (versão em `.nvmrc`) e [Yarn](https://yarnpkg.com/)
- [Android Studio](https://developer.android.com/studio) ou [Xcode](https://developer.apple.com/xcode/) (iOS apenas em macOS)

O projeto usa build nativo, não Expo Go. Não há `.env`.

### Instalação

```bash
git clone https://github.com/EnzoFelyx/memory-game-app.git
cd memory-game-app
yarn
```

### Execução

```bash
yarn ios         # gera o projeto nativo e roda no iOS
yarn android     # o mesmo, no Android
yarn start       # servidor de desenvolvimento (com o app já instalado)
yarn test        # testes
yarn lint        # lint
yarn typecheck   # checagem de tipos
yarn build:demo  # versão web usada no portfólio
```

## Stack e estrutura

| Tecnologia                      | Papel no projeto                                    |
| ------------------------------- | --------------------------------------------------- |
| React Native, Expo e TypeScript | Base do app                                         |
| Expo Router                     | Rotas por arquivos, públicas e privadas             |
| Reanimated e Worklets           | Toda a animação, na UI thread                       |
| Gesture Handler                 | Deslize para apagar no histórico                    |
| Zustand e AsyncStorage          | Estado do jogo; sessão e ranking salvos no aparelho |
| Jest                            | Testes das regras                                   |

O app segue **MVVM**: a View só renderiza o que o ViewModel entrega.

```
src/
├── app/          # Rotas do Expo Router: grupos (public) e (private)
├── screens/      # Telas em MVVM: Auth, Home, Game, History
├── animations/   # config, utils, store e hooks de movimento
├── components/   # Componentes globais: Text, ConfettiEffect
├── shared/       # Stores, regras puras (services), utils e tipos
├── styles/       # Paleta e gradientes
└── assets/       # Logos e imagens das cartas
```

## Limites conhecidos

- Só as vitórias entram no histórico, então o tempo médio fica otimista demais.
- Os cinco movimentos da carta não se somam; juntá-los num só estilo animado resolve isso.
- As telas e os ViewModels ainda não têm teste.
- Não há APK para baixar: para testar sem instalar nada, use a versão do navegador.

## Próximos passos

São objetivos de longo prazo: este é um projeto de demonstração, e é para cá que eu o levaria.

- **Qualquer assunto vira jogo:** a pessoa escreve um tema ou fotografa a matéria da prova, e a IA cria os pares de cartas.
- **Duelo ao vivo:** dois jogadores no mesmo tabuleiro, em tempo real, com ranking e temporadas.
- **Tabuleiro que conhece você:** o jogo aprende quais pares você esquece e traz cada um de volta na hora certa.

## Créditos

Feito a partir de um desafio da [Rocketseat](https://www.rocketseat.com.br/). Parte dos ícones das cartas vem do [Icons8](https://icons8.com/). Os demais logos são marcas de seus donos e aparecem só para ilustrar, num projeto educacional e sem fins comerciais. A fonte é a [Baloo 2](https://fonts.google.com/specimen/Baloo+2), sob a SIL Open Font License.

## Licença

[MIT](LICENSE) © Enzo Felix

## Autor

**Enzo Felix**, engenheiro de software com foco em IA

[Portfólio](https://enzofelyx-dev.vercel.app) · [GitHub](https://github.com/EnzoFelyx) · [LinkedIn](https://www.linkedin.com/in/enzofelyx/) · [enzofelyx@gmail.com](mailto:enzofelyx@gmail.com)
