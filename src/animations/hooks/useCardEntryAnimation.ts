import { useEffect } from 'react';
import {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import {
  ANIMATION_EASING,
  ANIMATION_TIMINGS,
  ENTRY_ANIMATION_START_POSITIONS,
  SPRING_CONFIG,
} from '../config/animation.config';
import { useAnimationStore } from '../store/animation.store';

interface Props {
  cardIndex: number;
}

export const useCardEntryAnimation = ({ cardIndex }: Props) => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(0);
  const scale = useSharedValue(1.5);
  const rotation = useSharedValue(0);

  const { entryAnimationType, shouldAnimate } = useAnimationStore();

  useEffect(() => {
    if (!shouldAnimate) {
      opacity.set(0);
      scale.set(1.2);
      translateX.set(0);
      translateY.set(0);
      rotation.set(0);

      return;
    }
    if (shouldAnimate) {
      const config = ANIMATION_TIMINGS.entry[entryAnimationType];
      const delay = cardIndex * config.delayBetweenCards;

      if (entryAnimationType === 'throw') {
        translateX.set(ENTRY_ANIMATION_START_POSITIONS.throw.x);
        translateY.set(ENTRY_ANIMATION_START_POSITIONS.throw.y);
        rotation.set(-30);

        translateX.set(withDelay(delay, withSpring(0, SPRING_CONFIG.entryThrow)));
        translateY.set(withDelay(delay, withSpring(0, SPRING_CONFIG.entryThrow)));
        rotation.set(withDelay(delay, withSpring(0, SPRING_CONFIG.entryDeck)));
      }

      if (entryAnimationType === 'deck') {
        translateX.set(ENTRY_ANIMATION_START_POSITIONS.deck.x);
        translateY.set(ENTRY_ANIMATION_START_POSITIONS.deck.y);

        translateX.set(
          withDelay(
            delay,
            withTiming(0, { duration: config.duration, easing: ANIMATION_EASING.entry }),
          ),
        );
        translateY.set(
          withDelay(
            delay,
            withTiming(0, { duration: config.duration, easing: ANIMATION_EASING.entry }),
          ),
        );
      }

      opacity.set(withDelay(delay, withTiming(1, { duration: 150 })));
      scale.set(withDelay(delay, withSpring(1, SPRING_CONFIG.entryScale)));
    }
  }, [
    shouldAnimate,
    cardIndex,
    entryAnimationType,
    rotation,
    translateX,
    translateY,
    opacity,
    scale,
  ]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
      { rotateZ: `${rotation.value}deg` },
    ],
  }));

  return {
    animatedStyle,
  };
};
