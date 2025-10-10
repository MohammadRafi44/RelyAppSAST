import {
  _scaleFontSize,
  HPX
} from '@config/ui_config';
import { SPACE } from '@utils/designConstants';
import app_fonts from '@visuals/app_fonts';
import { ColorScheme } from '@visuals/colors';
import { StyleSheet } from 'react-native';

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
      marginTop: HPX(13.96),
      alignSelf: 'center',
    },
    subtitleText: {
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
      width: '80%',
      alignSelf: 'center',
      textAlign: 'center',
      marginVertical: SPACE.VERTICAL.CONTAINER_SPACING,
      fontFamily: app_fonts.regular,
    },
    highlightedText: {
      color: colors.PRIMARY,
      textDecorationLine: 'underline',
    },
    cta: {
      marginHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
    },
  });
