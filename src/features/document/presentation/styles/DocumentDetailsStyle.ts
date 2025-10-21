import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import {
  _scaleWidth,
  _scaleHeight,
  _scaleFontSize,
  _scaleBorderRadius,
  HPX,
} from '@core/config/ui_config';
import app_fonts from '@core/visuals/app_fonts';
import { SPACE } from '@utils/designConstants';

export const createDocumentDetailsStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
  isDark: boolean = false,
) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    skeletonContainer: {
      flex: 1,
      paddingHorizontal: _scaleWidth(4),
      marginTop: SPACE.VERTICAL.CONTAINER_SPACING,
      marginBottom: HPX(15),
    },
    content: {
      flexGrow: 1,
      paddingHorizontal: _scaleWidth(4),
      paddingTop: SPACE.VERTICAL.CONTAINER_SPACING,
      marginBottom: HPX(15),
    },
    filesSection: {
      marginTop: _scaleHeight(4),
    },
    fileItem: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: '#FFFFFF',

      paddingHorizontal: _scaleWidth(4),
      paddingVertical: _scaleHeight(1),
      marginBottom: _scaleHeight(1.5),
      borderWidth: 1,
      borderColor: colors.OUTLINE,
    },
    fileInfo: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      backgroundColor: '#FFFFFF',
      alignItems: 'center',
      flex: 1,
    },
    textColumn: {
      flex: 1,
      flexDirection: 'column',
      backgroundColor: '#FFFFFF',
      justifyContent: 'center',
      alignItems: 'flex-start',
    },
    fileIcon: {
      width: _scaleWidth(10),
      height: _scaleWidth(10),
      borderRadius: _scaleWidth(5),
      backgroundColor: isDark ? colors.WHITE : colors.SURFACE_CONTAINER,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: isRTL ? 0 : _scaleWidth(3),
      marginLeft: isRTL ? _scaleWidth(3) : 0,
    },
    fileIconSize: {
      width: _scaleWidth(5),
      height: _scaleWidth(5),
    },
    fileName: {
      fontSize: _scaleFontSize(2),
      fontFamily: app_fonts.medium,
      flex: 1,
      textAlign: isRTL ? 'right' : 'left',
      color: colors.ON_SURFACE,
    },
    fileDate: {
      fontSize: _scaleFontSize(1.5),
      fontFamily: app_fonts.regular,
      color: colors.ON_SURFACE_VARIANT,
      marginBottom: _scaleHeight(0.25),
      textAlign: isRTL ? 'right' : 'left',
    },
    downloadButton: {
      padding: _scaleWidth(2),
      backgroundColor: 'transparent',
    },
    downloadIcon: {
      width: _scaleWidth(5),
      height: _scaleWidth(5),
      color: colors.PRIMARY,
    },
    detailsSection: {
      marginTop: _scaleHeight(6),
    },
    collectButtonSection: {
      marginTop: _scaleHeight(3),
      marginBottom: _scaleHeight(2),
    },
    sectionTitle: {
      fontSize: _scaleFontSize(2.2),
      fontFamily: app_fonts.medium,
      marginBottom: _scaleHeight(2),
      color: colors.ON_SURFACE_VARIANT,
    },
    detailsCard: {
      backgroundColor: colors.SURFACE,
      borderRadius: _scaleBorderRadius(2),
      paddingHorizontal: _scaleWidth(4),
      paddingVertical: _scaleHeight(2),
      borderWidth: 1,
      borderColor: colors.OUTLINE,
    },
    detailRow: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: _scaleHeight(1.5),
      borderBottomWidth: 1,
      borderBottomColor: colors.OUTLINE_VARIANT,
    },
    lastDetailRow: {
      borderBottomWidth: 0,
    },
    detailLabel: {
      fontSize: _scaleFontSize(1.8),
      fontFamily: app_fonts.regular,
      flex: 1,
    },
    detailValue: {
      fontSize: _scaleFontSize(1.8),
      fontFamily: app_fonts.medium,
      textAlign: isRTL ? 'left' : 'right',
      flex: 1,
    },
    // ✅ New styles for real API data
    recordSection: {
      marginBottom: _scaleHeight(2),
      paddingBottom: _scaleHeight(2),
      borderBottomWidth: 1,
      borderBottomColor: colors.OUTLINE_VARIANT,
    },
    recordTitle: {
      fontSize: _scaleFontSize(2.2),
      fontFamily: app_fonts.medium,
      marginBottom: _scaleHeight(1.5),
      color: colors.PRIMARY,
    },
    recordHeader: {
      fontSize: _scaleFontSize(2.4),
      fontFamily: app_fonts.bold,
      marginBottom: _scaleHeight(2),
      color: colors.PRIMARY,
      textAlign: 'center',
    },
    fileDescription: {
      fontSize: _scaleFontSize(1.6),
      fontFamily: app_fonts.regular,
      marginTop: _scaleHeight(0.5),
      opacity: 0.7,
    },
    // ✅ Error and empty state styles
    errorText: {
      fontSize: _scaleFontSize(1.8),
      fontFamily: app_fonts.regular,
      marginTop: _scaleHeight(1),
      textAlign: 'center',
    },
    emptyText: {
      fontSize: _scaleFontSize(1.8),
      fontFamily: app_fonts.regular,
      marginTop: _scaleHeight(1),
      textAlign: 'center',
      opacity: 0.7,
    },
    // ✅ Loading screen styles
    errorContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: _scaleWidth(6),
      paddingVertical: _scaleHeight(8),
      backgroundColor: colors.BACKGROUND,
      marginTop: HPX(10),
      borderRadius: _scaleBorderRadius(2),
      borderWidth: 1,
      borderColor: colors.OUTLINE,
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
    updateButtonContainer: {
      paddingVertical: HPX(3),
      flex: 1,
      justifyContent: 'flex-end',
    },
    updateButton: {
      width: '100%',
    },
  });
