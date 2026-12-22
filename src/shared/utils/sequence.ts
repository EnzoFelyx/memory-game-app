type SequenceStep = {
  delay: number;
  action: () => void;
};

export const createSequence = () => {
  const steps: SequenceStep[] = [];
  const timers: ReturnType<typeof setTimeout>[] = [];
  let accumulatedDelay = 0;

  const builder = {
    wait(ms: number) {
      accumulatedDelay += ms;
      return builder;
    },
    then(action: () => void) {
      steps.push({ delay: accumulatedDelay, action });
      accumulatedDelay = 0;
      return builder;
    },
    run() {
      let totalDelay = 0;
      steps.forEach((step) => {
        totalDelay += step.delay;
        const delay = totalDelay;
        timers.push(setTimeout(() => step.action(), delay));
      });
      return builder;
    },
    // descarta os passos que ainda não rodaram
    cancel() {
      timers.forEach(clearTimeout);
      timers.length = 0;
    },
  };

  return builder;
};

export type Sequence = ReturnType<typeof createSequence>;
