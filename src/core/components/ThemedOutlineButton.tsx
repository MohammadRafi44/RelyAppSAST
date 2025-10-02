import React from 'react';
import {
  TouchableOpacity,
  TouchableOpacityProps,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  View,
} from 'react-native';
import { ThemedText } from '@component/ThemedText';
import { useAppTheme } from '@core/hooks/useAppTheme';
import {
  _scaleWidth,
  _scaleHeight,
  _scaleFontSize,
  _scaleBorderRadius,
} from '../config/ui_config';
import app_fonts from '@visuals/app_fonts';

interface ThemedOutlineButtonProps extends TouchableOpacityProps {
  /**
   * The text to display in the button
   */
  text: string;

  /**
   * Size variant of the button
   */
  size?: 'small' | 'medium' | 'large';

  /**
   * Color variant - determines border and text color
   */
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error';

  /**
   * Whether the button is in loading state
   */
  isLoading?: boolean;

  /**
   * Text to show when loading
   */
  loadingText?: string;

  /**
   * Whether the button is disabled
   */
  disabled?: boolean;

  /**
   * Custom text style
   */
  textStyle?: TextStyle;

  /**
   * Left icon or component
   */
  leftIcon?: React.ReactNode;

  /**
   * Right icon or component
   */
  rightIcon?: React.ReactNode;

  /**
   * Custom border color override
   */
  customBorderColor?: string;

  /**
   * Custom text color override
   */
  customTextColor?: string;

  /**
   * Custom background color (for filled state)
   */
  customBackgroundColor?: string;
}

/**
 * A theme-aware outline button component with border styling and no background fill
 * Perfect for secondary actions, collect buttons, and outlined CTAs
 */
export const ThemedOutlineButton: React.FC<ThemedOutlineButtonProps> = ({
  text,
  size = 'medium',
  variant = 'primary',
  isLoading = false,
  loadingText,
  disabled = false,
  style,
  textStyle,
  leftIcon: _leftIcon,
  rightIcon: _rightIcon,
  customBorderColor,
  customTextColor,
  customBackgroundColor,
  ...props
}) => {
  const { colors } = useAppTheme();

  const getColorsByVariant = () => {
    switch (variant) {
      case 'primary':
        return {
          borderColor: customBorderColor || colors.PRIMARY,
          textColor: customTextColor || colors.PRIMARY,
          backgroundColor: customBackgroundColor || colors.SURFACE,
        };
      case 'secondary':
        return {
          borderColor: customBorderColor || colors.ACCENT50,
          textColor: customTextColor || colors.ACCENT50,
          backgroundColor: customBackgroundColor || colors.SURFACE,
        };
      case 'success':
        return {
          borderColor: customBorderColor || colors.SUCCESS50,
          textColor: customTextColor || colors.SUCCESS50,
          backgroundColor: customBackgroundColor || colors.SURFACE,
        };
      case 'warning':
        return {
          borderColor: customBorderColor || colors.WARNING50,
          textColor: customTextColor || colors.WARNING50,
          backgroundColor: customBackgroundColor || colors.SURFACE,
        };
      case 'error':
        return {
          borderColor: customBorderColor || colors.ERROR50,
          textColor: customTextColor || colors.ERROR50,
          backgroundColor: customBackgroundColor || colors.SURFACE,
        };
      default:
        return {
          borderColor: customBorderColor || colors.PRIMARY,
          textColor: customTextColor || colors.PRIMARY,
          backgroundColor: customBackgroundColor || colors.SURFACE,
        };
    }
  };

  const getSizeStyles = (): ViewStyle => {
    switch (size) {
      case 'small':
        return {
          paddingHorizontal: _scaleWidth(4),
          paddingVertical: _scaleHeight(1),
          minHeight: _scaleHeight(3.5),
        };
      case 'medium':
        return {
          paddingHorizontal: _scaleWidth(4),
          paddingVertical: _scaleHeight(1.2),
          minHeight: _scaleHeight(4),
        };
      case 'large':
        return {
          paddingHorizontal: _scaleWidth(4),
          paddingVertical: _scaleHeight(1.5),
          minHeight: _scaleHeight(4.5),
        };
      default:
        return {
          paddingHorizontal: _scaleWidth(4),
          paddingVertical: _scaleHeight(1.2),
          minHeight: _scaleHeight(4),
        };
    }
  };

  const getFontSize = () => {
    switch (size) {
      case 'small':
        return _scaleFontSize(1.8);
      case 'medium':
        return _scaleFontSize(2.2);
      case 'large':
        return _scaleFontSize(2.5);
      default:
        return _scaleFontSize(2.2);
    }
  };

  const { borderColor, textColor, backgroundColor } = getColorsByVariant();

  const buttonStyle: ViewStyle = {
    ...getSizeStyles(),
    width: '100%', // Full width
    backgroundColor,
    borderWidth: 2,
    borderColor: disabled ? colors.OUTLINE_VARIANT : borderColor,
    borderRadius: _scaleBorderRadius(3),
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    shadowColor: colors.SHADOW,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    opacity: disabled ? 0.6 : 1,
  };

  const getButtonContent = () => {
    const finalTextColor = disabled ? colors.ON_SURFACE_VARIANT : textColor;

    if (isLoading) {
      return (
        <View style={styles.contentContainer}>
          <ActivityIndicator
            size="small"
            color={finalTextColor}
            style={styles.loadingIndicator}
          />
          <ThemedText
            style={[
              styles.text,
              { fontSize: getFontSize(), color: finalTextColor },
              textStyle,
            ]}
          >
            {loadingText || 'Loading...'}
          </ThemedText>
        </View>
      );
    }

    return (
      <View style={styles.contentContainer}>
        <ThemedText
          style={[
            styles.text,
            { fontSize: getFontSize(), color: finalTextColor },
            textStyle,
          ]}
        >
          {text}
        </ThemedText>
      </View>
    );
  };

  return (
    <TouchableOpacity
      style={[buttonStyle, style]}
      activeOpacity={disabled ? 1 : 0.8}
      disabled={disabled || isLoading}
      {...props}
    >
      {getButtonContent()}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontFamily: app_fonts.medium,
    textAlign: 'center',
  },
  loadingIndicator: {
    marginRight: _scaleWidth(2),
  },
  leftIcon: {
    marginRight: _scaleWidth(2),
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightIcon: {
    marginLeft: _scaleWidth(2),
    justifyContent: 'center',
    alignItems: 'center',
  },
});
