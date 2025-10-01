import React from 'react';
import { TouchableOpacity } from 'react-native';
import { useAppTheme } from '@core/hooks';
import { createFloatingActionButtonStyles } from '../styles/FloatingActionButtonStyles';
import { SvgProps } from 'react-native-svg';
import { AddIconCircle } from '@assets/svgs';

interface FloatingActionButtonProps {
  onPress?: () => void;
  icon?: React.FC<SvgProps>;
}

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  onPress,
  icon: Icon = AddIconCircle, // ✅ default as a component, not JSX
}) => {
  const { colors } = useAppTheme();
  const styles = createFloatingActionButtonStyles(colors);

  return (
    <TouchableOpacity style={styles.fab} onPress={onPress} activeOpacity={0.8}>
      <Icon
        width={styles.fabIcon.fontSize}
        height={styles.fabIcon.fontSize}
        color={styles.fabIcon.color}
      />
    </TouchableOpacity>
  );
};
