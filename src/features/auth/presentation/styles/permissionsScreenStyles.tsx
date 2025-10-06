import { StyleSheet, I18nManager } from 'react-native';
import {
  _scaleWidth,
  _scaleHeight,
  _scaleFontSize,
  _scaleBorderRadius,
} from '@config/ui_config';
import { ColorScheme } from '@visuals/colors';
import app_fonts from '@visuals/app_fonts';

export const createPermissionsScreenStyles = (
  colors: ColorScheme,
  isRTL: boolean = I18nManager.isRTL,
  isDark: boolean = false,
) => {
  const IconSize = _scaleWidth(8); // ~42px

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: _scaleWidth(6),
      backgroundColor: colors.SURFACE_VARIANT,
    },

    headerTitle: {
      fontFamily: app_fonts.bold,
      fontSize: _scaleFontSize(3.8), // ~22
      textAlign: isRTL ? 'right' : 'left',
      marginTop: _scaleHeight(1.5),
      marginBottom: _scaleHeight(3),
    },

    card: {
      overflow: 'hidden',
      borderRadius: _scaleBorderRadius(2),
      borderWidth: 1,
      borderColor: colors.OUTLINE,
      backgroundColor: colors.BACKGROUND,
    },

    listItem: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
      padding: _scaleWidth(5), // ~16
      backgroundColor: colors.BACKGROUND,
    },

    listItemBorder: {
      borderBottomWidth: 1,
      borderBottomColor: colors.BORDER_OUTLINE,
    },

    iconBg: {
      width: _scaleHeight(5),
      height: _scaleHeight(5),
      borderRadius: _scaleBorderRadius(5),
      backgroundColor: isDark ? colors.ON_BACKGROUND : colors.SURFACE_CONTAINER,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: isRTL ? 0 : _scaleWidth(2),
      marginLeft: isRTL ? _scaleWidth(2) : 0,
    },

    texts: {
      flex: 1,
      alignItems: isRTL ? 'flex-end' : 'flex-start',
      backgroundColor: 'transparent',
    },

    itemTitle: {
      fontFamily: app_fonts.medium,
      fontSize: _scaleFontSize(2.2), // ~16
      marginBottom: _scaleHeight(0.5),
      textAlign: isRTL ? 'right' : 'left',
    },

    itemSubtitle: {
      fontFamily: app_fonts.regular,
      fontSize: _scaleFontSize(1.7), // ~14
      textAlign: isRTL ? 'right' : 'left',
    },

    bottomButton: {
      marginVertical: _scaleHeight(3),
      alignItems: 'center',
    },
  });

  return { styles, IconSize };
};
