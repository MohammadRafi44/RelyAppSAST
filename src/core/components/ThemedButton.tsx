import { ThemedText } from '@component/ThemedText';
import { useAppTheme } from '@core/hooks/useAppTheme';
import app_fonts from '@visuals/app_fonts';
import React from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  ViewStyle,
} from 'react-native';
import { _fontPX, HPX, WPX } from '../config/ui_config';

interface ThemedButtonProps extends TouchableOpacityProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  children?: React.ReactNode;
  text?: string;
  textStyle?: TextStyle;
  isLoading?: boolean;
  loadingText?: string;
  disabled?: boolean;
  overrideTheme?: boolean;
  customBackgroundColor?: string;
  customTextColor?: string;
  customBorderColor?: string;
  leftComponent?: React.ReactNode;
}

/**
 * A theme-aware Button component with multiple variants and sizes
 */
export const ThemedButton: React.FC<ThemedButtonProps> = ({
  variant = 'primary',
  size = 'medium',
  style,
  textStyle,
  children,
  text,
  isLoading = false,
  loadingText,
  disabled = false,
  overrideTheme = false,
  customBackgroundColor,
  customTextColor,
  customBorderColor,
  leftComponent,
  ...props
}) => {
  const { colors } = useAppTheme();

  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      borderRadius: WPX(60),
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
    };

    const sizeStyles: Record<string, ViewStyle> = {
      small: {
        paddingVertical: HPX(3),
        minHeight: HPX(21),
      },
      medium: {
        paddingVertical: HPX(6),
        minHeight: HPX(42),
      },
      large: {
        paddingVertical: HPX(9),
        minHeight: HPX(60),
      },
    };

    // Variant styles
    const variantStyles: Record<string, ViewStyle> = {
      primary: {
        backgroundColor: overrideTheme
          ? customBackgroundColor
          : disabled
          ? colors.PRIMARY
          : colors.PRIMARY,
        borderWidth: 0,
        opacity: disabled ? 0.6 : 1,
      },
      secondary: {
        backgroundColor: overrideTheme
          ? customBackgroundColor
          : disabled
          ? colors.NEUTRAL60
          : colors.ACCENT50,
        borderWidth: 0,
        opacity: disabled ? 0.6 : 1,
      },
      outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: overrideTheme
          ? customBorderColor
          : disabled
          ? colors.NEUTRAL60
          : colors.OUTLINE,
        opacity: disabled ? 0.6 : 1,
      },
      ghost: {
        backgroundColor: overrideTheme ? customBackgroundColor : 'transparent',
        borderWidth: 0,
        opacity: disabled ? 0.6 : 1,
      },
    };

    return {
      ...baseStyle,
      ...sizeStyles[size],
      ...variantStyles[variant],
    };
  };

  const getTextVariant = () => {
    if (overrideTheme && customTextColor) {
      return undefined; // Will use customTextColor
    }

    if (disabled) {
      return undefined; // Will use customColor for white text
    }

    switch (variant) {
      case 'primary':
      case 'secondary':
        return 'onPrimary' as const;
      case 'outline':
      case 'ghost':
        return 'onBackground' as const;
      default:
        return 'onPrimary' as const;
    }
  };

  const getTextSize = () => {
    switch (size) {
      case 'small':
        return _fontPX(12);
      case 'medium':
        return _fontPX(14);
      case 'large':
        return _fontPX(16);
      default:
        return _fontPX(14);
    }
  };

  const getButtonContent = () => {
    const textColor = disabled 
      ? colors.ON_PRIMARY // White text when disabled
      : overrideTheme && customTextColor 
        ? customTextColor 
        : undefined;

    if (isLoading) {
      return (
        <>
          <ActivityIndicator
            size="small"
            color={
              disabled
                ? colors.ON_PRIMARY
                : overrideTheme
                ? customTextColor
                : variant === 'outline' || variant === 'ghost'
                ? colors.PRIMARY
                : colors.ON_PRIMARY
            }
            style={styles.loadingIndicator}
          />
          <ThemedText
            variant={getTextVariant()}
            customColor={textColor}
            style={[styles.text, { fontSize: getTextSize() }, textStyle]}
          >
            {loadingText || 'Loading...'}
          </ThemedText>
        </>
      );
    }

    return (
      <>
        {leftComponent && (
          <View style={styles.leftComponentContainer}>{leftComponent}</View>
        )}
        <ThemedText
          variant={getTextVariant()}
          customColor={textColor}
          style={[styles.text, { fontSize: getTextSize() }, textStyle]}
        >
          {text || children}
        </ThemedText>
      </>
    );
  };

  return (
    <TouchableOpacity
      style={[getButtonStyle(), style]}
      activeOpacity={disabled ? 1 : 0.7}
      disabled={disabled || isLoading}
      {...props}
    >
      {getButtonContent()}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  text: {
    fontFamily: app_fonts.medium,
    textAlign: 'center',
  },
  loadingIndicator: {
    marginRight: WPX(8),
  },
  leftComponentContainer: {
    marginRight: WPX(8),
    justifyContent: 'center',
    alignItems: 'center',
  },
});
