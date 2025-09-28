import { ScrollView } from 'react-native'
import React, { useState } from 'react'
import ScreenWrapper from '@core/components/ScreenWrapper'
import { 
  ThemedView, 
  ThemedText, 
  ThemedButton, 
  ThemeToggle, 
  LanguageToggle 
} from '@core/components'
import { useAppTheme, useAppLocalization } from '@core/hooks'
import { createDemoStyles } from '../styles/demoStyles'

export const DemoScreen = () => {
  const { colors, theme, isDark } = useAppTheme();
  const { t, language, isRTL } = useAppLocalization();
  const styles = createDemoStyles(colors, isRTL);
  
  const [isLoading, setIsLoading] = useState(false);
  
  const handleTestLoading = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 3000);
  };

  return (
    <ScreenWrapper>
      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
        {/* Header */}
        <ThemedView variant="surface" style={styles.header}>
          <ThemedText variant="onSurface" style={styles.title}>
            {t('demo.title', 'Theme & Localization Demo')}
          </ThemedText>
          <ThemedText variant="onSurfaceVariant" style={styles.subtitle}>
            {t('demo.subtitle', 'Showcasing dark/light theme and RTL support')}
          </ThemedText>
        </ThemedView>

        {/* Theme Controls */}
        <ThemedView variant="surface" style={styles.section}>
          <ThemedText variant="onSurface" style={styles.sectionTitle}>
            {t('demo.themeSection', 'Theme Controls')}
          </ThemedText>
          
          <ThemedView style={styles.controlsRow}>
            <ThemeToggle />
            <LanguageToggle />
          </ThemedView>
          
          <ThemedText variant="onSurfaceVariant" style={styles.infoText}>
            {t('demo.currentTheme', { theme: isDark ? 'Dark' : 'Light' })}
          </ThemedText>
          <ThemedText variant="onSurfaceVariant" style={styles.infoText}>
            {t('demo.currentLanguage', { language: language.toUpperCase() })}
          </ThemedText>
          <ThemedText variant="onSurfaceVariant" style={styles.infoText}>
            {t('demo.rtlStatus', { status: isRTL ? 'Enabled' : 'Disabled' })}
          </ThemedText>
        </ThemedView>

        {/* Color Palette Demo */}
        <ThemedView variant="surface" style={styles.section}>
          <ThemedText variant="onSurface" style={styles.sectionTitle}>
            {t('demo.colorPalette', 'Color Palette')}
          </ThemedText>
          
          <ThemedView style={styles.colorGrid}>
            <ColorSwatch color={colors.PRIMARY} name="Primary" />
            <ColorSwatch color={colors.ACCENT50} name="Accent" />
            <ColorSwatch color={colors.SUCCESS50} name="Success" />
            <ColorSwatch color={colors.WARNING50} name="Warning" />
            <ColorSwatch color={colors.ERROR50} name="Error" />
            <ColorSwatch color={colors.INFO50} name="Info" />
          </ThemedView>
        </ThemedView>

        {/* Button Variants Demo */}
        <ThemedView variant="surface" style={styles.section}>
          <ThemedText variant="onSurface" style={styles.sectionTitle}>
            {t('demo.buttonVariants', 'Button Variants')}
          </ThemedText>
          
          <ThemedView style={styles.buttonGrid}>
            <ThemedButton variant="primary" size="medium" style={styles.button}>
              {t('demo.primaryButton', 'Primary')}
            </ThemedButton>
            <ThemedButton variant="secondary" size="medium" style={styles.button}>
              {t('demo.secondaryButton', 'Secondary')}
            </ThemedButton>
            <ThemedButton variant="outline" size="medium" style={styles.button}>
              {t('demo.outlineButton', 'Outline')}
            </ThemedButton>
            <ThemedButton variant="ghost" size="medium" style={styles.button}>
              {t('demo.ghostButton', 'Ghost')}
            </ThemedButton>
          </ThemedView>
        </ThemedView>

        {/* Text Variants Demo */}
        <ThemedView variant="surface" style={styles.section}>
          <ThemedText variant="onSurface" style={styles.sectionTitle}>
            {t('demo.textVariants', 'Text Variants')}
          </ThemedText>
          
          <ThemedText variant="onBackground" style={styles.textDemo}>
            {t('demo.onBackgroundText', 'On Background Text')}
          </ThemedText>
          <ThemedText variant="onSurface" style={styles.textDemo}>
            {t('demo.onSurfaceText', 'On Surface Text')}
          </ThemedText>
          <ThemedText variant="onSurfaceVariant" style={styles.textDemo}>
            {t('demo.onSurfaceVariantText', 'On Surface Variant Text')}
          </ThemedText>
          
          {/* Custom Text Styling */}
          <ThemedText 
            variant="onSurface" 
            customStyle={styles.customText}
            customColor="#FF6B6B"
          >
            Custom Styled Text
          </ThemedText>
          <ThemedText 
            variant="onSurface" 
            overrideTheme={true}
            customColor="#4ECDC4"
            customStyle={styles.customText2}
          >
            Override Theme Text
          </ThemedText>
        </ThemedView>

        {/* Button Features Demo */}
        <ThemedView variant="surface" style={styles.section}>
          <ThemedText variant="onSurface" style={styles.sectionTitle}>
            {t('demo.buttonFeatures', 'Button Features Demo')}
          </ThemedText>
          
          <ThemedView style={styles.buttonRow}>
            <ThemedButton 
              variant="primary" 
              size="medium"
              text="Normal Button"
              style={styles.demoButton}
            />
            <ThemedButton 
              variant="outline" 
              size="medium"
              text="Outline Button"
              style={styles.demoButton}
            />
          </ThemedView>
          
          <ThemedView style={styles.buttonRow}>
            <ThemedButton 
              variant="secondary" 
              size="medium"
              text="Loading Button"
              isLoading={isLoading}
              loadingText="Processing..."
              onPress={handleTestLoading}
              style={styles.demoButton}
            />
            <ThemedButton 
              variant="ghost" 
              size="medium"
              text="Disabled Button"
              disabled={true}
              style={styles.demoButton}
            />
          </ThemedView>
          
          {/* Custom Styling Examples */}
          <ThemedView style={styles.buttonRow}>
            <ThemedButton 
              variant="primary" 
              size="medium"
              text="Custom Style"
              customStyle={styles.customButton}
              customTextStyle={styles.customButtonText}
              style={styles.demoButton}
            />
            <ThemedButton 
              variant="outline" 
              size="medium"
              text="Override Theme"
              overrideTheme={true}
              customBackgroundColor="#FF6B6B"
              customTextColor="#FFFFFF"
              customBorderColor="#FF6B6B"
              style={styles.demoButton}
            />
          </ThemedView>
        </ThemedView>

        {/* Custom View Styling Demo */}
        <ThemedView variant="surface" style={styles.section}>
          <ThemedText variant="onSurface" style={styles.sectionTitle}>
            Custom View Styling
          </ThemedText>
          
          <ThemedView 
            customStyle={styles.customView}
            overrideTheme={true}
          >
            <ThemedText 
              variant="onSurface" 
              customColor="#FFFFFF"
              customStyle={styles.customViewText}
            >
              Custom Styled View
            </ThemedText>
          </ThemedView>
        </ThemedView>

        {/* RTL Demo */}
        {isRTL && (
          <ThemedView variant="surface" style={styles.section}>
            <ThemedText variant="onSurface" style={styles.sectionTitle}>
              {t('demo.rtlDemo', 'RTL Support Demo')}
            </ThemedText>
            <ThemedText variant="onSurfaceVariant" style={styles.rtlText}>
              {t('demo.rtlText', 'هذا النص يظهر باللغة العربية مع دعم RTL')}
            </ThemedText>
          </ThemedView>
        )}
      </ScrollView>
    </ScreenWrapper>
  )
}

// Color swatch component for demo
const ColorSwatch = ({ color, name }: { color: string; name: string }) => {
  const { colors } = useAppTheme();
  const { isRTL } = useAppLocalization();
  const styles = createDemoStyles(colors, isRTL);
  
  return (
    <ThemedView style={styles.colorSwatch}>
      <ThemedView style={[styles.colorBox, { backgroundColor: color }]} />
      <ThemedText variant="onSurfaceVariant" style={styles.colorName}>
        {name}
      </ThemedText>
    </ThemedView>
  );
};
