import { StyleSheet } from 'react-native';
import {
  _scaleFontSize,
  _scaleHeight,
  _scaleWidth,
  isPortrait,
} from '@config/ui_config';
import { ColorScheme } from '@visuals/colors';
import app_fonts from '@visuals/app_fonts';

export const createNotificationPermissionsScreenStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
) => {
  const IconSize = isPortrait ? _scaleHeight(15) : _scaleWidth(20);

  return {
    IconSize,
    styles: StyleSheet.create({
      container: {
        flex: 1,
        backgroundColor: colors.BACKGROUND,
        paddingHorizontal: _scaleWidth(6),
        paddingVertical: _scaleHeight(3),
        justifyContent: 'space-between',
      },
      topTint: {
        marginVertical: _scaleHeight(2),
      },
      content: {
        // backgroundColor: colors.SURFACE_VARIANT,
        justifyContent: 'center',
        alignItems: 'center',
      },
      title: {
        fontFamily: app_fonts.bold,
        fontSize: _scaleFontSize(3.8),
        textAlign: 'center',
        marginVertical: _scaleHeight(1),
      },
      subtitle: {
        fontFamily: app_fonts.regular,
        fontSize: _scaleFontSize(2),
        textAlign: 'center',
      },
      bottomButton: {
        marginHorizontal: _scaleWidth(1),
        marginVertical: _scaleHeight(3),
      },
    }),
  };
};
