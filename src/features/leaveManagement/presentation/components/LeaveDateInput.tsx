import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { ThemedView } from '@core/components/ThemedView';
import { ThemedText } from '@core/components/ThemedText';
import { useAppTheme } from '@core/hooks/useAppTheme';
import { useAppLocalization } from '@core/hooks/useAppLocalization';
import { WPX, HPX } from '@core/config/ui_config';
import { ETextVariant } from '@core/visuals/app_fonts';
import { ColorScheme } from '@core/visuals/colors';
import { SPACE } from '@core/utils/designConstants';
import { FONT } from '@core/visuals/typography';
import { CalendarIcon } from '@assets/svgs';

interface LeaveDateInputProps {
  label: string;
  placeholder: string;
  value?: string;
  onPress: () => void;
  isFocused?: boolean;
}

export const LeaveDateInput: React.FC<LeaveDateInputProps> = ({
  label,
  placeholder,
  value,
  onPress,
  isFocused = false,
}) => {
  const { colors } = useAppTheme();
  const { isRTL } = useAppLocalization();
  const styles = createStyles(colors, isFocused, isRTL);

  const [isInputFocused, setIsInputFocused] = useState(false);
  const animatedValue = useRef(new Animated.Value(value ? 1 : 0)).current;

  const hasValue = value && value.trim().length > 0;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isInputFocused || hasValue ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isInputFocused, hasValue, animatedValue]);

  const handlePress = () => {
    setIsInputFocused(true);
    onPress();
  };

  const labelStyle = {
    position: 'absolute' as const,
    left: WPX(16),
    top: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [HPX(20), HPX(6)],
    }),
    fontSize: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [
        FONT.Size_04_Weight_400.fontSize,
        FONT.Size_01_Weight_400.fontSize,
      ],
    }),
    color: colors.GRAY,
    backgroundColor: colors.BACKGROUND,
    zIndex: 1,
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <ThemedView style={styles.inputContainer} overrideTheme>
        {/* Animated Floating Label */}
        <Animated.Text style={labelStyle}>{label}</Animated.Text>

        {/* Input Content */}
        <ThemedView style={styles.inputContent} overrideTheme>
          {hasValue ? (
            <ThemedText
              variant="onSurface"
              style={styles.selectedDate}
              size={ETextVariant.Size_04_Weight_500}
            >
              {value}
            </ThemedText>
          ) : (
            <ThemedText
              variant="onSurface"
              style={styles.placeholder}
              size={ETextVariant.Size_04_Weight_400}
            >
              {isInputFocused ? placeholder : ''}
            </ThemedText>
          )}

          {/* Calendar Icon */}
          <ThemedView style={styles.iconContainer} overrideTheme>
            <CalendarIcon color={colors.PRIMARY} />
          </ThemedView>
        </ThemedView>
      </ThemedView>
    </TouchableOpacity>
  );
};

const createStyles = (
  colors: ColorScheme,
  isFocused: boolean,
  isRTL: boolean,
) =>
  StyleSheet.create({
    container: {
      marginBottom: HPX(16),
    },
    inputContainer: {
      backgroundColor: colors.BACKGROUND,
      borderRadius: SPACE.RADIUS.DEFAULT,
      paddingHorizontal: WPX(16),
      height: HPX(62),
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: colors.BORDER_OUTLINE,
      position: 'relative',
    },
    inputContent: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      flex: 1,
    },
    selectedDate: {
      color: colors.BASE_TEXT,
      flex: 1,
    },
    placeholder: {
      color: colors.ON_SURFACE_VARIANT,
      flex: 1,
    },
    iconContainer: {
      marginLeft: isRTL ? 0 : WPX(8),
      marginRight: isRTL ? WPX(8) : 0,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
