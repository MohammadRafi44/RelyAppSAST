import { StyleSheet, I18nManager } from 'react-native';
import {
  _scaleWidth,
  _scaleHeight,
  _scaleFontSize,
  _scaleBorderRadius,
} from '@config/ui_config';
import { ColorScheme } from '@visuals/colors';
import app_fonts from '@visuals/app_fonts';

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
      paddingHorizontal: _scaleWidth(6),
      justifyContent: 'space-between',
      backgroundColor: colors.SURFACE_VARIANT,
    },
    title: {
      marginTop: _scaleHeight(2),
      fontSize: _scaleFontSize(4),
      fontFamily: app_fonts.medium,
      color: colors.ON_SURFACE,
      textAlign: isRTL ? 'right' : 'left',
    },
    subtitle: {
      marginTop: _scaleHeight(1),
      fontSize: _scaleFontSize(2),
      fontFamily: app_fonts.regular,
      color: colors.ON_SURFACE_VARIANT,
      textAlign: isRTL ? 'right' : 'left',
    },
    otpContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: _scaleHeight(3),
    },
    otpWrapper: {
      width: '100%',
      maxWidth: _scaleWidth(80),
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
    },
    otpDigitBox: {
      width: _scaleWidth(12),
      borderRadius: _scaleBorderRadius(1.25),
      backgroundColor: colors.WHITE,
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: _scaleWidth(1.5),
      borderWidth: _scaleWidth(0.4),
      borderColor: colors.OUTLINE,
      textAlign: 'center',
    },
    otpDigitBoxError: {
      borderColor: colors.ERROR0,
    },
    otpDigitText: {
      fontSize: _scaleFontSize(3.5),
      fontFamily: app_fonts.medium,
      // color: colors.ON_SURFACE,
      color: colors.BLACK,
      textAlign: 'center',
      margin: _scaleHeight(0),
    },
    otpDigitTextError: {
      color: colors.ERROR0,
    },
    errorText: {
      marginTop: _scaleHeight(1),
      marginHorizontal: _scaleWidth(1),
      fontSize: _scaleFontSize(1.8),
      fontFamily: app_fonts.regular,
      color: colors.ERROR0,
      textAlign: isRTL ? 'right' : 'left',
    },
    resendText: {
      marginTop: _scaleHeight(1.5),
      marginHorizontal: _scaleWidth(2),
      fontSize: _scaleFontSize(1.8),
      fontFamily: app_fonts.regular,
      color: colors.ON_SURFACE_VARIANT,
      textAlign: isRTL ? 'right' : 'left',
    },
    resendButton: {
      marginTop: _scaleHeight(1.5),
      borderWidth: _scaleWidth(0.6),
      borderColor: colors.PRIMARY,
      borderRadius: _scaleBorderRadius(10),
      alignSelf: 'center',
      alignItems: 'center',
      justifyContent: 'center',
      width: _scaleWidth(90),
      paddingVertical: _scaleHeight(0.5),
      backgroundColor: 'transparent',
    },
    resendButtonText: {
      fontSize: _scaleFontSize(2),
      fontFamily: app_fonts.medium,
      color: colors.PRIMARY,
    },
    button: {
      marginHorizontal: _scaleWidth(1),
      marginVertical: _scaleHeight(3),
      alignItems: 'center',
    },
    link: {
      textDecorationLine: 'underline',
      fontSize: _scaleFontSize(1.8),
      fontFamily: app_fonts.regular,
      color: colors.PRIMARY,
    },
  });
