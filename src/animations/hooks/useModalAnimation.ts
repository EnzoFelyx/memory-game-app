import { useCallback, useEffect, useRef } from 'react';
import { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { runOnJS } from 'react-native-worklets';
import { SPRING_CONFIG } from '../config/animation.config';

interface Props {
  isVisible: boolean;
}

export const useModalAnimation = ({ isVisible }: Props) => {
  const translateY = useSharedValue(-1000);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (isVisible) {
      translateY.set(withSpring(0, SPRING_CONFIG.modal));
      opacity.set(withSpring(1, SPRING_CONFIG.modal));
    } else {
      translateY.set(-1000);
      opacity.set(0);
    }
  }, [isVisible, translateY, opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  const pendingCallbackRef = useRef<() => void | null>(null);

  const executeCallBack = useCallback(() => {
    if (pendingCallbackRef.current) {
      pendingCallbackRef.current();
      pendingCallbackRef.current = null;
    }
  }, []);

  const close = useCallback(
    (callback: () => void) => {
      pendingCallbackRef.current = callback;

      const exitDuration = 300;

      translateY.set(withSpring(1000, { duration: exitDuration }));
      opacity.set(
        withTiming(0, { duration: exitDuration }, (finished) => {
          if (finished) {
            runOnJS(executeCallBack)();
          }
        }),
      );
    },
    [executeCallBack, opacity, translateY],
  );

  return {
    animatedStyle,
    close,
  };
};
