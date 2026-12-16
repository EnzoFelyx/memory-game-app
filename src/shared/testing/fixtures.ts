import { Challenge } from '@/shared/utils/challenger';

// Desafio mínimo com 2 pares, suficiente para cobrir acerto, erro e fim de jogo.
export const makeChallenge = (overrides: Partial<Challenge> = {}): Challenge => ({
  id: 'teste',
  title: 'Tema de teste',
  difficulty: 'Fácil',
  estimedTime: '45 sec',
  timeLimit: 3,
  cards: [{ name: 'React' }, { name: 'Vue' }],
  ...overrides,
});
