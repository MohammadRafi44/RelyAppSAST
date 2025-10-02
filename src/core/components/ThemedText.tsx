import * as React from 'react';
import { Text, TextProps, StyleSheet, TextStyle } from 'react-native';
import { useAppTheme } from '@core/hooks/useAppTheme';
import { _scaleFontSize } from '@config/ui_config';
import app_fonts, { ETextVariant, ETextVariantKey } from '@visuals/app_fonts';
import { FONT } from '@visuals/typography';

interface ThemedTextProps extends TextProps {
  variant?:
    | 'onBackground'
    | 'onSurface'
    | 'onSurfaceVariant'
    | 'onPrimary'
    | 'onSecondary';
  children?: React.ReactNode;
  overrideTheme?: boolean;
  customColor?: string;
  size?: ETextVariantKey;
}

/**
 * A theme-aware Text component that automatically applies appropriate text colors
 * based on the current theme and variant
 */
export const ThemedText: React.FC<ThemedTextProps> = ({
  variant = 'onBackground',
  size = ETextVariant.Size_02_Weight_400,
  style,
  overrideTheme = false,
  customColor,
  children,
  ...props
}) => {
  const { colors } = useAppTheme();

  const getTextColor = () => {
    if (customColor) return customColor;
    if (overrideTheme) return undefined;

    switch (variant) {
      case 'onBackground':
        return colors.ON_BACKGROUND;
      case 'onSurface':
        return colors.ON_SURFACE;
      case 'onSurfaceVariant':
        return colors.ON_SURFACE_VARIANT;
      case 'onPrimary':
        return colors.ON_PRIMARY;
      case 'onSecondary':
        return colors.ON_SECONDARY;
      default:
        return colors.ON_BACKGROUND;
    }
  };

  return (
    <Text
      style={[
        styles.text,
        !overrideTheme && { color: getTextColor() },
        FONT[size] as TextStyle,
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: _scaleFontSize(2), // 2% of screen width
    fontFamily: app_fonts.regular,
    includeFontPadding: false,
  },
});
