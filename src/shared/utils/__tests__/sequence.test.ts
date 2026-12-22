import { createSequence } from '../sequence';

describe('createSequence', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('executa as ações em ordem, somando as esperas', () => {
    const calls: string[] = [];

    createSequence()
      .wait(100)
      .then(() => calls.push('primeira'))
      .wait(200)
      .then(() => calls.push('segunda'))
      .run();

    jest.advanceTimersByTime(99);
    expect(calls).toEqual([]);

    jest.advanceTimersByTime(1);
    expect(calls).toEqual(['primeira']);

    jest.advanceTimersByTime(200);
    expect(calls).toEqual(['primeira', 'segunda']);
  });

  it('não executa os passos pendentes depois de cancelada', () => {
    const calls: string[] = [];

    const sequence = createSequence()
      .wait(100)
      .then(() => calls.push('primeira'))
      .wait(200)
      .then(() => calls.push('segunda'))
      .run();

    jest.advanceTimersByTime(100);
    sequence.cancel();
    jest.advanceTimersByTime(1000);

    expect(calls).toEqual(['primeira']);
  });
});
