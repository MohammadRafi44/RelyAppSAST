import {
  AddIconCircle,
  LeftIcon,
  RightIcon,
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
import { FONT } from '@visuals/typography';
import React from 'react';
import { ScrollView } from 'react-native';
import { Calendar } from 'react-native-calendars';
import useLeaveCalendarScreenLogic from '../../hooks/useLeaveCalendarScreenLogic';
import { EmptyStateCard } from '../components';
import { createLeaveCalendarStyles } from '../styles/leaveCalendarScreenStyles';
import { LeaveType, LeaveTypeEnum } from '../../types/leave_types';

const LeaveCalendarScreen: React.FC = () => {
  const { t } = useAppLocalization();
  const { colors, theme, isDark } = useAppTheme();
  const styles = createLeaveCalendarStyles(colors);
  const {
    markedDates,
    mockCalendarData,
    selectedDate,
    handleDateSelect,
    handleLeaveItemPress,
    handleRequestNewLeave,
  } = useLeaveCalendarScreenLogic();
  const renderArrow = (direction: 'left' | 'right') => {
    let Icon = direction === 'left' ? LeftIcon : RightIcon;
    return <Icon color={colors.MUTED_VIOLET_GRAY} />;
  };

  const getLeaveIcon = (
    leaveType: LeaveType,
    from: 'pending' | 'upcoming' = 'pending',
  ) => {
    let myColor = from === 'pending' ? colors.GOLDEN_AMBER : colors.GREEN_AMBER;
    switch (leaveType) {
      case LeaveTypeEnum.ANNUAL:
        return <UnpaidLeaveIcon color={myColor} />;
      case LeaveTypeEnum.SICK:
        return <SickLeaveIcon color={myColor} />;
      case LeaveTypeEnum.UNPAID:
        return <UnpaidLeaveIcon color={myColor} />;
      case LeaveTypeEnum.EMERGENCY:
        return <UnpaidLeaveIcon color={myColor} />;
      case LeaveTypeEnum.MATERNITY:
        return <UnpaidLeaveIcon color={myColor} />;
      case LeaveTypeEnum.PATERNITY:
        return <UnpaidLeaveIcon color={myColor} />;
      default:
        return <UnpaidLeaveIcon color={myColor} />;
    }
  };

  const getLeaveIconColor = (
    leaveType: LeaveType,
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
        {/* Header with back arrow and title */}
        <ScreenHeader title={t('leave.calendar.title')} />

        {/* Calendar Section */}
        <ThemedView style={styles.calendarSection} overrideTheme>
          <ThemedView style={styles.calendarContainer} overrideTheme>
            <Calendar
              current="2025-08-01"
              markingType="custom"
              markedDates={markedDates}
              onDayPress={handleDateSelect}
              monthFormat="MMMM yyyy"
              hideExtraDays={true}
              firstDay={1}
              enableSwipeMonths={true}
              theme={
                {
                  backgroundColor: colors.BACKGROUND,
                  calendarBackground: colors.BACKGROUND,
                  textSectionTitleColor: colors.BASE_TEXT,
                  selectedDayBackgroundColor: colors.PRIMARY,
                  selectedDayTextColor: colors.ON_PRIMARY,
                  todayTextColor: colors.PRIMARY,
                  dayTextColor: colors.BASE_TEXT,
                  textDisabledColor: colors.MUTED_VIOLET_GRAY,
                  dotColor: colors.PRIMARY,
                  selectedDotColor: colors.ON_PRIMARY,
                  arrowColor: colors.BASE_TEXT,
                  monthTextColor: colors.BASE_TEXT,
                  indicatorColor: colors.PRIMARY,
                  textDayFontFamily: FONT.Size_04_Weight_400.fontFamily,
                  textDayStyle: {
                    marginTop: 0,
                  },
                  textMonthFontFamily: FONT.Size_04_Weight_500.fontFamily,
                  textDayHeaderFontFamily: FONT.Size_04_Weight_500.fontFamily,
                  textDayFontWeight: FONT.Size_04_Weight_400.fontWeight,
                  textMonthFontWeight: FONT.Size_04_Weight_500.fontWeight,
                  textDayHeaderFontWeight: FONT.Size_04_Weight_500.fontWeight,
                  'stylesheet.calendar.header': {
                    header: styles.headerStyle,
                    monthText: styles.monthTextStyle,
                  },
                } as any
              }
              style={styles.calendar}
              renderArrow={renderArrow}
            />
          </ThemedView>

          {/* Calendar Legend */}
          <ThemedView style={styles.legend} overrideTheme>
            <ThemedView style={styles.legendItem} overrideTheme>
              <ThemedView style={styles.legendDotUpcoming} overrideTheme />
              <ThemedText
                variant="onSurface"
                style={styles.legendText}
                size={ETextVariant.Size_01_Weight_400}
              >
                {t('leave.calendar.upcoming')}
              </ThemedText>
            </ThemedView>
            <ThemedView style={styles.legendItem} overrideTheme>
              <ThemedView style={styles.legendDotPending} overrideTheme />
              <ThemedText
                variant="onSurface"
                style={styles.legendText}
                size={ETextVariant.Size_01_Weight_400}
              >
                {t('leave.calendar.pending')}
              </ThemedText>
            </ThemedView>
          </ThemedView>
        </ThemedView>

        {/* Leave Pending Approval Section */}
        <ThemedView style={styles.section} overrideTheme>
          <ThemedView style={styles.sectionHeader} overrideTheme>
            <ThemedView style={styles.countBadge} overrideTheme>
              <ThemedText
                size={ETextVariant.Size_02_Weight_400}
                style={styles.countNumberPendingText}
              >
                {mockCalendarData.pendingLeaves.length}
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

          {mockCalendarData.pendingLeaves.length > 0 ? (
            mockCalendarData.pendingLeaves.map(leave => (
              <RedirectionTile
                key={leave.id}
                icon={getLeaveIcon(leave.leaveType, 'pending')}
                iconBackgroundColor={getLeaveIconColor(
                  leave.leaveType,
                  'pending',
                )}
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
                {mockCalendarData.upcomingLeaves.length}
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

          {mockCalendarData.upcomingLeaves.length > 0 ? (
            mockCalendarData.upcomingLeaves.map(leave => (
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

        {/* Request New Leave Button */}
        <ThemedButton
          style={styles.requestNewLeaveButton}
          text={t('leave.requestNewLeave')}
          onPress={handleRequestNewLeave}
          leftComponent={<AddIconCircle color={colors.WHITE} />}
        />
      </ScrollView>
    </WrapperScreen>
  );
};

export default LeaveCalendarScreen;
