import { colors, gradients } from '@/styles/colors';
import { ImageSourcePropType } from 'react-native';
import { Difficulty } from '../interfaces/difficulty';

export interface CardItem {
  name: string;
  image?: ImageSourcePropType;
}

export interface ChallengeTheme {
  id: string;
  title: string;
  cards: CardItem[];
  gradient?: [string, string];
  arrowColor?: string;
}

export type GameStatus = 'idle' | 'countdown' | 'playing' | 'paused' | 'finished' | 'timeout';

export interface Challenge {
  id: string;
  title: string;
  difficulty: Difficulty;
  estimedTime: string;
  timeLimit: number;
  cards: CardItem[];
  gradient?: [string, string];
}

export interface GameState {
  status: GameStatus;
  challenge: Challenge | null;
  selectedCards: StoreCard[];
  timeRemaing: number;
  timeElapsed: number;
  startedAt: Date | null;
  cards: StoreCard[];
  missMatchedIds: string[];
}

export interface GameResult {
  completed: boolean;
  timeElapsed: number;
  challenge: Challenge;
}

export const challengeTheme: ChallengeTheme[] = [
  {
    id: 'sophi',
    title: 'Mini game da sophii ❤️',
    cards: [
      { name: 'V', image: require('@/assets/images/v.png') },
      { name: 'Rap Monster', image: require('@/assets/images/rapmonster.png') },
      { name: 'J-Hope', image: require('@/assets/images/jhope.png') },
      { name: 'Suga', image: require('@/assets/images/suga.png') },
      { name: 'Jimin', image: require('@/assets/images/jimin.png') },
      { name: 'Jung Kook', image: require('@/assets/images/jungkook.png') },
    ],
    gradient: gradients.lilacDark as [string, string],
    arrowColor: colors.accent.pink,
  },
  {
    id: 'linguagens',
    title: 'Linguagens de Programação',
    cards: [
      {
        name: 'JavaScript',
        image: require('@/assets/images/JavaScript-logo.png'),
      },
      { name: 'TypeScript', image: require('@/assets/images/ts.png') },
      { name: 'Python', image: require('@/assets/images/python--v2.png') },
      { name: 'Java', image: require('@/assets/images/java.png') },
      { name: 'C#', image: require('@/assets/images/csharp.png') },
      {
        name: 'Ruby',
        image: require('@/assets/images/ruby-programming-language.jpg'),
      },
    ],
    gradient: gradients.purpleDark as [string, string],
    arrowColor: colors.accent.lightPurple,
  },
  {
    id: 'frameworks',
    title: 'Frameworks e Bibliotecas',
    cards: [
      { name: 'React', image: require('@/assets/images/react.png') },
      { name: 'Vue', image: require('@/assets/images/vue_icon_130791.png') },
      { name: 'Angular', image: require('@/assets/images/angularjs.jpg') },
      { name: 'Next.js', image: require('@/assets/images/nextjs.jpg') },
      {
        name: 'React Native',
        image: require('@/assets/images/react-native.png'),
      },
      {
        name: 'Svelte',
        image: require('@/assets/images/svelte-logo-by-gengns.png'),
      },
    ],
    gradient: gradients.blueDark as [string, string],
    arrowColor: colors.accent.blue,
  },
  {
    id: 'tools',
    title: 'Ferramentas de Desenvolvimento',
    cards: [
      { name: 'Git', image: require('@/assets/images/git.jpg') },
      { name: 'Docker', image: require('@/assets/images/docker-icon.png') },
      {
        name: 'Kubernetes',
        image: require('@/assets/images/kubernet.svg.png'),
      },
      { name: 'Jenkins', image: require('@/assets/images/jeikins.svg.png') },
      { name: 'VSCode', image: require('@/assets/images/vscode.png') },
      { name: 'GitHub', image: require('@/assets/images/github.png') },
    ],
    gradient: gradients.cyanDark as [string, string],
    arrowColor: colors.accent.cyan,
  },
];

export interface StoreCard extends CardItem {
  id: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface DiffConfig {
  diff: Difficulty;
  timeLimit: number;
  estimedTime: string;
}

export const diffConfigs: Record<Difficulty, DiffConfig> = {
  Fácil: {
    diff: 'Fácil',
    timeLimit: 60,
    estimedTime: '45 sec',
  },
  Médio: {
    diff: 'Médio',
    timeLimit: 30,
    estimedTime: '20 sec',
  },
  Difícil: {
    diff: 'Difícil',
    timeLimit: 15,
    estimedTime: '10 sec',
  },
};
