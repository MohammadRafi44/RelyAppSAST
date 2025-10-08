import { HPX } from '@core/config/ui_config';
import { ColorScheme } from '@core/visuals/colors';
import { SPACE } from '@utils/designConstants';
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
    inner: {
      flex: 1,
      paddingTop: HPX(16),
    },

    scrollView: {
      flex: 1,
      backgroundColor: colors.SURFACE_VARIANT,
    },

    scrollContent: {
      flexGrow: 1,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
    },

    profileSection: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
      paddingVertical: SPACE.VERTICAL.CONTAINER_SPACING,
      marginBottom: SPACE.VERTICAL.CONTAINER_SPACING,
    },
    profileImage: { width: HPX(56) },

    profileImageContainer: {
      position: 'relative',
      marginRight: isRTL ? 0 : SPACE.HORIZONTAL.SCREEN_SPACING,
      marginLeft: isRTL ? SPACE.HORIZONTAL.SCREEN_SPACING : 0,
    },

    editImageButton: {
      position: 'absolute',
      bottom: -2,
      right: isRTL ? 'auto' : -2,
      left: isRTL ? -2 : 'auto',
      width: HPX(18),
      height: HPX(18),
      borderRadius: HPX(9),
      backgroundColor: colors.PRIMARY,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 2,
      borderColor: colors.BACKGROUND,
    },
    profileInfo: {
      flex: 1,
      alignItems: isRTL ? 'flex-end' : 'flex-start',
    },

    profileName: {
      color: colors.ON_BACKGROUND,
      marginBottom: HPX(4),
      textAlign: isRTL ? 'right' : 'left',
    },
    profileRole: {
      color: colors.ON_SURFACE_VARIANT,
      textAlign: isRTL ? 'right' : 'left',
    },
    sectionContainer: {
      marginBottom: SPACE.VERTICAL.CONTAINER_SPACING,
    },
    sectionTitle: {
      color: colors.ON_SURFACE_VARIANT,
      marginBottom: SPACE.VERTICAL.CONTAINER_SPACING,
      textAlign: isRTL ? 'right' : 'left',
    },
    dataCardsIcon: {
      fontSize: HPX(24),
    },
  });
};
