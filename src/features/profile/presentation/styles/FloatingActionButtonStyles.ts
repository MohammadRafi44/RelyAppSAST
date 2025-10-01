import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import { _scaleWidth, _scaleHeight, _scaleFontSize, _scaleBorderRadius } from '@core/config/ui_config';

export const createFloatingActionButtonStyles = (colors: ColorScheme) => StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: _scaleHeight(3), // 3% of screen height
    right: _scaleWidth(5), // 5% of screen width
    width: _scaleWidth(12), // 12% of screen width
    height: _scaleWidth(12), // 12% of screen width
    borderRadius: _scaleWidth(6), // 6% of screen width
    backgroundColor: colors.PRIMARY,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.SHADOW,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabIcon: {
    fontSize: _scaleFontSize(3), // 3% of screen width
    color:colors.BACKGROUND
  },
});
