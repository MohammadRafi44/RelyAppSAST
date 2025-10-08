import { ThemedText } from '@core/components'
import ScreenWrapper from '@core/components/ScreenWrapper'
import { useAppLocalization, useAppTheme } from '@core/hooks'
import React from 'react'
import { createDashboardStyles } from '../styles/dashboardStyles'

export const DashboardScreen = () => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createDashboardStyles(colors, isRTL);

  return (
    <ScreenWrapper style={styles.container}>
      <ThemedText variant="onSurface">
        {t('dashboard.title')}
      </ThemedText>
    </ScreenWrapper>
  )
}