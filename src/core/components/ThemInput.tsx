import { ThemedView } from '@component/ThemedView';
import {
  _scaleBorderRadius,
  _scaleHeight,
  _scaleWidth,
  height,
  HPX,
  width,
  WPX,
} from '@config/ui_config';
import { useAppTheme } from '@core/hooks';
import { BottomSheetTextInput } from '@gorhom/bottom-sheet';
import { SPACE } from '@utils/designConstants';
import { FONT } from '@visuals/typography';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Text, TextInput, View } from 'react-native';

interface FloatingLabelInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: string;
  keyboardType?: 'default' | 'numeric' | 'phone-pad' | 'email-address';
  secureTextEntry?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
  style?: any;
}

export const ThemeInput: React.FC<FloatingLabelInputProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  keyboardType = 'default',
  secureTextEntry = false,
  multiline = false,
  numberOfLines = 1,
  style,
}) => {
  const { colors } = useAppTheme();
  const styles = createFloatingLabelInputStyles(colors);

  const [isFocused, setIsFocused] = useState(false);
  const animatedValue = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isFocused || value ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isFocused, value, animatedValue]);

  const inputStyle = [
    styles.input,
    isFocused && styles.inputFocused,
    error && styles.inputError,
    multiline && styles.multilineInput,
    style,
  ];

  const labelStyle = {
    position: 'absolute' as const,
    left: WPX(8),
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
    color: error
      ? colors.ERROR50
      : isFocused
      ? colors.PRIMARY
      : colors.ON_SURFACE_VARIANT,
    backgroundColor: colors.BACKGROUND,
    paddingHorizontal: WPX(8),
    zIndex: 1,
  };

  return (
    <ThemedView style={styles.container} overrideTheme>
      <ThemedView style={styles.inputWrapper} overrideTheme>
        <Animated.Text style={labelStyle}>{label}</Animated.Text>
        <BottomSheetTextInput
          style={inputStyle}
          value={value}
          onChangeText={onChangeText}
          placeholder={isFocused ? placeholder : ''}
          placeholderTextColor={colors.ON_SURFACE_VARIANT}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          multiline={multiline}
          numberOfLines={numberOfLines}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
      </ThemedView>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </ThemedView>
  );
};

const createFloatingLabelInputStyles = (colors: any) => ({
  container: {
    marginBottom: SPACE.VERTICAL.LIST_SPACING,
  },
  inputWrapper: {
    position: 'relative' as const,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.OUTLINE,
    borderRadius: WPX(12),
    paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
    height: HPX(62),
    fontSize: FONT.Size_04_Weight_400.fontSize,
    fontFamily: FONT.Size_04_Weight_400.fontFamily,
    fontWeight: FONT.Size_04_Weight_400.fontWeight,
    color: colors.ON_BACKGROUND,
    backgroundColor: colors.BACKGROUND,
  },
  inputFocused: {
    borderColor: colors.PRIMARY,
  },
  inputError: {
    borderColor: colors.ERROR50,
  },
  multilineInput: {
    height: HPX(100),
    textAlignVertical: 'top' as const,
  },
  errorText: {
    fontSize: FONT.Size_02_Weight_400.fontSize,
    fontFamily: FONT.Size_02_Weight_400.fontFamily,
    color: colors.ERROR50,
    marginTop: HPX(8),
  },
});
