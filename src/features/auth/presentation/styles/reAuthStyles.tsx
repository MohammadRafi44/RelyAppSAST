import { HPX, WPX } from '@config/ui_config';
import { ColorScheme } from '@visuals/colors';
import { StyleSheet } from 'react-native';

export const createReAuthStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
) =>
  StyleSheet.create({
    profileSection: {
      alignItems: 'center',
      marginBottom: HPX(16),
      marginTop: HPX(79.5),
    },
    profileImage: {
      width: WPX(80),
      height: WPX(80),
      borderRadius: WPX(40),
      borderWidth: 1,
      borderColor: colors.OUTLINE,
    },
    username: {
      marginTop: HPX(16),
      marginBottom: HPX(16.5),
      textAlign: 'center',
      color: colors.ON_BACKGROUND,
    },
    bottomSection: {
      gap: HPX(16),
    },
    loginWithDifferentContainer: {
      alignItems: 'center',
    },
    loginWithDifferentText: {
      color: colors.PRIMARY,
    },
  });
