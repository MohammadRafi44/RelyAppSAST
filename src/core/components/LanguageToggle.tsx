import React from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { ThemedText } from '@component/ThemedText';
import { useAppLocalization } from '@core/hooks/useAppLocalization';
import { useAppTheme } from '@core/hooks/useAppTheme';

interface LanguageToggleProps {
  style?: any;
}

/**
 * A simple language toggle button component
 */
export const LanguageToggle: React.FC<LanguageToggleProps> = ({ style }) => {
  const { language, toggleLanguage, isRTL } = useAppLocalization();
  const { colors } = useAppTheme();

  const getLanguageFlag = () => {
    return language === 'en' ? '🇺🇸' : '🇸🇦';
  };

  const getLanguageName = () => {
    return language === 'en' ? 'English' : 'العربية';
  };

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
      onPress={toggleLanguage}
      activeOpacity={0.7}
    >
      <View style={[styles.content, isRTL && styles.contentRTL]}>
        <ThemedText variant="onSurface" style={styles.flag}>
          {getLanguageFlag()}
        </ThemedText>
        <ThemedText variant="onSurface" style={styles.label}>
          {getLanguageName()}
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
  contentRTL: {
    flexDirection: 'row-reverse',
  },
  flag: {
    fontSize: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
  },
});

