import { HPX } from '@core/config/ui_config';
import { ColorScheme } from '@core/visuals/colors';
import { SPACE } from '@utils/designConstants';
import { StyleSheet } from 'react-native';

export const createUploadDocumentStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    container: {
      flexGrow: 1,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      paddingVertical: 40,
    },
    tipsTitle: {
      marginBottom: HPX(8),
    },
    tipItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
    },
    tipText: {
      flex: 1,
      lineHeight: 22,
    },
    button: {
      marginHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
    },
  });
