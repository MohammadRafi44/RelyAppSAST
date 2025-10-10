import {
  _scaleBorderRadius,
  _scaleFontSize,
  _scaleHeight,
  _scaleWidth,
  HPX,
  WPX,
} from '@config/ui_config';
import { SPACE } from '@utils/designConstants';
import app_fonts from '@visuals/app_fonts';
import { ColorScheme } from '@visuals/colors';
import { FONT } from '@visuals/typography';
import { StyleSheet } from 'react-native';

export const createEmployeeIdLoginStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
) =>
  StyleSheet.create({
    scrollContent: {
      flexGrow: 1,
    },
    inner: {
      flex: 1,
      paddingVertical: SPACE.VERTICAL.CONTAINER_SPACING,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      justifyContent: 'space-between',
    },
    title: {
      textAlign: isRTL ? 'right' : 'left',
      marginTop: SPACE.VERTICAL.CONTAINER_SPACING,
      marginVertical: SPACE.VERTICAL.LIST_SPACING
    },
    subtitle: {
      marginBottom: SPACE.VERTICAL.CONTAINER_SPACING,
      textAlign: isRTL ? 'right' : 'left',
    },
    inputWrapper: {
      marginTop: SPACE.VERTICAL.CONTAINER_SPACING,
      borderRadius: WPX(16),
      borderColor: colors.OUTLINE,
      borderWidth: 1,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      alignItems: 'center',
      height: HPX(62),
      marginBottom: SPACE.VERTICAL.LIST_SPACING,
      backgroundColor: colors.BACKGROUND,
      flexDirection: isRTL ? 'row-reverse' : 'row',
    },
    inputFocusedStyles: {
      borderColor: colors.PRIMARY,
      borderWidth: 1,
    },
    errorInputStyles: {
      borderColor: colors.ERROR40,
      borderWidth: 1,
    },
    label: {
      color: colors.ON_SURFACE_VARIANT,
      textAlign: isRTL ? 'right' : 'left',
    },
    labelFocused: { color: colors.PRIMARY },
    labelError: { color: colors.ERROR40 },
    labelFieldContainer: {
      width: '90%',
    },
    input: {
      paddingVertical: 0,
      fontSize: FONT.Size_04_Weight_400.fontSize,
      fontFamily: FONT.Size_04_Weight_400.fontFamily,
      fontWeight: FONT.Size_04_Weight_400.fontWeight,
      color: colors.ON_BACKGROUND,
      textAlign: isRTL ? 'right' : 'left',
    },
    errorText: {
      color: colors.ERROR40,
      marginBottom: SPACE.VERTICAL.LIST_SPACING,
      textAlign: isRTL ? 'right' : 'left',
    },
    link: {
      textDecorationLine: 'underline',
      color: colors.PRIMARY,
    },
  });
