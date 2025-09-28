import { ScrollView } from 'react-native'
import React from 'react'
import ScreenWrapper from '@core/components/ScreenWrapper'
import { ThemedView, ThemedText, ThemedButton } from '@core/components'
import { useAppTheme, useAppLocalization } from '@core/hooks'
import { createDashboardStyles } from '../styles/dashboardStyles'

export const DashboardScreen = () => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createDashboardStyles(colors, isRTL);

  return (
    <ScreenWrapper>
      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
        {/* Header */}
        <ThemedView variant="surface" style={styles.header}>
          <ThemedText variant="onSurface" style={styles.title}>
            {t('dashboard.title')}
          </ThemedText>
          <ThemedText variant="onSurfaceVariant" style={styles.subtitle}>
            {t('dashboard.subtitle', 'Welcome to your dashboard')}
          </ThemedText>
        </ThemedView>

        {/* Main Content */}
        <ThemedView variant="surface" style={styles.section}>
          <ThemedText variant="onSurface" style={styles.sectionTitle}>
            {t('dashboard.overview', 'Overview')}
          </ThemedText>
          
          <ThemedText variant="onSurfaceVariant" style={styles.description}>
            {t('dashboard.description', 'This is your main dashboard where you can manage your work and tasks.')}
          </ThemedText>
        </ThemedView>

        {/* Quick Actions */}
        <ThemedView variant="surface" style={styles.section}>
          <ThemedText variant="onSurface" style={styles.sectionTitle}>
            {t('dashboard.quickActions', 'Quick Actions')}
          </ThemedText>
          
          <ThemedView style={styles.buttonGrid}>
            <ThemedButton variant="primary" size="medium" style={styles.button}>
              {t('dashboard.viewTasks', 'View Tasks')}
            </ThemedButton>
            <ThemedButton variant="secondary" size="medium" style={styles.button}>
              {t('dashboard.reports', 'Reports')}
            </ThemedButton>
            <ThemedButton variant="outline" size="medium" style={styles.button}>
              {t('dashboard.settings', 'Settings')}
            </ThemedButton>
          </ThemedView>
        </ThemedView>
      </ScrollView>
    </ScreenWrapper>
  )
}