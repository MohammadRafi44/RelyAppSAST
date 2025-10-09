import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import {
  _scaleWidth,
  _scaleHeight,
  _scaleFontSize,
  _scaleBorderRadius,
  _fontPX,
} from '@core/config/ui_config';
import { SPACE } from '@core/utils/designConstants';
import app_fonts from '@core/visuals/app_fonts';

export const createSalaryCertificateStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    scrollView: {
      flex: 1,
    },
    scrollContainer: {
      flex: 1,
      backgroundColor: colors.SURFACE_VARIANT,
    },
    content: {
      paddingHorizontal: _scaleWidth(4),
      paddingTop: _scaleHeight(2),
      flexGrow: 1,
    },
    emptyStateContainer: {
      paddingVertical: _scaleHeight(5),
      marginVertical: _scaleHeight(4),
      backgroundColor: colors.WHITE,
      borderRadius: _scaleBorderRadius(2),
      paddingHorizontal: _scaleWidth(4),
    },
    emptyStateText: {
      fontSize: _scaleFontSize(2),
      fontFamily: app_fonts.regular,
      textAlign: 'center',
      lineHeight: _scaleFontSize(3),
    },
    bottomButtonContainer: {
      paddingHorizontal: _scaleWidth(4),
      paddingVertical: _scaleHeight(3),
      backgroundColor: colors.SURFACE_VARIANT,
    },
    generateButton: {
      width: '100%',
    },
    generateButtonContainer: {
      marginBottom: _scaleHeight(4),
      marginHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING, // 16px horizontal margin around the button
    },
    plusIconContainer: {
      width: 24,
      height: 24,
      borderRadius: 12, // Makes it circular
      borderWidth: 1,
      borderColor: colors.ON_PRIMARY,
      justifyContent: 'center',
      alignItems: 'center',
    },
    // Bottom Sheet Styles
    bottomSheetBackground: {
      backgroundColor: colors.SURFACE,
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
    },
    handleIndicator: {
      backgroundColor: colors.OUTLINE,
      width: 40,
      height: 4,
    },
    bottomSheetContainer: {
      flex: 1,
    },
    bottomSheetContent: {
      flex: 1,
      paddingHorizontal: _scaleWidth(20),
      paddingBottom: _scaleHeight(20),
    },
    bottomSheetHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: _scaleHeight(16),
    },
    dragHandle: {
      width: 40,
      height: 4,
      backgroundColor: colors.OUTLINE,
      borderRadius: 2,
    },
    closeIcon: {
      padding: 4,
    },
    bottomSheetTitle: {
      fontSize: _scaleFontSize(3),
      fontFamily: app_fonts.medium,
      color: colors.ON_SURFACE,
      marginBottom: _scaleHeight(24),
      textAlign: 'left',
    },
    inputField: {
      marginBottom: _scaleHeight(32),
    },
    bottomSheetButton: {
      marginTop: 'auto',
    },
    // FileItem Styles
    filesSection: {
      marginVertical: _scaleHeight(2),
    },
    fileItem: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: _scaleHeight(1.5),
      paddingHorizontal: _scaleWidth(2),
      marginVertical: _scaleHeight(0.5),
      backgroundColor: colors.ON_PRIMARY,
      borderWidth: 1,
      borderColor: colors.OUTLINE,
    },
    fileInfo: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: _scaleWidth(2),
      backgroundColor: colors.ON_PRIMARY,
    },
    fileIcon: {
      width: _scaleWidth(8),
      height: _scaleWidth(8),
      borderRadius: _scaleBorderRadius(1),
      backgroundColor: colors.SURFACE_VARIANT,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: _scaleWidth(4),
      marginLeft: _scaleWidth(3),
    },
    textColumn: {
      flex: 1,
      flexDirection: 'column',
      backgroundColor: colors.ON_PRIMARY,
      justifyContent: 'center',
      alignItems: 'flex-start',
    },
    fileName: {
      fontSize: _scaleFontSize(2),
      fontFamily: app_fonts.regular,
      color: colors.ON_SURFACE,
    },
    fileDate: {
      fontSize: _scaleFontSize(1.5),
      fontFamily: app_fonts.regular,
      color: colors.ON_SURFACE_VARIANT,
      marginBottom: _scaleHeight(0.25),
    },
    fileDescription: {
      fontSize: _scaleFontSize(1.5),
      fontFamily: app_fonts.regular,
      color: colors.ON_SURFACE_VARIANT,
      marginTop: _scaleHeight(0.5),
    },
    downloadButton: {
      width: _scaleWidth(8),
      height: _scaleWidth(8),
      borderRadius: _scaleBorderRadius(1),
      justifyContent: 'center',
      alignItems: 'center',
    },
    // Loading screen styles (same as DocumentDetailsScreen)
    skeletonContainer: {
      flex: 1,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      marginTop: _scaleHeight(1),
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: _scaleWidth(6),
      paddingVertical: _scaleHeight(8),
    },
    loadingIndicator: {
      marginBottom: _scaleHeight(3),
    },
    loadingTitle: {
      fontSize: _scaleFontSize(2.4),
      fontFamily: app_fonts.medium,
      textAlign: 'center',
      marginBottom: _scaleHeight(1),
    },
    loadingSubtitle: {
      fontSize: _scaleFontSize(1.8),
      fontFamily: app_fonts.regular,
      textAlign: 'center',
      opacity: 0.7,
    },
  });
