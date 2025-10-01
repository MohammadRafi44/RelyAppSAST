import { StyleSheet } from 'react-native';
import {
  _scaleWidth,
  _scaleHeight,
  _scaleFontSize,
  _scaleBorderRadius,
  isPortrait,
} from '@config/ui_config';
import { ColorScheme } from '@visuals/colors';
import app_fonts from '@visuals/app_fonts';

export const createPolicySheetStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
) =>
  StyleSheet.create({
    content: {
      flex: 1,
      paddingHorizontal: _scaleWidth(4),
      paddingVertical: _scaleHeight(2),
    },
    bottomSheetBackgroundStyle:{
        backgroundColor:colors.BACKGROUND
    },
    handleIndicatorStyles:{
        backgroundColor:colors.OUTLINE,
        width:'15%'
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: _scaleWidth(4),
      marginBottom: _scaleHeight(3),
    },
    handleStyle:{
        backgroundColor:colors.BACKGROUND
    },
    sheetTitle: {
      fontSize: _scaleFontSize(2),
      fontFamily: app_fonts.regular,
    },
    scrollContainer: {
      paddingBottom: _scaleHeight(4),
      paddingHorizontal: _scaleWidth(2),
    },
    heading: {
      fontSize: _scaleFontSize(2.8),
      fontFamily: app_fonts.bold,
      marginBottom: _scaleHeight(1),
    },
    paragraph: {
      fontSize: _scaleFontSize(1.8),
      marginBottom: _scaleHeight(1.5),
      fontFamily: app_fonts.regular,
    },
    sectionTitle: {
      fontSize: _scaleFontSize(2.4),
      fontFamily: app_fonts.bold,
      marginTop: _scaleHeight(2),
      marginBottom: _scaleHeight(1),
    },
    listContainer: {
      marginTop: _scaleHeight(1),
    },
    bulletRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: _scaleHeight(1),
    },
    bullet: {
      fontSize: _scaleFontSize(2),
      marginRight: _scaleWidth(2),
    },
    bulletText: {
      flex: 1,
      fontSize: _scaleFontSize(1.8),
      fontFamily: app_fonts.regular,
    },
    iconSize: {
      fontSize: _scaleFontSize(4),
    },
  });
