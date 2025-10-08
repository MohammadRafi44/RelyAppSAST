import { HPX, WPX } from '@config/ui_config';
import { SPACE } from '@utils/designConstants';
import { ColorScheme } from '@visuals/colors';
import { FONT } from '@visuals/typography';
import { StyleSheet } from 'react-native';

export const createEmergencyContactsScreenStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    header: {
      paddingBottom: SPACE.VERTICAL.CONTAINER_SPACING,
    },
    titleContainer: {
      paddingTop: SPACE.VERTICAL.CONTAINER_SPACING,
      paddingBottom: SPACE.VERTICAL.CONTAINER_SPACING,
    },
    title: {
      color: colors.ON_BACKGROUND,
      marginBottom: SPACE.VERTICAL.CONTAINER_SPACING,
      textAlign: isRTL ? 'right' : 'left',
      letterSpacing: HPX(1),
    },

    subtitle: {
      color: colors.ON_SURFACE_VARIANT,
      textAlign: isRTL ? 'right' : 'left',
    },
    content: {
      flexGrow: 1,
      backgroundColor: colors.SURFACE_VARIANT,
    },
    contactSection: {
      marginBottom: SPACE.VERTICAL.CONTAINER_SPACING,
    },
    sectionTitle: {
      marginBottom: SPACE.VERTICAL.CONTAINER_SPACING,
      textAlign: isRTL ? 'right' : 'left',
      color: colors.ON_SURFACE_VARIANT,
    },
    noContactText: {
      textAlign: 'center',
      color: colors.ON_SURFACE_VARIANT,
    },
    noContactTextContainer: {
      marginBottom: SPACE.VERTICAL.CONTAINER_SPACING,
      width: '100%',
      height: HPX(84),
      borderRadius: WPX(12),
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.BACKGROUND,
      borderWidth: 1,
      borderColor: colors.OUTLINE,
    },
    spacing: {
      height: SPACE.VERTICAL.CONTAINER_SPACING,
    },
    inner: {
      flex: 1,
      paddingTop: SPACE.VERTICAL.CONTAINER_SPACING,
      backgroundColor: colors.SURFACE_VARIANT,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
    },
    editButton: {
      borderColor: colors.PRIMARY,
      borderWidth: 2,
    },
    editButtonText: {
      color: colors.PRIMARY,
      fontSize: FONT.Size_03_Weight_400.fontSize,
      fontFamily: FONT.Size_03_Weight_400.fontFamily,
      fontWeight: FONT.Size_03_Weight_400.fontWeight,
    },
    contactCard: {
      padding: WPX(10),
      backgroundColor: colors.SURFACE,
      marginBottom: SPACE.VERTICAL.CONTAINER_SPACING,
      width: '100%',
      borderColor: colors.OUTLINE,
      borderWidth: 1,
      borderRadius: WPX(12),
    },
    contactField: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: HPX(13),
      borderBottomWidth: 1,
      borderBottomColor: colors.OUTLINE,
    },
    removeBottomBorder: {
      borderBottomWidth: 0,
    },
    contactLabel: {
      color: colors.ON_SURFACE_VARIANT,
      textAlign: isRTL ? 'right' : 'left',
      flex: 1,
    },
    contactValue: {
      color: colors.ON_BACKGROUND,
      textAlign: isRTL ? 'left' : 'right',
      flex: 1,
    },
  });
