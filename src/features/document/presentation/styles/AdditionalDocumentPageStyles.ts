import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import { HPX, WPX, _fontPX } from '@core/config/ui_config';
import app_fonts from '@core/visuals/app_fonts';
import { SPACE } from '@utils/designConstants';

export const createAdditionalDocumentPageStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    content: {
      flexGrow: 1,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      marginTop: SPACE.VERTICAL.CONTAINER_SPACING,
      paddingBottom: HPX(12), // Extra padding for fixed buttons
    },
    mainContent: {
      flex: 1,
    },
    titleSection: {
      marginTop: HPX(8),
      marginBottom: HPX(6),
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
    },
    title: {
      textAlign: isRTL ? 'right' : 'left',
      marginBottom: HPX(16),
    },
    tipsSection: {
      marginVertical: HPX(16),
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
    },
    tipsTitle: {
      textAlign: isRTL ? 'right' : 'left',
      marginBottom: HPX(3),
    },
    tipsList: {
      marginVertical: HPX(8),
    },
    tipItem: {
      textAlign: isRTL ? 'right' : 'left',
      marginVertical: HPX(4),
      opacity: 0.8,
      lineHeight: _fontPX(20),
    },
    previewSection: {
      marginTop: HPX(6),
      marginBottom: HPX(4),
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      paddingVertical: HPX(3),
      backgroundColor: colors.SURFACE_VARIANT,
      borderRadius: WPX(2),
    },
    previewTitle: {
      textAlign: isRTL ? 'right' : 'left',
      marginBottom: HPX(1),
      fontSize: _fontPX(2.0),
      fontFamily: app_fonts.medium,
    },
    previewSubtitle: {
      textAlign: isRTL ? 'right' : 'left',
      fontFamily: app_fonts.regular,
      opacity: 0.7,
    },
    actionButtonsContainer: {
      marginVertical: HPX(8),
      zIndex: -1,
    },
    uploadButton: {
      width: '100%',
      marginBottom: HPX(18),
    },
    uploadButtonText: {
      fontSize: _fontPX(16),
    },
    processingButton: {
      opacity: 0.6,
    },
    finishButton: {
      width: '100%',
      paddingVertical: HPX(2),
      alignItems: 'center',
      justifyContent: 'center',
    },
    finishButtonText: {
      fontFamily: app_fonts.medium,
      color: colors.PRIMARY,
    },
  });
