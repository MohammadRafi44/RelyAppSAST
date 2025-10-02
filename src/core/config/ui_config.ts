import {
  Dimensions,
  NativeModules,
  PixelRatio,
  Platform,
  StatusBar,
} from 'react-native';
import {
  responsiveWidth as wp,
  responsiveHeight as hp,
  responsiveFontSize,
} from 'react-native-responsive-dimensions';

// Type definitions
type ScaleFunction = (size: number) => number;
type TextScaleFunction = (size: number) => number;
type Orientation = 'portrait' | 'landscape';

// Access the StatusBarManager from NativeModules
const { StatusBarManager } = NativeModules;

// Get the window and screen dimensions
const { width, height } = Dimensions.get('window');
const { width: widthScreen, height: heightScreen } = Dimensions.get('screen');

const guidelineBaseWidth: number = 375;
const guidelineBaseHight: number = 812;

const scaleHorizontal = widthScreen / guidelineBaseWidth;
const scaleVertical = heightScreen / guidelineBaseHight;

const IS_IOS = Platform.OS == 'ios' ? true : false;
// Define the status bar height with platform-specific handling
const statusBarHeight = Platform.select({
  ios: StatusBarManager.HEIGHT,
  android: StatusBar.currentHeight,
  default: 0,
});

const responsiveTextSize = (f: number) => {
  const fontScaleFactor = PixelRatio.getFontScale();

  const scaleFactor = Math.round(fontScaleFactor * scaleHorizontal);

  const minScaleFactor = 0.5;
  const maxScaleFactor = 1.1;

  const clampedScaleFactor = Math.max(
    minScaleFactor,
    Math.min(scaleFactor, maxScaleFactor),
  );

  return Math.round(clampedScaleFactor * f);
};

// Determine orientation
const orientation: Orientation = height >= width ? 'portrait' : 'landscape';

// Function to scale based on width
const _scaleWidth: ScaleFunction = size => wp(size);

// Function to scale based on height
const _scaleHeight: ScaleFunction = size => hp(size);

// Function to scale based on border radius
const _scaleBorderRadius: ScaleFunction = size => hp(size);

// Function to scale text based on screen size
const _scaleFontSize: TextScaleFunction = size => responsiveFontSize(size);

const _fontPX: TextScaleFunction = size => responsiveTextSize(size);

const _translateDPToPXVertical: ScaleFunction = size => {
  const sizeInPixels = Math.round(
    PixelRatio.roundToNearestPixel(size * scaleVertical),
  );

  if (size !== 1) {
    return IS_IOS ? sizeInPixels : sizeInPixels - 1;
  }
  return sizeInPixels;
};

const _translateDPToPXHorizontal: ScaleFunction = size => {
  const sizeInPixels = Math.round(
    PixelRatio.roundToNearestPixel(size * scaleHorizontal),
  );

  if (size !== 1) {
    return IS_IOS ? sizeInPixels : sizeInPixels - 1;
  }

  return sizeInPixels;
};
const isPortrait = orientation === 'portrait';

export {
  statusBarHeight,
  width,
  height,
  widthScreen,
  heightScreen,
  orientation,
  isPortrait,
  _scaleWidth,
  _scaleHeight,
  _scaleFontSize,
  _scaleBorderRadius,
  _fontPX,
  _translateDPToPXHorizontal as WPX,
  _translateDPToPXVertical as HPX,
};
