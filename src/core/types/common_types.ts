import { ReactNode } from "react";
import { ImageStyle, StyleProp, TextProps, TextStyle, ViewStyle } from "react-native";
import { ResizeMode } from "@d11/react-native-fast-image";

export interface WrapperContainerProps {
  style?: ViewStyle;
  children?: ReactNode;
  barStyle?: 'dark' | 'light';
}
export default {
  CLEAR_REDUX_STATE: 'CLEAR_REDUX_STATE',
};

// Type for scaling functions
export type ScaleFunction = (size: number) => number;
export type TextScaleFunction = (size: number) => number;

export interface TextCompProps extends TextProps {
  text?: string;
  style?: StyleProp<TextStyle> | undefined; 
  children?: ReactNode;
}


export type CachedImageProps = {
  source: string | number; // URL or local image resource
  placeholder?: React.ReactNode; // Placeholder while loading
  errorPlaceholder?: React.ReactNode; // Placeholder if image fails to load
  resizeMode?: ResizeMode; // Resizing mode for the image
  style?: StyleProp<ImageStyle>; // Custom styles
  imageStyle?: StyleProp<ImageStyle>; // Custom styles for image
  tintColor?: StyleProp<string>;
};