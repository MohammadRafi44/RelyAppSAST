import {
  _scaleFontSize,
  _scaleHeight,
  _scaleWidth,
  isPortrait,
} from '@core/config/ui_config';
import { ColorScheme } from '@core/visuals/colors';
import app_fonts from '@visuals/app_fonts';
import { StyleSheet } from 'react-native';

export const createProfileEditStyles = (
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
      paddingBottom: _scaleHeight(2),
    },

    profileSection: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
      paddingHorizontal: _scaleWidth(4),
      paddingVertical: _scaleHeight(2),
      marginBottom: _scaleHeight(1),
    },
    profileImage: { width: isPortrait ? _scaleWidth(14) : _scaleWidth(8) },

    profileImageContainer: {
      position: 'relative',
      marginRight: isRTL ? 0 : _scaleWidth(4),
      marginLeft: isRTL ? _scaleWidth(4) : 0,
    },

    editImageButton: {
      position: 'absolute',
      bottom: -2,
      right: isRTL ? 'auto' : -2,
      left: isRTL ? -2 : 'auto',
      width: _scaleWidth(6),
      height: _scaleWidth(6),
      borderRadius: _scaleWidth(3),
      backgroundColor: colors.PRIMARY, // Magenta color
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: colors.BACKGROUND,
    },

    editImageIcon: {
      fontSize: _scaleFontSize(1.2),
    },

    profileInfo: {
      flex: 1,
      alignItems: isRTL ? 'flex-end' : 'flex-start',
    },

    profileName: {
      fontSize: _scaleFontSize(2.5),
      fontFamily: app_fonts.medium,
      color: colors.ON_BACKGROUND,
      marginBottom: _scaleHeight(0.5),
      textAlign: isRTL ? 'right' : 'left',
    },

    profileRole: {
      fontSize: _scaleFontSize(1.8),
      color: colors.ON_SURFACE_VARIANT,
      textAlign: isRTL ? 'right' : 'left',
    },

    sectionContainer: {
      paddingHorizontal: _scaleWidth(4),
      marginBottom: _scaleHeight(2),
    },

    sectionTitle: {
      fontSize: _scaleFontSize(1.8),
      color: colors.ON_SURFACE_VARIANT,
      marginBottom: _scaleHeight(1.5),
      fontFamily: app_fonts.medium,
      textAlign: isRTL ? 'right' : 'left',
    },
    dataCardsIcon:{
      fontSize:_scaleFontSize(2.5) 
    }
  });
};
