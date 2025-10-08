import { ThemedView } from '@component/ThemedView';
import { HPX, WPX } from '@config/ui_config';
import { useAppTheme } from '@core/hooks';
import { BottomSheetTextInput } from '@gorhom/bottom-sheet';
import { SPACE } from '@utils/designConstants';
import { FONT } from '@visuals/typography';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text } from 'react-native';

interface FloatingLabelPhoneInputProps {
  prefixLabel: string;
  mobileLabel: string;
  prefixValue: string;
  mobileValue: string;
  onPrefixChange: (text: string) => void;
  onMobileChange: (text: string) => void;
  prefixPlaceholder?: string;
  mobilePlaceholder?: string;
  error?: string;
  prefixStyle?: any;
  mobileStyle?: any;
  containerStyle?: any;
  prefixDisabled?: boolean;
}

const FloatingLabelPhoneInput: React.FC<FloatingLabelPhoneInputProps> = ({
  prefixLabel,
  mobileLabel,
  prefixValue,
  mobileValue,
  onPrefixChange,
  onMobileChange,
  prefixPlaceholder = '+971',
  mobilePlaceholder = '555 555 555',
  error,
  prefixStyle,
  mobileStyle,
  containerStyle,
  prefixDisabled = false,
}) => {
  const { colors } = useAppTheme();
  const styles = createFloatingLabelPhoneInputStyles(colors);

  const [isPrefixFocused, setIsPrefixFocused] = useState(false);
  const [isMobileFocused, setIsMobileFocused] = useState(false);

  const prefixAnimatedValue = useRef(
    new Animated.Value(prefixValue ? 1 : 0),
  ).current;
  const mobileAnimatedValue = useRef(
    new Animated.Value(mobileValue ? 1 : 0),
  ).current;

  useEffect(() => {
    Animated.timing(prefixAnimatedValue, {
      toValue: isPrefixFocused || prefixValue ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isPrefixFocused, prefixValue, prefixAnimatedValue]);

  useEffect(() => {
    Animated.timing(mobileAnimatedValue, {
      toValue: isMobileFocused || mobileValue ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isMobileFocused, mobileValue, mobileAnimatedValue]);

  const prefixLabelStyle = {
    position: 'absolute' as const,
    left: WPX(8),
    top: prefixAnimatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [HPX(20), HPX(6)],
    }),
    fontSize: prefixAnimatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [
        FONT.Size_04_Weight_400.fontSize,
        FONT.Size_01_Weight_400.fontSize,
      ],
    }),
    color: error
      ? colors.ERROR50
      : isPrefixFocused
      ? colors.PRIMARY
      : colors.ON_SURFACE_VARIANT,
    backgroundColor: prefixDisabled
      ? colors.SURFACE_VARIANT
      : colors.BACKGROUND,
    paddingHorizontal: WPX(8),
    zIndex: 1,
  };

  const mobileLabelStyle = {
    position: 'absolute' as const,
    left: WPX(8),
    top: mobileAnimatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [HPX(20), HPX(6)],
    }),
    fontSize: mobileAnimatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [
        FONT.Size_04_Weight_400.fontSize,
        FONT.Size_01_Weight_400.fontSize,
      ],
    }),
    color: error
      ? colors.ERROR50
      : isMobileFocused
      ? colors.PRIMARY
      : colors.ON_SURFACE_VARIANT,
    backgroundColor: colors.BACKGROUND,
    paddingHorizontal: WPX(8),
    zIndex: 1,
  };

  return (
    <ThemedView style={[styles.container, containerStyle]} overrideTheme>
      <ThemedView style={styles.phoneNumberContainer} overrideTheme={true}>
        <ThemedView style={styles.prefixWrapper}>
          <Animated.Text style={prefixLabelStyle}>{prefixLabel}</Animated.Text>
          <BottomSheetTextInput
            style={[
              styles.prefixInput,
              prefixStyle,
              prefixDisabled && styles.prefixInputDisabled,
            ]}
            value={prefixValue}
            onChangeText={onPrefixChange}
            placeholder={isPrefixFocused ? prefixPlaceholder : ''}
            placeholderTextColor={colors.ON_SURFACE_VARIANT}
            keyboardType="phone-pad"
            onFocus={() => !prefixDisabled && setIsPrefixFocused(true)}
            onBlur={() => setIsPrefixFocused(false)}
            editable={!prefixDisabled}
          />
        </ThemedView>
        <ThemedView style={styles.mobileWrapper}>
          <Animated.Text style={mobileLabelStyle}>{mobileLabel}</Animated.Text>
          <BottomSheetTextInput
            style={[styles.mobileInput, mobileStyle]}
            value={mobileValue}
            onChangeText={onMobileChange}
            placeholder={isMobileFocused ? mobilePlaceholder : ''}
            placeholderTextColor={colors.ON_SURFACE_VARIANT}
            keyboardType="phone-pad"
            onFocus={() => setIsMobileFocused(true)}
            onBlur={() => setIsMobileFocused(false)}
          />
        </ThemedView>
      </ThemedView>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </ThemedView>
  );
};

const createFloatingLabelPhoneInputStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      marginBottom: SPACE.VERTICAL.LIST_SPACING,
    },
    phoneNumberContainer: {
      flexDirection: 'row',
      gap: SPACE.HORIZONTAL.CONTAINER_SPACING,
    },
    prefixWrapper: {
      position: 'relative',
      width: '30%',
    },
    mobileWrapper: {
      position: 'relative',
      flex: 1,
    },
    prefixInput: {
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
      width: '100%',
    },
    prefixInputDisabled: {
      backgroundColor: colors.SURFACE_VARIANT,
      borderColor: colors.OUTLINE,
      color: colors.ON_SURFACE_VARIANT,
    },
    mobileInput: {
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
      width: '100%',
    },
    errorText: {
      fontSize: FONT.Size_02_Weight_400.fontSize,
      fontFamily: FONT.Size_02_Weight_400.fontFamily,
      fontWeight: FONT.Size_02_Weight_400.fontWeight,
      color: colors.ERROR50,
      marginTop: HPX(0.5),
    },
  });

export default FloatingLabelPhoneInput;
