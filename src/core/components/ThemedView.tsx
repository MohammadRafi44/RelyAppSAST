import React from 'react';
import { View, ViewProps, StyleSheet, ViewStyle } from 'react-native';
import { useAppTheme } from '@core/hooks/useAppTheme';
import { _scaleWidth, _scaleHeight, _scaleBorderRadius } from '@config/ui_config';

interface ThemedViewProps extends ViewProps {
  variant?: 'background' | 'surface' | 'surfaceVariant' | 'surfaceContainer';
  children?: React.ReactNode;
  customStyle?: ViewStyle;
  overrideTheme?: boolean;
}

/**
 * A theme-aware View component that automatically applies appropriate background colors
 * based on the current theme and variant
 */
export const ThemedView: React.FC<ThemedViewProps> = ({
  variant = 'background',
  style,
  customStyle,
  overrideTheme = false,
  children,
  ...props
}) => {
  const { colors } = useAppTheme();

  const getBackgroundColor = () => {
    if (overrideTheme) return undefined;
    
    switch (variant) {
      case 'background':
        return colors.BACKGROUND;
      case 'surface':
        return colors.SURFACE;
      case 'surfaceVariant':
        return colors.SURFACE_VARIANT;
      case 'surfaceContainer':
        return colors.SURFACE_CONTAINER;
      default:
        return colors.BACKGROUND;
    }
  };

  return (
    <View
      style={[
        styles.container,
        !overrideTheme && { backgroundColor: getBackgroundColor() },
        customStyle,
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

