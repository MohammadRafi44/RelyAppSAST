import ScreenWrapper from '@core/components/ScreenWrapper'
import { useAppLocalization, useAppTheme } from '@core/hooks'
import React from 'react'
import { createDashboardStyles } from '../styles/dashboardStyles'
import { DashboardHeader } from '../components/DashboardHeader'
import { ScrollView } from 'react-native'
import { ActionCenterCard } from '@component/ActionCenterCard'
import { ThemedText } from '@component'
import { navigate } from '@routes/navigation_handler'
import routes from '@routes/routes'

export const DashboardScreen = () => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createDashboardStyles(colors, isRTL);


  const Actions = [
    {
      id: 'hotel-technician',
      title: 'Hotel technician',
      jobId: '712',
    },
    {
      id: 'lobby-technician',
      title: 'Lobby technician',
      jobId: '712',
    },
  ];


  return (
    <ScreenWrapper style={styles.container}>
      <DashboardHeader onNotificationPress={() => { }} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {(Actions) ?
          (<ActionCenterCard onPress={() => {
            navigate(routes.CREATE_REQUEST_SCREEN);

          }} actionsOpen={2} title={'Request Center'} subTitle={t('profile.jobPortal.applicationsOpen')} actions={Actions} />
          ) : (
            <ThemedText variant="onSurface">
              No actions available
            </ThemedText>
          )
        }
      </ScrollView>
    </ScreenWrapper>
  )
}