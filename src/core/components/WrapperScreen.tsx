// WrapperScreen.tsx
import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedView } from './ThemedView';

type WrapperScreenProps = {
  children: React.ReactNode;
  style?: ViewStyle;
};

const WrapperScreen: React.FC<WrapperScreenProps> = ({ children, style }) => {
  const insets = useSafeAreaInsets();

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

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default WrapperScreen;
