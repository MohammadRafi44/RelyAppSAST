import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';

export const createProfileAvatarStyles = (colors: ColorScheme) => StyleSheet.create({
  avatarContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontWeight: 'bold',
    textAlign: 'center',
    textAlignVertical: 'center',
    includeFontPadding: false,
  },
  avatarImage: {
    // Image styles will be applied inline with size
  },
});
