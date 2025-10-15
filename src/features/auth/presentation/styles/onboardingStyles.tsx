import { HPX } from '@config/ui_config';
import { SPACE } from '@utils/designConstants';
import { ColorScheme } from '@visuals/colors';
import { StyleSheet } from 'react-native';

export const createOnboardingStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    content: {
      flexGrow: 1,
      justifyContent: 'space-around',
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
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
    },
    highlightedText: {
      color: colors.PRIMARY,
      textDecorationLine: 'underline',
    },
    cta: {
      marginHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
    },
  });
