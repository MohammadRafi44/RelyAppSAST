import { Dimensions, StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import { _scaleWidth, _scaleHeight } from '@core/config/ui_config';
const { width } = Dimensions.get('window');
const cardWidth = width / 2 - 30;
export const createDocumentStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    content: {
      paddingHorizontal: _scaleWidth(4),
      paddingTop: _scaleHeight(2),
      paddingBottom: 40,
    },
    header: {
      fontSize: 22,
      fontWeight: '600',
      marginBottom: 20,
      color: '#000',
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: '600',
      marginBottom: 12,
      marginTop: 16,
      color: '#444',
    },
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
    },
    card: {
      width: cardWidth,
      backgroundColor: '#FFF',
      borderRadius: 12,
      paddingVertical: 20,
      paddingHorizontal: 12,
      marginBottom: 16,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 3,
      elevation: 2,
    },
    icon: {
      fontSize: 28,
      marginBottom: 10,
    },
    title: {
      fontSize: 14,
      fontWeight: '600',
      textAlign: 'center',
      color: '#222',
    },
    subtitle: {
      fontSize: 12,
      color: '#666',
      marginTop: 4,
      textAlign: 'center',
    },
    warningBox: {
      backgroundColor: '#FFF',
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      marginTop: 8,
    },
    warningText: {
      fontSize: 13,
      color: '#666',
    },
    // Add missing styles for DocumentsCard compatibility
    cardHeader: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    cardTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: '#222',
    },
    expandIcon: {
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: '#007AFF',
      justifyContent: 'center',
      alignItems: 'center',
    },
    expandIconText: {
      fontSize: 12,
      color: '#FFF',
    },
    documentsList: {
      marginTop: 8,
    },
    documentItem: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
      paddingVertical: 8,
      borderBottomWidth: 1,
      borderBottomColor: '#F0F0F0',
    },
    lastDocumentItem: {
      borderBottomWidth: 0,
    },
    documentIcon: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: '#F0F0F0',
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: isRTL ? 0 : 12,
      marginLeft: isRTL ? 12 : 0,
    },
    iconText: {
      fontSize: 16,
    },
    documentTitle: {
      fontSize: 14,
      color: '#222',
      flex: 1,
    },
  });
