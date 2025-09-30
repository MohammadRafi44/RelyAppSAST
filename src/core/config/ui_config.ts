import { Dimensions, NativeModules, Platform, StatusBar } from 'react-native';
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

// Define the status bar height with platform-specific handling
const statusBarHeight = Platform.select({
    ios: StatusBarManager.HEIGHT,
    android: StatusBar.currentHeight,
    default: 0,
});

// Determine orientation
const orientation: Orientation = height >= width ? 'portrait' : 'landscape';

// Function to scale based on width
const _scaleWidth: ScaleFunction = (size) => wp(size);

// Function to scale based on height
const _scaleHeight: ScaleFunction = (size) => hp(size);

// Function to scale based on border radius
const _scaleBorderRadius: ScaleFunction = (size) => hp(size);

// Function to scale text based on screen size
const _scaleFontSize: TextScaleFunction = (size) => responsiveFontSize(size);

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
};
