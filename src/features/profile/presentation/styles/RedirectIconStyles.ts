import {
  _scaleFontSize,
  _scaleHeight,
  _scaleWidth,
  isPortrait,
} from '@config/ui_config';
import { ColorScheme } from '@visuals/colors';
import { StyleSheet } from 'react-native';

export const createRedirectIconStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
) =>
  StyleSheet.create({
    expandIcon: {
      width: isPortrait ? _scaleHeight(4) : _scaleWidth(4),
      height: isPortrait ? _scaleHeight(4) : _scaleWidth(4),
      borderRadius: isPortrait ? _scaleHeight(2) : _scaleWidth(2),
      backgroundColor: colors.SURFACE_CONTAINER,
      justifyContent: 'center',
      alignItems: 'center',
    },
    redirectIconSize: {
      fontSize: _scaleFontSize(2), // 2% of screen width
    },
  });
