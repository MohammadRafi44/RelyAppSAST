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

export const createOnboardingStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    content: {
      flexGrow: 1,
      justifyContent: 'space-around',
    },
    titleBlock: {
      alignItems: 'center',
      justifyContent: 'center',
      flex: 1,
      backgroundColor: 'transparent',
    },
    titleText: {
      fontFamily: app_fonts.regular,
      marginTop: _scaleHeight(1),
      fontSize: _scaleFontSize(4),
      alignSelf: 'center',
    },
    subtitleText: {
      fontSize: _scaleFontSize(4),
      fontFamily: app_fonts.medium,
      includeFontPadding: false,
      alignSelf: 'center',
    },
    benefitsBlock: {
      flex: 1.5,
      justifyContent: 'center',
    },
    footerBlock: {
      flex: 1,
      justifyContent: 'center',
    },
    disclaimerText: {
      fontSize: _scaleFontSize(1.8),
      width: '80%',
      alignSelf: 'center',
      textAlign: 'center',
      marginVertical: _scaleHeight(3),
      fontFamily: app_fonts.regular,
    },
    highlightedText: {
      color: colors.PRIMARY,
      fontSize: _scaleFontSize(1.8),
      textDecorationLine: 'underline',
    },
    cta: {
      // width: '90%',
      // alignSelf: 'center',
      marginHorizontal: _scaleWidth(4),
    },
    iconSize: {
      fontSize: _scaleFontSize(8),
    },
  });
