import React from 'react';
import { View, StyleSheet, useWindowDimensions, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppTheme } from '@core/hooks/useAppTheme';
import Svg, {
  Defs,
  Rect,
  LinearGradient,
  RadialGradient,
  Stop,
  Circle,
} from 'react-native-svg';

interface ScreenWrapperProps {
  children: React.ReactNode;
  style?: ViewStyle
}

const ScreenWrapper: React.FC<ScreenWrapperProps> = ({ children,style }) => {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { colors } = useAppTheme();

  // Helper to convert relative percentages to absolute coords
  const wp = React.useCallback((p: number) => (width * p) / 100, [width]);
  const hp = React.useCallback((p: number) => (height * p) / 100, [height]);

  return (
    <View
      style={[
        styles.container,
        { 
          paddingTop: insets.top, 
          paddingBottom: insets.bottom,
          backgroundColor: colors.BACKGROUND 
        },
        style
      ]}
    >
      <Svg
        width={width}
        height={height}
        // viewBox must match current size for scaling
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMidYMid slice"
        style={StyleSheet.absoluteFillObject}
      >
        <Defs>
          {/* Diagonal overlay */}
          <LinearGradient
            id="mainOverlay"
            x1="0.2"
            y1="0.6"
            x2="1.0"
            y2="0.0"
            gradientUnits="objectBoundingBox"
          >
            <Stop
              offset="0%"
              stopColor={colors.NEUTRAL100}
              stopOpacity="0"
            />
            <Stop
              offset="70%"
              stopColor={colors.NEUTRAL100}
              stopOpacity="0"
            />
            <Stop
              offset="100%"
              stopColor={colors.LAVENDER_BLOOM}
              stopOpacity="0.9"
            />
          </LinearGradient>

          {/* Top-right lavender bloom */}
          <RadialGradient
            id="bloomTopRight"
            cx={wp(80)}
            cy={hp(20)}
            r={Math.max(width, height) * 0.30}
            gradientUnits="userSpaceOnUse"
          >
            <Stop
              offset="0%"
              stopColor={colors.LAVENDER_BLOOM}
              stopOpacity="0.6"
            />
            <Stop
              offset="40%"
              stopColor={colors.LAVENDER_BLOOM}
              stopOpacity="0.22"
            />
            <Stop
              offset="100%"
              stopColor={colors.LAVENDER_BLOOM}
              stopOpacity="0"
            />
          </RadialGradient>

          {/* Lower-left lavender bloom */}
          <RadialGradient
            id="bloomLowerLeft"
            cx={wp(11)}
            cy={hp(87)}
            r={Math.max(width, height) * 0.3}
            gradientUnits="userSpaceOnUse"
          >
            <Stop
              offset="0%"
              stopColor={colors.LOWER_LEFT_BLOOM}
              stopOpacity="0.55"
            />
            <Stop
              offset="45%"
              stopColor={colors.LOWER_LEFT_BLOOM}
              stopOpacity="0.18"
            />
            <Stop
              offset="100%"
              stopColor={colors.LOWER_LEFT_BLOOM}
              stopOpacity="0"
            />
          </RadialGradient>

          {/* Bottom subtle lavender bloom */}
          <RadialGradient
            id="bloomBottom"
            cx={wp(50)}
            cy={hp(97)}
            r={Math.max(width, height) * 0.26}
            gradientUnits="userSpaceOnUse"
          >
            <Stop
              offset="0%"
              stopColor={colors.BOTTOM_BLOOM}
              stopOpacity="0.45"
            />
            <Stop
              offset="50%"
              stopColor={colors.BOTTOM_BLOOM}
              stopOpacity="0.12"
            />
            <Stop
              offset="100%"
              stopColor={colors.BOTTOM_BLOOM}
              stopOpacity="0"
            />
          </RadialGradient>

          {/* Right-bottom pinkish bloom */}
          <RadialGradient
            id="bloomRightBottom"
            cx={wp(92)}
            cy={hp(92)}
            r={Math.max(width, height) * 0.24}
            gradientUnits="userSpaceOnUse"
          >
            <Stop
              offset="0%"
              stopColor={colors.RIGHT_BOTTOM_BLOOM}
              stopOpacity="0.35"
            />
            <Stop
              offset="50%"
              stopColor={colors.RIGHT_BOTTOM_BLOOM}
              stopOpacity="0.12"
            />
            <Stop
              offset="100%"
              stopColor={colors.RIGHT_BOTTOM_BLOOM}
              stopOpacity="0"
            />
          </RadialGradient>
        </Defs>

        {/* Background base */}
        <Rect width={width} height={height} fill={colors.BACKGROUND} />
        <Rect width={width} height={height} fill="url(#mainOverlay)" />

        {/* Blooms */}
        <Circle
          cx={wp(80)}
          cy={hp(20)}
          r={Math.max(width, height) * 0.30}
          fill="url(#bloomTopRight)"
        />
        <Circle
          cx={wp(11)}
          cy={hp(87)}
          r={Math.max(width, height) * 0.3}
          fill="url(#bloomLowerLeft)"
        />
        <Circle
          cx={wp(50)}
          cy={hp(97)}
          r={Math.max(width, height) * 0.26}
          fill="url(#bloomBottom)"
        />
        <Circle
          cx={wp(92)}
          cy={hp(92)}
          r={Math.max(width, height) * 0.24}
          fill="url(#bloomRightBottom)"
        />
      </Svg>

      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default ScreenWrapper;
