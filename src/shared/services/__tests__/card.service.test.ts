import { CardsService } from '../card.service';
import { makeChallenge } from '@/shared/testing/fixtures';

describe('CardsService', () => {
  it('gera dois cards por item, com ids únicos e virados para baixo', () => {
    const cards = CardsService.generateCards(makeChallenge());

    expect(cards).toHaveLength(4);
    expect(new Set(cards.map((card) => card.id)).size).toBe(4);
    expect(cards.filter((card) => card.name === 'React')).toHaveLength(2);
    expect(cards.every((card) => !card.isFlipped && !card.isMatched)).toBe(true);
  });

  it('embaralha sem perder nem duplicar cards', () => {
    const cards = CardsService.generateCards(makeChallenge());
    const shuffled = CardsService.shuffle(cards);

    expect(shuffled).not.toBe(cards);
    expect([...shuffled].map((card) => card.id).sort()).toEqual(
      [...cards].map((card) => card.id).sort(),
    );
  });

  it('vira e marca como par sem alterar o card original', () => {
    const [card] = CardsService.generateCards(makeChallenge());

    expect(CardsService.flipCard(card, true).isFlipped).toBe(true);
    expect(CardsService.markAsMatched(card)).toMatchObject({ isFlipped: true, isMatched: true });
    expect(card.isFlipped).toBe(false);
  });
});
