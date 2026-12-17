import { useCardEntryAnimation } from '@/animations/hooks/useCardEntryAnimation';
import { useCardSelectionAnimation } from '@/animations/hooks/useCardSelectionAnimation';
import { useCardShakeAnimation } from '@/animations/hooks/useCardShakeAnimation';
import { useCardSucessAnimation } from '@/animations/hooks/useCardSucessAnimation';
import { useCardTimeoutAnimation } from '@/animations/hooks/useCardTimeoutAnimation';
import { useGameStore } from '@/shared/stores/game.store';
import { StoreCard } from '@/shared/utils/challenger';
import { useEffect } from 'react';
import { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

interface Props {
  card: StoreCard;
  index: number;
}

export const useGameCardViewModel = ({ card, index }: Props) => {
  const selectCard = useGameStore((state) => state.selectCard);

  const { status } = useGameStore();

  const {
    animatedStyle: sucessAnimationStyle,
    playSucess,
    resetTimeOut,
  } = useCardSucessAnimation();
  const {
    animatedStyle: timeoutAnimatiedStyle,
    fallTriger,
    resetTrigger,
  } = useCardTimeoutAnimation();
  const { animatedStyle: animatedSelection, onPressIn, onPressOut } = useCardSelectionAnimation();
  const entry = useCardEntryAnimation({ cardIndex: index });
  const { animatedStyle: animatedShake, shakeCards } = useCardShakeAnimation();

  const isMissMatched = useGameStore((state) => state.missMatchedIds.includes(card.id));

  const rotation = useSharedValue(card.isFlipped ? 180 : 0);

  // enquanto a carta gira precisamos da perspectiva 3D, mas deixá-la na face
  // parada faz a plataforma rasterizar a camada e borra texto e imagem;
  // por isso a face em repouso volta a ficar sem transform
  const frontAnimatedStyle = useAnimatedStyle(() => {
    if (rotation.value === 0) {
      return { transform: [] };
    }

    return {
      transform: [
        {
          perspective: 1000,
        },
        {
          rotateY: `${rotation.value}deg`,
        },
      ],
    };
  });

  const backAnimatedStyle = useAnimatedStyle(() => {
    if (rotation.value === 180) {
      return { transform: [] };
    }

    return {
      transform: [
        {
          perspective: 1000,
        },
        {
          rotateY: `${rotation.value + 180}deg`,
        },
      ],
    };
  });

  useEffect(() => {
    rotation.set(
      withSpring(card.isFlipped ? 180 : 0, {
        duration: 600,
      }),
    );
  }, [card.isFlipped, rotation]);

  useEffect(() => {
    if (isMissMatched) {
      shakeCards();
    }
  }, [isMissMatched, shakeCards]);

  useEffect(() => {
    if (card.isMatched) {
      playSucess();
    }
  }, [card.isMatched, playSucess]);

  useEffect(() => {
    if (status === 'timeout' && !card.isMatched) {
      const randomDelay = Math.random() * 200;
      fallTriger(randomDelay);
    }
    if (status === 'countdown') {
      resetTimeOut();
      resetTrigger();
    }
  }, [status, card.isMatched, fallTriger, resetTimeOut, resetTrigger]);

  return {
    card,
    backAnimatedStyle,
    frontAnimatedStyle,
    selectCard,
    entry,
    animatedSelection,
    onPressIn,
    onPressOut,
    animatedShake,
    sucessAnimationStyle,
    timeoutAnimatiedStyle,
  };
};
