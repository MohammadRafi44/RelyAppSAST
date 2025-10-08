import React from 'react';
import { TouchableOpacity, ActivityIndicator } from 'react-native';
import { ThemedText } from './ThemedText';
import { useAppTheme } from '@core/hooks';
import {
  _scaleWidth,
  _scaleHeight,
  _scaleFontSize,
  _scaleBorderRadius,
} from '@core/config/ui_config';
import app_fonts from '@core/visuals/app_fonts';

export interface ThemedIconButtonProps {
  text: string;
  onPress: () => void;
  isLoading?: boolean;
  loadingText?: string;
  icon?: React.ReactNode;
  style?: any;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
}

/**
 * ThemedIconButton Component
 *
 * A customizable button component with icon support
 * Features:
 * - Icon support (left side of text)
 * - Loading state with spinner
 * - Multiple variants (primary, secondary, outline)
 * - Multiple sizes (small, medium, large)
 * - Theme-aware colors
 * - Disabled state support
 */
export const ThemedIconButton: React.FC<ThemedIconButtonProps> = ({
  text,
  onPress,
  isLoading = false,
  loadingText,
  icon,
  style,
  variant = 'primary',
  size = 'medium',
  disabled = false,
}) => {
  const { colors } = useAppTheme();

  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: colors.PRIMARY,
          borderColor: colors.PRIMARY,
          borderWidth: 0,
        };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          borderColor: colors.PRIMARY,
          borderWidth: 2,
        };
      default:
        return {
          backgroundColor: colors.PRIMARY,
          borderColor: colors.PRIMARY,
          borderWidth: 0,
        };
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          paddingVertical: _scaleHeight(1.5),
          paddingHorizontal: _scaleWidth(3),
          minHeight: _scaleHeight(4),
        };
      case 'medium':
        return {
          paddingVertical: _scaleHeight(2),
          paddingHorizontal: _scaleWidth(4),
          minHeight: _scaleHeight(4.5),
        };
      case 'large':
        return {
          paddingVertical: _scaleHeight(2.5),
          paddingHorizontal: _scaleWidth(5),
          minHeight: _scaleHeight(5),
        };
      default:
        return {
          paddingVertical: _scaleHeight(2),
          paddingHorizontal: _scaleWidth(4),
          minHeight: _scaleHeight(4.5),
        };
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case 'primary':
        return colors.ON_PRIMARY;
      case 'secondary':
        return colors.ON_SECONDARY;
      case 'outline':
        return colors.PRIMARY;
      default:
        return colors.ON_PRIMARY;
    }
  };

  const getIconColor = () => {
    switch (variant) {
      case 'primary':
        return colors.ON_PRIMARY;
      case 'secondary':
        return colors.ON_SECONDARY;
      case 'outline':
        return colors.PRIMARY;
      default:
        return colors.ON_PRIMARY;
    }
  };

  const buttonStyle = {
    ...getVariantStyles(),
    ...getSizeStyles(),
    borderRadius: _scaleBorderRadius(3),
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    opacity: isLoading || disabled ? 0.7 : 1,
    ...style,
  };

  const textStyle = {
    color: getTextColor(),
    fontSize: _scaleFontSize(2),
    fontFamily: app_fonts.medium,
    marginLeft: icon ? _scaleWidth(2) : 0,
  };

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={onPress}
      disabled={isLoading || disabled}
      activeOpacity={0.8}
    >
      {isLoading ? (
        <ActivityIndicator color={getIconColor()} size="small" />
      ) : (
        icon
      )}
      <ThemedText style={textStyle}>
        {isLoading ? loadingText : text}
      </ThemedText>
    </TouchableOpacity>
  );
};
