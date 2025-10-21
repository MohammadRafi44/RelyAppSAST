import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import { HPX, WPX } from '@core/config/ui_config';
import app_fonts from '@core/visuals/app_fonts';
import { SPACE } from '@utils/designConstants';

export const createDocumentReviewStyles = (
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
    pdfViewer: {
      width: '100%',
      height: 500,
      borderRadius: 8,
      backgroundColor: '#f2f2f2',
    },
    questionSection: {
      marginTop: HPX(16),
      marginBottom: HPX(6),
    },
    questionTitle: {
      textAlign: isRTL ? 'right' : 'left',
      marginBottom: HPX(4),
    },
    questionSubtitle: {
      textAlign: isRTL ? 'right' : 'left',
      opacity: 0.8,
      marginVertical: HPX(6),
      color: colors.ON_SURFACE_VARIANT,
    },
    imageSection: {
      borderRadius: WPX(10),
      backgroundColor: 'transparent',
      marginTop: HPX(16),
    },
    documentImage: {
      width: '100%',
      height: HPX(400),
      backgroundColor: colors.BACKGROUND,
    },
    noImageContainer: {
      height: HPX(50),
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.SURFACE_VARIANT,
    },
    noImageText: {
      fontFamily: app_fonts.medium,
    },
    actionButtonsContainer: {
      backgroundColor: colors.SURFACE_VARIANT,
    },
    confirmButton: {
      width: '100%',
      marginBottom: HPX(12),
      backgroundColor: colors.PRIMARY,
    },
    processingButton: {
      opacity: 0.6,
    },
    retakeButton: {
      width: '100%',
      paddingVertical: HPX(2),
      alignItems: 'center',
      justifyContent: 'center',
    },
    retakeButtonText: {
      marginBottom: HPX(15),
      color: colors.PRIMARY,
    },
  });
