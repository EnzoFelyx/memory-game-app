import { FC, useEffect, useRef, useState } from 'react';
import { PanResponder, Platform, StyleSheet, View } from 'react-native';

interface EdgeSwipeDetectorParams {
  enabled: boolean;
  onSwipe: () => void;
}

const EDGE_WIDTH = 24;
const SWIPE_THRESHOLD = 40;

// substitui o swipe nativo de voltar do iOS enquanto ele está desativado
export const EdgeSwipeDetector: FC<EdgeSwipeDetectorParams> = ({ enabled, onSwipe }) => {
  const onSwipeRef = useRef(onSwipe);
  useEffect(() => {
    onSwipeRef.current = onSwipe;
  }, [onSwipe]);

  const triggered = useRef(false);

  // Criado uma vez só: os refs são lidos apenas nos handlers do gesto, nunca durante a renderização.
  // eslint-disable-next-line react-hooks/refs
  const [panResponder] = useState(() =>
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, { dx, dy }) => dx > 5 && Math.abs(dx) > Math.abs(dy),
      onPanResponderGrant: () => {
        triggered.current = false;
      },
      onPanResponderMove: (_, { dx }) => {
        if (!triggered.current && dx > SWIPE_THRESHOLD) {
          triggered.current = true;
          onSwipeRef.current();
        }
      },
    }),
  );

  if (!enabled || Platform.OS !== 'ios') return null;

  return <View style={styles.edge} {...panResponder.panHandlers} />;
};

const styles = StyleSheet.create({
  edge: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: EDGE_WIDTH,
  },
});
