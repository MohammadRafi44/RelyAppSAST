import { StyleSheet } from 'react-native';
import { ColorScheme } from '@core/visuals/colors';
import { _scaleWidth, _scaleHeight, _scaleFontSize, _scaleBorderRadius } from '@core/config/ui_config';

export const createAuthStyles = (colors: ColorScheme, isRTL: boolean = false) => StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    padding: _scaleWidth(5), // 5% of screen width
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: _scaleHeight(5), // 5% of screen height
  },
  title: {
    fontSize: _scaleFontSize(3.5), // 3.5% of screen width
    fontWeight: 'bold',
    color: colors.ON_BACKGROUND,
    textAlign: 'center',
    marginBottom: _scaleHeight(1), // 1% of screen height
  },
  subtitle: {
    fontSize: _scaleFontSize(2), // 2% of screen width
    color: colors.ON_SURFACE_VARIANT,
    textAlign: 'center',
    lineHeight: _scaleHeight(3), // 3% of screen height
  },
  formContainer: {
    borderRadius: _scaleBorderRadius(1.5), // 1.5% of screen height
    padding: _scaleWidth(5), // 5% of screen width
    marginBottom: _scaleHeight(2.5), // 2.5% of screen height
  },
  inputContainer: {
    marginBottom: _scaleHeight(2), // 2% of screen height
    padding: _scaleWidth(4), // 4% of screen width
    borderRadius: _scaleBorderRadius(1), // 1% of screen height
  },
  label: {
    fontSize: _scaleFontSize(1.75), // 1.75% of screen width
    fontWeight: '500',
    color: colors.ON_SURFACE,
    marginBottom: _scaleHeight(1), // 1% of screen height
  },
  input: {
    borderWidth: _scaleWidth(0.25), // 0.25% of screen width
    borderColor: colors.OUTLINE,
    borderRadius: _scaleBorderRadius(1), // 1% of screen height
    paddingHorizontal: _scaleWidth(4), // 4% of screen width
    paddingVertical: _scaleHeight(1.5), // 1.5% of screen height
    fontSize: _scaleFontSize(2), // 2% of screen width
    color: colors.ON_SURFACE,
    textAlign: isRTL ? 'right' : 'left',
  },
  inputFocused: {
    borderColor: colors.PRIMARY,
  },
  errorText: {
    fontSize: _scaleFontSize(1.5), // 1.5% of screen width
    color: colors.ERROR50,
    marginTop: _scaleHeight(0.5), // 0.5% of screen height
  },
  buttonContainer: {
    marginTop: _scaleHeight(2.5), // 2.5% of screen height
  },
  helpContainer: {
    alignItems: 'center',
    marginTop: _scaleHeight(2.5), // 2.5% of screen height
    flexDirection: isRTL ? 'row-reverse' : 'row',
  },
  helpText: {
    fontSize: _scaleFontSize(1.75), // 1.75% of screen width
    color: colors.ON_SURFACE_VARIANT,
    textAlign: 'center',
  },
  helpLink: {
    color: colors.PRIMARY,
    fontWeight: '500',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginLeft: 8,
    fontSize: _scaleFontSize(2), // 2% of screen width
    color: colors.ON_PRIMARY,
  },
});
