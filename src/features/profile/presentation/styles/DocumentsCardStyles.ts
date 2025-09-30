import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import { _scaleWidth, _scaleHeight, _scaleFontSize, _scaleBorderRadius } from '@core/config/ui_config';

export const createDocumentsCardStyles = (colors: ColorScheme, isRTL: boolean = false) => StyleSheet.create({
  card: {
    backgroundColor: colors.WHITE,
    borderRadius: _scaleBorderRadius(2), // 2% of screen height
    padding: _scaleWidth(4), // 4% of screen width
    marginBottom: _scaleHeight(2), // 2% of screen height
    shadowColor: colors.SHADOW,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    flex: 1,
  },
  cardHeader: {
    flexDirection: isRTL ? 'row-reverse' : 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: _scaleHeight(2), // 2% of screen height
  },
  cardTitle: {
    fontSize: _scaleFontSize(2.5), // 2.5% of screen width
    fontWeight: '600',
  },
  expandIcon: {
    width: _scaleWidth(6), // 6% of screen width
    height: _scaleWidth(6), // 6% of screen width
    borderRadius: _scaleWidth(3), // 3% of screen width
    backgroundColor: colors.LAVENDER_BLOOM,
    justifyContent: 'center',
    alignItems: 'center',
  },
  expandIconText: {
    fontSize: _scaleFontSize(2), // 2% of screen width
    fontWeight: 'bold',
  },
  documentsList: {
    marginTop: _scaleHeight(1), // 1% of screen height
  },
  documentItem: {
    flexDirection: isRTL ? 'row-reverse' : 'row',
    alignItems: 'center',
    paddingVertical: _scaleHeight(1), // 1% of screen height
  },
  lastDocumentItem: {
    paddingBottom: 0,
  },
  documentIcon: {
    width: _scaleWidth(8), // 8% of screen width
    height: _scaleWidth(8), // 8% of screen width
    borderRadius: _scaleWidth(4), // 4% of screen width
    backgroundColor: colors.PRIMARY,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: isRTL ? 0 : _scaleWidth(3), // 3% of screen width
    marginLeft: isRTL ? _scaleWidth(3) : 0, // 3% of screen width
  },
  iconText: {
    fontSize: _scaleFontSize(2), // 2% of screen width
  },
  documentTitle: {
    fontSize: _scaleFontSize(2), // 2% of screen width
    flex: 1,
  },
});
