import React from 'react';
import { TouchableOpacity, TouchableOpacityProps, StyleSheet, ViewStyle, TextStyle, ActivityIndicator } from 'react-native';
import { ThemedText } from '@component/ThemedText';
import { useAppTheme } from '@core/hooks/useAppTheme';
import { _scaleWidth, _scaleHeight, _scaleFontSize, _scaleBorderRadius } from '../config/ui_config';

interface ThemedButtonProps extends TouchableOpacityProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  children?: React.ReactNode;
  text?: string;
  textStyle?: TextStyle;
  customStyle?: ViewStyle;
  customTextStyle?: TextStyle;
  isLoading?: boolean;
  loadingText?: string;
  disabled?: boolean;
  overrideTheme?: boolean;
  customBackgroundColor?: string;
  customTextColor?: string;
  customBorderColor?: string;
}

/**
 * A theme-aware Button component with multiple variants and sizes
 */
export const ThemedButton: React.FC<ThemedButtonProps> = ({
  variant = 'primary',
  size = 'medium',
  style,
  textStyle,
  customStyle,
  customTextStyle,
  children,
  text,
  isLoading = false,
  loadingText,
  disabled = false,
  overrideTheme = false,
  customBackgroundColor,
  customTextColor,
  customBorderColor,
  ...props
}) => {
  const { colors } = useAppTheme();

  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      borderRadius: _scaleBorderRadius(1), // 1% of screen height
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
    };

    // Size styles with responsive dimensions
    const sizeStyles: Record<string, ViewStyle> = {
      small: { 
        paddingHorizontal: _scaleWidth(3), // 3% of screen width
        paddingVertical: _scaleHeight(1), // 1% of screen height
        minHeight: _scaleHeight(4) // 4% of screen height
      },
      medium: { 
        paddingHorizontal: _scaleWidth(4), // 4% of screen width
        paddingVertical: _scaleHeight(1.5), // 1.5% of screen height
        minHeight: _scaleHeight(5.5) // 5.5% of screen height
      },
      large: { 
        paddingHorizontal: _scaleWidth(5), // 5% of screen width
        paddingVertical: _scaleHeight(2), // 2% of screen height
        minHeight: _scaleHeight(6.5) // 6.5% of screen height
      },
    };

    // Variant styles
    const variantStyles: Record<string, ViewStyle> = {
      primary: {
        backgroundColor: overrideTheme 
          ? customBackgroundColor 
          : (disabled ? colors.NEUTRAL60 : colors.PRIMARY),
        borderWidth: 0,
        opacity: disabled ? 0.6 : 1,
      },
      secondary: {
        backgroundColor: overrideTheme 
          ? customBackgroundColor 
          : (disabled ? colors.NEUTRAL60 : colors.ACCENT50),
        borderWidth: 0,
        opacity: disabled ? 0.6 : 1,
      },
      outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: overrideTheme 
          ? customBorderColor 
          : (disabled ? colors.NEUTRAL60 : colors.OUTLINE),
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
      return 'onSurfaceVariant' as const;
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
        return _scaleFontSize(1.75); // 1.75% of screen width
      case 'medium':
        return _scaleFontSize(2); // 2% of screen width
      case 'large':
        return _scaleFontSize(2.25); // 2.25% of screen width
      default:
        return _scaleFontSize(2); // 2% of screen width
    }
  };

  const getButtonContent = () => {
    const textColor = overrideTheme && customTextColor ? customTextColor : undefined;
    
    if (isLoading) {
      return (
        <>
          <ActivityIndicator 
            size="small" 
            color={overrideTheme 
              ? customTextColor 
              : (variant === 'outline' || variant === 'ghost' ? colors.PRIMARY : colors.ON_PRIMARY)
            } 
            style={styles.loadingIndicator}
          />
          <ThemedText
            variant={getTextVariant()}
            customColor={textColor}
            style={[
              styles.text,
              { fontSize: getTextSize() },
              customTextStyle,
              textStyle,
            ]}
          >
            {loadingText || 'Loading...'}
          </ThemedText>
        </>
      );
    }

    return (
      <ThemedText
        variant={getTextVariant()}
        customColor={textColor}
        style={[
          styles.text,
          { fontSize: getTextSize() },
          customTextStyle,
          textStyle,
        ]}
      >
        {text || children}
      </ThemedText>
    );
  };

  return (
    <TouchableOpacity
      style={[getButtonStyle(), customStyle, style]}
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
    fontWeight: '600',
    textAlign: 'center',
  },
  loadingIndicator: {
    marginRight: _scaleWidth(2), // 2% of screen width
  },
});

