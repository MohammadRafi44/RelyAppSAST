import { HPX, WPX } from '@config/ui_config';
import { SPACE } from '@utils/designConstants';
import { ColorScheme } from '@visuals/colors';
import { FONT } from '@visuals/typography';
import { I18nManager, StyleSheet } from 'react-native';

export const createOtpScreenStyles = (
  colors: ColorScheme,
  isRTL: boolean = I18nManager.isRTL,
) =>
  StyleSheet.create({
    flex1: {
      flex: 1,
      backgroundColor: colors.SURFACE_VARIANT,
    },
    container: {
      flex: 1,
      backgroundColor: colors.SURFACE_VARIANT,
    },
    scrollContent: {
      flexGrow: 1,
    },
    inner: {
      flex: 1,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      paddingVertical: SPACE.VERTICAL.CONTAINER_SPACING,
      justifyContent: 'space-between',
      backgroundColor: colors.SURFACE_VARIANT,
    },
    title: {
      marginTop: SPACE.VERTICAL.CONTAINER_SPACING,
      color: colors.ON_SURFACE,
      textAlign: isRTL ? 'right' : 'left',
    },
    subtitle: {
      marginTop: SPACE.VERTICAL.LIST_SPACING,
      marginBottom: SPACE.VERTICAL.CONTAINER_SPACING,
      color: colors.ON_SURFACE_VARIANT,
      textAlign: isRTL ? 'right' : 'left',
    },
    otpContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      marginVertical: SPACE.VERTICAL.CONTAINER_SPACING,
    },
    otpWrapper: {
      width: '100%',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexDirection: 'row',
    },
    otpDigitBox: {
      width: WPX(40),
      height: HPX(48),
      borderRadius: WPX(10),
      backgroundColor: colors.WHITE,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: colors.OUTLINE,
    },
    otpDigitBoxError: {
      borderColor: colors.ERROR0,
    },
    otpDigitText: {
      fontSize: FONT.Size_06_Weight_500.fontSize,
      fontFamily: FONT.Size_06_Weight_500.fontFamily,
      color: colors.BLACK,
      textAlign: 'center',
    },
    otpDigitTextError: {
      color: colors.ERROR0,
    },
    errorText: {
      marginVertical: SPACE.VERTICAL.LIST_SPACING,
      color: colors.ERROR0,
      textAlign: isRTL ? 'right' : 'left',
    },
    resendText: {
      marginTop: SPACE.VERTICAL.LIST_SPACING,
      color: colors.ON_SURFACE_VARIANT,
      textAlign: isRTL ? 'right' : 'left',
    },
    resendButton: {
      marginTop: SPACE.VERTICAL.CONTAINER_SPACING,
      borderColor: colors.PRIMARY,
      width: '100%',
      alignSelf: 'center',
    },
    resendButtonText: {
      color: colors.PRIMARY,
    },
    button: {},
    link: {
      textDecorationLine: 'underline',
      color: colors.PRIMARY,
    },
  });
