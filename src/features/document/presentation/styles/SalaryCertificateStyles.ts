import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import {
  _scaleWidth,
  _scaleHeight,
  _scaleFontSize,
  _scaleBorderRadius,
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
    generateButtonContainer: {
      marginBottom: _scaleHeight(4),
      marginHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING, // 16px horizontal margin around the button
    },
    plusIconContainer: {
      width: 24,
      height: 24,
      borderRadius: 12, // Makes it circular
      borderWidth: 1,
      borderColor: '#FFFFFF',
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
  });
