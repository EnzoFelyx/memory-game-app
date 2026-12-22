import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRankingStore } from '../ranking.store';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

const STORAGE_KEY = '@memory-game:scores';

const buildScore = (id: string, category: string) => ({
  id,
  category,
  difficulty: 'Fácil',
  date: '2026-12-20T12:00:00.000Z',
  time: 21,
});

const saveScores = (scores: ReturnType<typeof buildScore>[], version: number) =>
  AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ state: { scores }, version }));

describe('useRankingStore', () => {
  it('descarta só as partidas do desafio removido ao carregar dados antigos', async () => {
    const languages = buildScore('1', 'Linguagens de Programação');
    const removed = buildScore('2', 'Mini game da sophii ❤️');
    const similar = buildScore('3', 'Mini game da sophii');
    const frameworks = buildScore('4', 'Frameworks e Bibliotecas');
    await saveScores([languages, removed, similar, frameworks], 0);

    await useRankingStore.persist.rehydrate();

    expect(useRankingStore.getState().scores).toEqual([languages, similar, frameworks]);
    const saved = JSON.parse((await AsyncStorage.getItem(STORAGE_KEY)) ?? '');
    expect(saved).toEqual({ state: { scores: [languages, similar, frameworks] }, version: 1 });
  });

  it('mantém os dados já migrados como estão', async () => {
    const languages = buildScore('1', 'Linguagens de Programação');
    await saveScores([languages], 1);

    await useRankingStore.persist.rehydrate();

    expect(useRankingStore.getState().scores).toEqual([languages]);
  });
});
