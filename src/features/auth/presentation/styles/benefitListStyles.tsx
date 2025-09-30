import { StyleSheet } from 'react-native';
import {
  _scaleWidth,
  _scaleHeight,
  _scaleFontSize,
  _scaleBorderRadius,
  isPortrait,
} from '@config/ui_config';
import { ColorScheme } from '@visuals/colors';
import app_fonts from '@visuals/app_fonts';

export const createBenefitListStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
) =>
  StyleSheet.create({
    container: { width: '90%', gap: 16, alignSelf: 'center' },
    featureItem: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
      backgroundColor: colors.BACKGROUND,
      paddingVertical: _scaleHeight(2),
      paddingHorizontal: _scaleWidth(4),
      borderRadius: _scaleBorderRadius(1.5),
      width: '100%',
      borderWidth: _scaleWidth(0.4),
      borderColor: colors.SURFACE_VARIANT,
    },
    iconContainer: {
      backgroundColor: colors.SURFACE_CONTAINER,
      padding: _scaleHeight(1),
      borderRadius: _scaleBorderRadius(10),
      marginRight: isRTL ? 0 : _scaleWidth(3), // 3% of screen width
      marginLeft: isRTL ? _scaleWidth(3) : 0, // 3% of screen width
    },
    text: {
      textAlign: isRTL ? 'right' : 'left',
      fontSize: _scaleFontSize(2),
      textAlignVertical: 'center',
      width: '100%',
      flex: 1,
      fontFamily: app_fonts.medium,
    },
    textContainer: {
      width: '60%',
    },
    iconSize: {
      fontSize: isPortrait ? _scaleFontSize(2.5) : _scaleFontSize(2.5),
    },
  });
