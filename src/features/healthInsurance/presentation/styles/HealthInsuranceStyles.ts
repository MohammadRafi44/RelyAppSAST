import {
  _scaleBorderRadius,
  _scaleFontSize,
  _scaleHeight,
  _scaleWidth,
} from '@core/config/ui_config';
import { ColorScheme } from '@core/visuals/colors';
import app_fonts from '@visuals/app_fonts';
import { StyleSheet } from 'react-native';

export const createHealthInsuranceStyles = (
  colors: ColorScheme,
  isRTL: boolean,
) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.SURFACE_VARIANT,
    },

    scrollView: {
      flex: 1,
      backgroundColor: colors.SURFACE_VARIANT,
    },

    scrollContent: {
      paddingHorizontal: _scaleWidth(4),
      paddingTop: _scaleHeight(2),
    },

    cardContainer: {
      marginBottom: _scaleHeight(2),
    },

    buttonContainer: {
      paddingHorizontal: _scaleWidth(4),
      paddingBottom: _scaleHeight(2),
    },

    buttonIconSize:{
      fontSize: _scaleBorderRadius(2.5)
    },

    titleContainer: {
      marginTop:_scaleHeight(3),
      paddingHorizontal: _scaleWidth(4),
      paddingBottom: _scaleHeight(2),
    },

    title: {
      fontSize: _scaleFontSize(3),
      fontFamily: app_fonts.medium,
      color: colors.ON_BACKGROUND,
      marginBottom: _scaleHeight(0.5),
      textAlign: isRTL ? 'right' : 'left',
    },

    subtitle: {
      fontSize: _scaleFontSize(1.6),
      fontFamily: app_fonts.regular,
      color: colors.ON_SURFACE_VARIANT,
      textAlign: isRTL ? 'right' : 'left',
      lineHeight: _scaleFontSize(2.2),
    },
  });
};
