import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import app_fonts from '@visuals/app_fonts';

export const createProfileAvatarStyles = (colors: ColorScheme) => StyleSheet.create({
  avatarContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontFamily: app_fonts.medium,
    textAlign: 'center',
    textAlignVertical: 'center',
    includeFontPadding: false,
  },
  avatarImage: {
    // Image styles will be applied inline with size
  },
});
