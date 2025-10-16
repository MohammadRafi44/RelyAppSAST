import { _fontPX, HPX, WPX } from '@config/ui_config';
import { SPACE } from '@utils/designConstants';
import { ColorScheme } from '@visuals/colors';
import { StyleSheet } from 'react-native';

export const createPolicySheetStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    bottomSheetBackgroundStyle: {
      backgroundColor: colors.BACKGROUND,
    },
    handleIndicatorStyles: {
      backgroundColor: colors.OUTLINE,
      width: '15%',
    },
    header: {
      flexDirection: 'row',
      width: '100%',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      marginBottom: SPACE.VERTICAL.CONTAINER_SPACING,
    },
    handleStyle: {
      backgroundColor: colors.BACKGROUND,
    },
    sheetTitle: {
      flex: 1,
      textAlign: 'center',
    },
    scrollContainer: {
      paddingBottom: SPACE.VERTICAL.CONTAINER_SPACING,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
    },
    heading: {
      marginBottom: SPACE.VERTICAL.LIST_SPACING,
    },
    paragraph: {
      marginBottom: SPACE.VERTICAL.LIST_SPACING,
    },
    sectionTitle: {
      marginTop: SPACE.VERTICAL.LIST_SPACING,
      marginBottom: SPACE.VERTICAL.LIST_SPACING,
    },
    listContainer: {
      marginTop: SPACE.VERTICAL.LIST_SPACING,
    },
    bulletRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: SPACE.VERTICAL.LIST_SPACING,
    },
    bullet: {
      fontSize: _fontPX(16),
      marginRight: SPACE.HORIZONTAL.CONTAINER_SPACING,
    },
    bulletText: {
      flex: 1,
    },
    loadingContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: HPX(15),
      paddingHorizontal: WPX(16),
      marginVertical: HPX(8),
      marginBottom: HPX(48)
    
    },
    loadingText: {
      marginLeft: WPX(12),
      fontSize: WPX(14),
      color: colors.ON_SURFACE_VARIANT,
    },
    errorContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 24,
    },
    errorText: {
      color: colors.ERROR,
      textAlign: 'center',
    },
  });
