import React from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { ThemedText } from '@component/ThemedText';
import { useAppTheme } from '@core/hooks/useAppTheme';

interface ThemeToggleProps {
  style?: any;
}

/**
 * A simple theme toggle button component
 */
export const ThemeToggle: React.FC<ThemeToggleProps> = ({ style }) => {
  const { theme, toggleTheme, colors } = useAppTheme();

  return (
    <TouchableOpacity
      style={[
        styles.container,
        {
          backgroundColor: colors.SURFACE,
          borderColor: colors.OUTLINE,
        },
        style,
      ]}
      onPress={toggleTheme}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <ThemedText variant="onSurface" style={styles.text}>
          {theme === 'light' ? '🌙' : '☀️'}
        </ThemedText>
        <ThemedText variant="onSurface" style={styles.label}>
          {theme === 'light' ? 'Dark' : 'Light'}
        </ThemedText>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  text: {
    fontSize: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
  },
});

