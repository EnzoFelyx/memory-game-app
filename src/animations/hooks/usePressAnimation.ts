import { useCallback } from 'react';
import { DimensionValue } from 'react-native';
import {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  WithSpringConfig,
} from 'react-native-reanimated';
import { SPRING_CONFIG } from '../config/animation.config';

interface Props {
  scaleActive?: number;
  springConfig?: WithSpringConfig;
  width?: DimensionValue | undefined;
}

export const usePressAnimation = ({
  scaleActive = 0.95,
  springConfig = SPRING_CONFIG.press,
  width,
}: Props = {}) => {
  const scale = useSharedValue(1);

  const onPressIn = useCallback(() => {
    scale.set(withSpring(scaleActive, springConfig));
  }, [scale, scaleActive, springConfig]);

  const onPressOut = useCallback(() => {
    scale.set(withSpring(1, springConfig));
  }, [scale, springConfig]);

  const animatedStyles = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    width: width ? width : '100%',
  }));

  return {
    onPressIn,
    animatedStyles,
    onPressOut,
  };
};
