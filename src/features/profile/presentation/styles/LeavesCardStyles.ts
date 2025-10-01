import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import {
  _scaleWidth,
  _scaleHeight,
  _scaleFontSize,
  _scaleBorderRadius,
} from '@core/config/ui_config';
import app_fonts from '@visuals/app_fonts';

export const createLeavesCardStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.BACKGROUND,
      borderRadius: _scaleBorderRadius(2),
      padding: _scaleWidth(4),
      marginHorizontal: _scaleWidth(4),
      marginBottom: _scaleHeight(2),
      shadowColor: colors.SHADOW,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    cardHeader: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      marginBottom: _scaleHeight(2),
    },
    cardTitle: {
      fontSize: _scaleFontSize(2),
      fontFamily: app_fonts.medium,
    },
    horizontalDivider: {
      height: 1,
      backgroundColor: colors.OUTLINE,
      marginVertical: _scaleHeight(1.5), // spacing above/below
      width: '100%',
    },
    summaryContainer: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
    },
    statItem: {
      alignItems: 'flex-end',
      flexDirection: 'row',
      columnGap: _scaleWidth(1),
      flex: 1,
    },
    statNumber: {
      fontSize: _scaleFontSize(4),
      fontFamily: app_fonts.bold,
      color: colors.TEAL0,
    },
    statNumberPending: { color: colors.WARNING0 },
    statLabel: {
      fontSize: _scaleFontSize(1.6),
      fontFamily: app_fonts.medium,
      marginBottom: _scaleHeight(0.7),
    },
    divider: {
      width: 1,
      height: _scaleHeight(4),
      backgroundColor: colors.OUTLINE,
      marginHorizontal: _scaleWidth(2),
    },
    progressSection: {
      alignItems: 'center',
    },
    progressContainer: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
    },
    progressCircle: {
      width: _scaleWidth(12), // smaller
      height: _scaleWidth(12),
      borderRadius: _scaleWidth(6),
      borderWidth: 3,
      borderColor: colors.OUTLINE,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: isRTL ? 0 : _scaleWidth(4),
      marginLeft: isRTL ? _scaleWidth(4) : 0,
      position: 'relative',
    },
    progressInner: {
      width: _scaleWidth(10), // smaller inner circle
      height: _scaleWidth(10),
      borderRadius: _scaleWidth(5),
      backgroundColor: colors.BACKGROUND,
      justifyContent: 'center',
      alignItems: 'center',
    },
    progressText: {
      fontSize: _scaleFontSize(2), // smaller text
      fontFamily: app_fonts.medium,
    },
    progressArc: {
      position: 'absolute',
      width: _scaleWidth(12), // scaled down arc
      height: _scaleWidth(12),
      borderRadius: _scaleWidth(6),
      borderWidth: 3,
      borderColor: colors.PROGRESS_COLOR,
      borderTopColor: 'transparent',
      borderRightColor: 'transparent',
    },
    progressTextContainer: {
      flexDirection:isRTL?'row-reverse':'row',
    },
    progressDescription: {
      fontSize: _scaleFontSize(1.6),
      color: colors.ON_SURFACE_VARIANT,
      textAlign: isRTL ? 'right' : 'left',
    },
    daysOffText:{
      fontFamily:app_fonts.medium,
      color:colors.ON_BACKGROUND
    }
  });
