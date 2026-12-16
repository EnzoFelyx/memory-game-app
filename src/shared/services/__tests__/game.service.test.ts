import { GameState } from '../../utils/challenger';
import { GameService } from '../game.service';
import { makeChallenge } from '@/shared/testing/fixtures';

const startPlaying = (): GameState =>
  GameService.startGame(GameService.initializeGame(makeChallenge()));

const idsOf = (state: GameState, name: string) =>
  state.cards.filter((card) => card.name === name).map((card) => card.id);

describe('GameService', () => {
  it('começa em contagem regressiva com o tempo do desafio', () => {
    const state = GameService.initializeGame(makeChallenge({ timeLimit: 60 }));

    expect(state.status).toBe('countdown');
    expect(state.timeRemaing).toBe(60);
    expect(state.cards).toHaveLength(4);
  });

  it('ignora cliques fora da partida', () => {
    const state = GameService.initializeGame(makeChallenge());
    const { action } = GameService.selectCard(state, state.cards[0].id);

    expect(action).toBe('invalid');
  });

  it('marca o par quando as duas cartas têm o mesmo nome', () => {
    const state = startPlaying();
    const [first, second] = idsOf(state, 'React');

    const afterFirst = GameService.selectCard(state, first);
    expect(afterFirst.action).toBe('flip');

    const afterSecond = GameService.selectCard(afterFirst.newState, second);
    expect(afterSecond.action).toBe('match');
    expect(afterSecond.newState.selectedCards).toHaveLength(0);
    expect(afterSecond.newState.cards.filter((card) => card.isMatched)).toHaveLength(2);
  });

  it('não deixa selecionar a mesma carta duas vezes', () => {
    const state = startPlaying();
    const [first] = idsOf(state, 'React');

    const { newState } = GameService.selectCard(state, first);

    expect(GameService.selectCard(newState, first).action).toBe('invalid');
  });

  it('desvira as cartas de um par errado', () => {
    const state = startPlaying();
    const [react] = idsOf(state, 'React');
    const [vue] = idsOf(state, 'Vue');

    const first = GameService.selectCard(state, react).newState;
    const { newState, action } = GameService.selectCard(first, vue);
    expect(action).toBe('missMatch');

    const flagged = GameService.flagMissMatch(newState);
    expect([...flagged.missMatchedIds].sort()).toEqual([react, vue].sort());

    const reset = GameService.resetMissMatchedCards(flagged);
    expect(reset.cards.every((card) => !card.isFlipped)).toBe(true);
    expect(reset.selectedCards).toHaveLength(0);
    expect(reset.missMatchedIds).toHaveLength(0);
  });

  it('termina a partida quando todos os pares são encontrados', () => {
    let state = startPlaying();
    for (const name of ['React', 'Vue']) {
      const [first, second] = idsOf(state, name);
      state = GameService.selectCard(state, first).newState;
      state = GameService.selectCard(state, second).newState;
    }

    expect(state.status).toBe('finished');
    expect(GameService.finishGame(state)).toMatchObject({ completed: true, timeElapsed: 0 });
  });

  it('conta o tempo só durante a partida e encerra por tempo esgotado', () => {
    let state = startPlaying();

    state = GameService.tick(GameService.pauseGame(state));
    expect(state.timeRemaing).toBe(3);

    state = GameService.resumeGame(state);
    state = GameService.tick(GameService.tick(GameService.tick(state)));

    expect(state.timeRemaing).toBe(0);
    expect(state.timeElapsed).toBe(3);
    expect(state.status).toBe('timeout');
    expect(GameService.finishGame(state)).toMatchObject({ completed: false });
  });

  it('mostra e esconde todas as cartas', () => {
    const { cards } = startPlaying();

    expect(GameService.previewAllCards(cards).every((card) => card.isFlipped)).toBe(true);
    expect(GameService.hideAllCards(cards).every((card) => !card.isFlipped)).toBe(true);
  });
});
