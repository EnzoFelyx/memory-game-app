import { useNumberAnimation } from '@/animations/hooks/useNumberAnimations';
import { Difficulty } from '@/shared/interfaces/difficulty';
import { diffConfigs } from '@/shared/utils/challenger';
import { getDiffColor } from '@/shared/utils/diff';
import { useEffect } from 'react';
import { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

const difficulties: Difficulty[] = ['Fácil', 'Médio', 'Difícil'];

export interface DiffSelectionsViewModelProps {
  setSelectedDiff: (difficulty: Difficulty) => void;
  selectedDiff: Difficulty;
}

export const useDiffSelectionsViewModel = ({
  selectedDiff,
  setSelectedDiff,
}: DiffSelectionsViewModelProps) => {
  const timeLimitLabel = `${diffConfigs[selectedDiff].timeLimit} sec`;

  const diffColor = getDiffColor(selectedDiff);

  const { animatedStyle: timeAnimatedStyle } = useNumberAnimation(timeLimitLabel);

  const selectedIndex = difficulties.indexOf(selectedDiff);

  const translateX = useSharedValue(selectedIndex * 100);

  useEffect(() => {
    const newIndex = difficulties.indexOf(selectedDiff);
    translateX.set(
      withSpring(newIndex * 100, {
        damping: 65,
        stiffness: 400,
      }),
    );
  }, [selectedDiff, translateX]);

  const animatedIndicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: `${translateX.value}%` }],
  }));

  return {
    difficulties,
    selectedDiff,
    setSelectedDiff,
    animatedIndicatorStyle,
    timeLimitLabel,
    diffColor,
    timeAnimatedStyle,
  };
};
