import { HPX, WPX } from '@core/config/ui_config';
import { ColorScheme } from '@core/visuals/colors';
import { SPACE } from '@utils/designConstants';
import { Dimensions, StyleSheet } from 'react-native';

export const createDocumentStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      paddingTop: HPX(24),
    },
    separator: {
      height: HPX(22),
    },
    titleStyle: {
      marginBottom: HPX(12),
      textAlign: 'left',
    },
    warningBox: {
      height: HPX(84),
      borderWidth: 1,
      borderColor: colors.SURFACE,
      backgroundColor: colors.WHITE,
      borderRadius: WPX(10),
      padding: WPX(12),
      marginTop: HPX(8),
      alignItems: 'center',
      justifyContent: 'center',
    },
    warningBox2: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      paddingHorizontal: WPX(6),
      alignItems: 'center',
      borderRadius: WPX(12),
      paddingVertical: HPX(10),
      marginVertical: HPX(15),
    },
    warningBox3: {
      borderWidth: 1,
      borderColor: colors.WARNING_BORDER,
      backgroundColor: colors.WARNING_BG,
      paddingVertical: HPX(10),
      marginBottom: HPX(12),
    },
    iconStyle: {
      color: colors.WARNING_BORDER,
      marginEnd: WPX(12),
    },
    description: {
      width: '80%',
      marginTop: HPX(3),
    },
    iconBg: {
      backgroundColor: colors.SURFACE_CONTAINER,
      height: WPX(42),
      width: WPX(42),
      borderRadius: WPX(20),
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: WPX(16),
    },
    iconConatiner: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    sectionTitle: {
      marginBottom: HPX(8),
      marginTop: HPX(24),
    },
    warningText: {
      textAlign: 'center',
    },
    pdf: {
      flex: 1,
      width: Dimensions.get('window').width * 0.9,
      height: Dimensions.get('window').height * 0.5,
      borderRadius: WPX(10),
      overflow: 'hidden',
    },
    warningHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: WPX(16),
      paddingBottom: HPX(10),
    },
    pdfStyle: {
      flex: 1,
      backgroundColor: colors.GRAY_MODAL,
      alignItems: 'center',
    },
    updateDocumentButton: {
      marginBottom: HPX(16),
    },
  });
