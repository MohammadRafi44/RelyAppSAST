import { HPX } from '@core/config/ui_config';
import { ColorScheme } from '@core/visuals/colors';
import { SPACE } from '@utils/designConstants';
import { StyleSheet } from 'react-native';

export const createUploadDocumentStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      paddingTop: HPX(24),
    },
    tipsContainer: {
      marginVertical: HPX(10),
    },
    tipsTitle: {
      marginTop: HPX(20),
    },
    tipItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
    },
    tipText: {
      flex: 1,
      lineHeight: 22,
      color: colors.GRAY,
    },
    button: {
      marginHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
    },
  });
