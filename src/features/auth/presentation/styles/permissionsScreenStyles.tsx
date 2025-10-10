import { _scaleWidth, HPX, WPX } from '@config/ui_config';
import { SPACE } from '@utils/designConstants';
import { ColorScheme } from '@visuals/colors';
import { I18nManager, StyleSheet } from 'react-native';

export const createPermissionsScreenStyles = (
  colors: ColorScheme,
  isRTL: boolean = I18nManager.isRTL,
  isDark: boolean = false,
) => {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      paddingVertical: SPACE.VERTICAL.CONTAINER_SPACING,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      backgroundColor: colors.SURFACE_VARIANT,
    },

    headerTitle: {
      textAlign: isRTL ? 'right' : 'left',
      marginTop: SPACE.VERTICAL.CONTAINER_SPACING,
      marginBottom: SPACE.VERTICAL.CONTAINER_SPACING,
    },

    card: {
      overflow: 'hidden',
      borderRadius: WPX(16),
      borderWidth: 1,
      borderColor: colors.OUTLINE,
      backgroundColor: colors.BACKGROUND,
    },

    listItem: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      paddingVertical: SPACE.VERTICAL.CONTAINER_SPACING,
      backgroundColor: colors.BACKGROUND,
    },

    listItemBorder: {
      borderBottomWidth: 1,
      borderBottomColor: colors.BORDER_OUTLINE,
    },

    iconBg: {
      width: HPX(42),
      height: HPX(42),
      borderRadius: HPX(20),
      backgroundColor: isDark ? colors.ON_BACKGROUND : colors.SURFACE_CONTAINER,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: isRTL ? 0 : WPX(12),
      marginLeft: isRTL ? WPX(12) : 0,
    },

    texts: {
      flex: 1,
      alignItems: isRTL ? 'flex-end' : 'flex-start',
      backgroundColor: 'transparent',
    },

    itemTitle: {
      marginBottom: HPX(2),
      textAlign: isRTL ? 'right' : 'left',
    },

    itemSubtitle: {
      textAlign: isRTL ? 'right' : 'left',
    },

    bottomButton: {
      marginVertical: SPACE.VERTICAL.CONTAINER_SPACING,
      alignItems: 'center',
    },
  });

  return { styles };
};
