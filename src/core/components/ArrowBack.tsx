import { _scaleFontSize } from '@config/ui_config';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { goBack } from '@routes/navigation_handler';
import { ColorScheme } from '@visuals/colors';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { ThemedView } from '@component/ThemedView';

const ArrowBack = () => {
  const { isRTL } = useAppLocalization();
  const { colors } = useAppTheme();
  const styles = createArrowBackStylesStyleSheet(colors, isRTL);
  return (
    <ThemedView style={styles.header} overrideTheme>
      <TouchableOpacity onPress={() => goBack()}>
        <Icon
          name={isRTL ? 'arrow-forward' : 'arrow-back'}
          size={styles.iconSize.fontSize}
          color={colors.ON_BACKGROUND}
        />
      </TouchableOpacity>
    </ThemedView>
  );
};

export default ArrowBack;

export const createArrowBackStylesStyleSheet = (
  colors: ColorScheme,
  isRTL: boolean = false,
) =>
  StyleSheet.create({
    header: {
      alignItems: isRTL ? 'flex-end' : 'flex-start',
    },
    iconSize: {
      fontSize: _scaleFontSize(4),
    },
  });
