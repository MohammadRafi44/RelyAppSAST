// WrapperScreen.tsx
import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedView } from './ThemedView';
import { useAppTheme } from '@core/hooks';
import { ColorScheme } from '@visuals/colors';

type WrapperScreenProps = {
  children: React.ReactNode;
  style?: ViewStyle;
};

const WrapperScreen: React.FC<WrapperScreenProps> = ({ children, style }) => {
  const insets = useSafeAreaInsets();
  const { colors } = useAppTheme();
  const styles = createWrapperScreenStyles(colors);

  return (
    <ThemedView
      style={[
        styles.container,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        },
        style,
      ]}
    >
      {children}
    </ThemedView>
  );
};

const createWrapperScreenStyles = (colors: ColorScheme) => {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.SURFACE_VARIANT,
    },
  });
};

export default WrapperScreen;
