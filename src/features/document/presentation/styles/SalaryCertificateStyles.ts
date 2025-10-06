import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import {
  _scaleWidth,
  _scaleHeight,
  _scaleFontSize,
  _scaleBorderRadius,
} from '@core/config/ui_config';
import app_fonts from '@core/visuals/app_fonts';

export const createSalaryCertificateStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    scrollContainer: {
      flex: 1,
      backgroundColor: colors.SURFACE_VARIANT,
    },
    content: {
      paddingHorizontal: _scaleWidth(4),
      paddingTop: _scaleHeight(2),
    },
    emptyStateContainer: {
      paddingVertical: _scaleHeight(5),
      marginVertical: _scaleHeight(4),
      backgroundColor: colors.WHITE,
      borderRadius: _scaleBorderRadius(2),
      paddingHorizontal: _scaleWidth(4),
    },
    emptyStateText: {
      fontSize: _scaleFontSize(2),
      fontFamily: app_fonts.regular,
      textAlign: 'center',
      lineHeight: _scaleFontSize(3),
    },
    bottomButtonContainer: {
      paddingHorizontal: _scaleWidth(4),
      paddingVertical: _scaleHeight(3),
      backgroundColor: colors.SURFACE_VARIANT,
    },
    generateButton: {
      width: '100%',
    },
  });
