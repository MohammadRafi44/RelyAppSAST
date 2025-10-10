import { HPX, WPX } from '@config/ui_config';
import { SPACE } from '@utils/designConstants';
import { ColorScheme } from '@visuals/colors';
import { StyleSheet } from 'react-native';

export const createNotificationPermissionsScreenStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
) => {
  const IconSize = {
    width: WPX(99.03),
    height: HPX(135.51),
  };

  return {
    IconSize,
    styles: StyleSheet.create({
      container: {
        flex: 1,
        backgroundColor: colors.BACKGROUND,
        paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
        paddingVertical: SPACE.VERTICAL.CONTAINER_SPACING,
        justifyContent: 'space-between',
      },
      content: {
        justifyContent: 'center',
        alignItems: 'center',
      },
      title: {
        textAlign: 'center',
        marginVertical: SPACE.VERTICAL.CONTAINER_SPACING,
      },
      subtitle: {
        marginBottom: SPACE.VERTICAL.CONTAINER_SPACING,
        textAlign: 'center',
      },
      bottomButton: {
        marginVertical: SPACE.VERTICAL.CONTAINER_SPACING,
      },
    }),
  };
};
