import {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { ANIMATION_TIMINGS } from '../config/animation.config';

export const useCardTimeoutAnimation = () => {
  const translateY = useSharedValue(0);

  const rotation = useSharedValue(0);

  const opacity = useSharedValue(1);

  const fallTriger = (delay: number) => {
    const config = ANIMATION_TIMINGS.fall;

    const randomRotation = (Math.random() - 0.5) * 60;

    translateY.set(
      withDelay(
        delay,
        withTiming(800, { duration: config.duration, easing: Easing.in(Easing.cubic) }),
      ),
    );

    rotation.set(
      withDelay(
        delay,
        withTiming(randomRotation, { duration: config.rotation, easing: Easing.out(Easing.ease) }),
      ),
    );

    opacity.set(
      withDelay(delay + config.opacityDelay, withTiming(0, { duration: config.opacityDuration })),
    );
  };

  const resetTrigger = () => {
    translateY.set(0);
    rotation.set(0);
    opacity.set(1);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }, { rotate: `${rotation.value}deg` }],
    opacity: opacity.value,
  }));

  return {
    animatedStyle,
    fallTriger,
    resetTrigger,
  };
};
