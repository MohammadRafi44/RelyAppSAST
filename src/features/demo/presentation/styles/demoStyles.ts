import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import { _scaleWidth, _scaleHeight, _scaleFontSize, _scaleBorderRadius } from '@core/config/ui_config';

export const createDemoStyles = (colors: ColorScheme, isRTL: boolean = false) => StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: _scaleWidth(4), // 4% of screen width
    gap: _scaleHeight(2), // 2% of screen height
  },
  header: {
    padding: _scaleWidth(5), // 5% of screen width
    borderRadius: _scaleBorderRadius(1.5), // 1.5% of screen height
    alignItems: 'center',
    backgroundColor: colors.SURFACE,
  },
  title: {
    fontSize: _scaleFontSize(3), // 3% of screen width
    fontWeight: 'bold',
    marginBottom: _scaleHeight(1), // 1% of screen height
    color: colors.ON_SURFACE,
  },
  subtitle: {
    fontSize: _scaleFontSize(2), // 2% of screen width
    textAlign: 'center',
    color: colors.ON_SURFACE_VARIANT,
  },
  section: {
    padding: _scaleWidth(4), // 4% of screen width
    borderRadius: _scaleBorderRadius(1.5), // 1.5% of screen height
    backgroundColor: colors.SURFACE,
  },
  sectionTitle: {
    fontSize: _scaleFontSize(2.25), // 2.25% of screen width
    fontWeight: '600',
    marginBottom: _scaleHeight(1.5), // 1.5% of screen height
    color: colors.ON_SURFACE,
  },
  controlsRow: {
    flexDirection: isRTL ? 'row-reverse' : 'row',
    gap: _scaleWidth(3), // 3% of screen width
    marginBottom: _scaleHeight(2), // 2% of screen height
  },
  infoText: {
    fontSize: 14,
    marginBottom: 4,
    color: colors.ON_SURFACE_VARIANT,
  },
  colorGrid: {
    flexDirection: isRTL ? 'row-reverse' : 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  colorSwatch: {
    alignItems: 'center',
    width: 80,
  },
  colorBox: {
    width: _scaleWidth(15), // 15% of screen width
    height: _scaleHeight(7.5), // 7.5% of screen height
    borderRadius: _scaleBorderRadius(1), // 1% of screen height
    marginBottom: _scaleHeight(1), // 1% of screen height
  },
  colorName: {
    fontSize: _scaleFontSize(1.5), // 1.5% of screen width
    textAlign: 'center',
    color: colors.ON_SURFACE_VARIANT,
  },
  buttonGrid: {
    flexDirection: isRTL ? 'row-reverse' : 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  button: {
    flex: 1,
    minWidth: 120,
  },
  textDemo: {
    fontSize: _scaleFontSize(2), // 2% of screen width
    marginBottom: _scaleHeight(1), // 1% of screen height
    textAlign: isRTL ? 'right' : 'left',
  },
  rtlText: {
    fontSize: _scaleFontSize(2), // 2% of screen width
    textAlign: 'right',
  },
  buttonRow: {
    flexDirection: isRTL ? 'row-reverse' : 'row',
    justifyContent: 'space-between',
    marginBottom: _scaleHeight(1.5), // 1.5% of screen height
  },
  demoButton: {
    flex: 1,
    marginHorizontal: _scaleWidth(1), // 1% of screen width
  },
  customButton: {
    borderRadius: _scaleBorderRadius(2.5), // 2.5% of screen height
    borderWidth: _scaleWidth(0.5), // 0.5% of screen width
    borderColor: '#4ECDC4',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: _scaleHeight(0.25), // 0.25% of screen height
    },
    shadowOpacity: 0.25,
    shadowRadius: _scaleWidth(1), // 1% of screen width
    elevation: 5,
  },
  customButtonText: {
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: _scaleWidth(0.25), // 0.25% of screen width
  },
  customText: {
    fontSize: _scaleFontSize(2.25), // 2.25% of screen width
    fontWeight: 'bold',
    fontStyle: 'italic',
    textDecorationLine: 'underline',
    marginTop: _scaleHeight(1), // 1% of screen height
  },
  customText2: {
    fontSize: _scaleFontSize(2), // 2% of screen width
    fontWeight: '900',
    letterSpacing: _scaleWidth(0.5), // 0.5% of screen width
    marginTop: _scaleHeight(0.5), // 0.5% of screen height
  },
  customView: {
    backgroundColor: '#6C5CE7',
    borderRadius: _scaleBorderRadius(1.875), // 1.875% of screen height
    padding: _scaleWidth(4), // 4% of screen width
    marginVertical: _scaleHeight(1), // 1% of screen height
    alignItems: 'center',
    shadowColor: '#6C5CE7',
    shadowOffset: {
      width: 0,
      height: _scaleHeight(0.5), // 0.5% of screen height
    },
    shadowOpacity: 0.3,
    shadowRadius: _scaleWidth(1.2), // 1.2% of screen width
    elevation: 8,
  },
  customViewText: {
    fontSize: _scaleFontSize(2), // 2% of screen width
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
