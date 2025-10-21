import {
  AddIconCircle,
  CalendarIcon,
  PastLeaveIcon,
  SickLeaveIcon,
  UnpaidLeaveIcon,
} from '@assets/svgs';
import {
  RedirectionTile,
  ScreenHeader,
  ThemedButton,
  ThemedView,
} from '@core/components';
import { ThemedText } from '@core/components/ThemedText';
import WrapperScreen from '@core/components/WrapperScreen';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { ETextVariant } from '@visuals/app_fonts';
import React from 'react';
import { ScrollView } from 'react-native';
import useLeaveOverviewScreenLogic from '../../hooks/useLeaveOverviewScreenLogic';
import { AnnualLeaveCard, EmptyStateCard } from '../components';
import { createLeaveOverviewStyles } from '../styles/leaveOverviewScreenStyles';

const LeaveOverviewScreen: React.FC = () => {
  const { t } = useAppLocalization();
  const { colors, theme, isDark } = useAppTheme();
  const styles = createLeaveOverviewStyles(colors);
  const {
    mockLeaveData,
    handleSeeCalendar,
    handlePastLeave,
    handleRequestNewLeave,
    handleLeaveItemPress,
  } = useLeaveOverviewScreenLogic();

  const getLeaveIcon = (
    leaveType: string,
    from: 'pending' | 'upcoming' = 'pending',
  ) => {
    let myColor = from === 'pending' ? colors.GOLDEN_AMBER : colors.GREEN_AMBER;
    switch (leaveType) {
      case 'annual':
        return <UnpaidLeaveIcon color={myColor} />;
      case 'sick':
        return <SickLeaveIcon color={myColor} />;
      case 'unpaid':
        return <UnpaidLeaveIcon color={myColor} />;
      case 'emergency':
        return <UnpaidLeaveIcon color={myColor} />;
      case 'maternity':
        return <UnpaidLeaveIcon color={myColor} />;
      case 'paternity':
        return <UnpaidLeaveIcon color={myColor} />;
    }
  };

  const getLeaveIconColor = (
    leaveType: string,
    from: 'pending' | 'upcoming' = 'pending',
  ) => {
    switch (from) {
      case 'pending':
        return colors.WARNING_BG;
      case 'upcoming':
        return colors.SUCCESS90;
      default:
        return colors.WARNING_BG;
    }
  };

  return (
    <WrapperScreen style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        <ScreenHeader title={t('leave.myLeaves')} />

        {/* Annual Leave Section */}
        <ThemedView style={styles.section} overrideTheme>
          <ThemedText
            size={ETextVariant.Size_04_Weight_500}
            variant="onSurface"
            style={styles.sectionTitleText}
          >
            {t('leave.annualLeave')}
          </ThemedText>
          <AnnualLeaveCard
            daysLeft={mockLeaveData.annualLeave.daysLeft}
            daysPending={mockLeaveData.annualLeave.daysPending}
            daysUsed={mockLeaveData.annualLeave.daysUsed}
            totalDays={mockLeaveData.annualLeave.totalDays}
          />
        </ThemedView>

        {/* See Calendar Button */}
        <ThemedView style={styles.calendarSection} overrideTheme>
          <RedirectionTile
            icon={<CalendarIcon color={colors.BASE_TEXT} />}
            iconBackgroundColor={colors.SURFACE_CONTAINER}
            title={t('leave.seeCalendar')}
            onPress={handleSeeCalendar}
          />
        </ThemedView>

        {/* Leave Pending Approval Section */}
        <ThemedView style={styles.section} overrideTheme>
          <ThemedView style={styles.sectionHeader} overrideTheme>
            <ThemedView style={styles.countBadge} overrideTheme>
              <ThemedText
                size={ETextVariant.Size_02_Weight_400}
                style={styles.countNumberPendingText}
              >
                {mockLeaveData.pendingLeaves.length}
              </ThemedText>
            </ThemedView>
            <ThemedText
              variant="onSurface"
              style={styles.sectionTitleText}
              size={ETextVariant.Size_04_Weight_500}
            >
              {t('leave.leavePendingApproval')}
            </ThemedText>
          </ThemedView>

          {mockLeaveData.pendingLeaves.length > 0 ? (
            mockLeaveData.pendingLeaves.map(leave => (
              <RedirectionTile
                key={leave.id}
                icon={getLeaveIcon(leave.leaveType)}
                iconBackgroundColor={getLeaveIconColor(leave.leaveType)}
                title={t(`leave.leaveTypes.${leave.leaveType}`)}
                subtitle={`${leave.startDate} - ${leave.endDate}`}
                onPress={() => handleLeaveItemPress(leave.id)}
              />
            ))
          ) : (
            <EmptyStateCard message={t('leave.noPendingLeaves')} />
          )}
        </ThemedView>

        {/* Upcoming Leave Section */}
        <ThemedView style={styles.section} overrideTheme>
          <ThemedView style={styles.sectionHeader} overrideTheme>
            <ThemedView
              style={[styles.countBadge, styles.countBadgeUpcoming]}
              overrideTheme
            >
              <ThemedText
                size={ETextVariant.Size_02_Weight_400}
                style={styles.countNumberUpcomingText}
              >
                {mockLeaveData.upcomingLeaves.length}
              </ThemedText>
            </ThemedView>
            <ThemedText
              variant="onSurface"
              style={styles.sectionTitleText}
              size={ETextVariant.Size_04_Weight_500}
            >
              {t('leave.upcomingLeave')}
            </ThemedText>
          </ThemedView>

          {mockLeaveData.upcomingLeaves.length > 0 ? (
            mockLeaveData.upcomingLeaves.map(leave => (
              <RedirectionTile
                key={leave.id}
                icon={getLeaveIcon(leave.leaveType, 'upcoming')}
                iconBackgroundColor={getLeaveIconColor(
                  leave.leaveType,
                  'upcoming',
                )}
                title={t(`leave.leaveTypes.${leave.leaveType}`)}
                subtitle={`${leave.startDate} - ${leave.endDate}`}
                onPress={() => handleLeaveItemPress(leave.id)}
              />
            ))
          ) : (
            <EmptyStateCard message={t('leave.noUpcomingLeaves')} />
          )}
        </ThemedView>

        <ThemedView style={styles.divider} overrideTheme />

        {/* Past Leave Button */}
        <RedirectionTile
          icon={<PastLeaveIcon color={colors.BASE_TEXT} />}
          iconBackgroundColor={colors.SURFACE_CONTAINER}
          title={t('leave.pastLeaveText')}
          onPress={handlePastLeave}
        />

        {/* Request New Leave Button */}
        <ThemedButton
          style={styles.requestNewLeaveButton}
          text={t('leave.requestNewLeave', 'Request new leave')}
          onPress={handleRequestNewLeave}
          leftComponent={<AddIconCircle color={colors.WHITE} />}
        />
      </ScrollView>
    </WrapperScreen>
  );
};

export default LeaveOverviewScreen;
