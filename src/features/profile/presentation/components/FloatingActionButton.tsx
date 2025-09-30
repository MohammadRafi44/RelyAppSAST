import React from 'react';
import { TouchableOpacity } from 'react-native';
import { ThemedText } from '@core/components';
import { useAppTheme } from '@core/hooks';
import { createFloatingActionButtonStyles } from '../styles/FloatingActionButtonStyles';

interface FloatingActionButtonProps {
  onPress?: () => void;
  icon?: string;
}

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  onPress,
  icon = '+',
}) => {
  const { colors } = useAppTheme();
  const styles = createFloatingActionButtonStyles(colors);

  return (
    <TouchableOpacity
      style={styles.fab}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <ThemedText variant="onPrimary" style={styles.fabIcon}>
        {icon}
      </ThemedText>
    </TouchableOpacity>
  );
};
