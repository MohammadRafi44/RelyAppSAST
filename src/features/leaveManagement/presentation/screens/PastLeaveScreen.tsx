import { AddIconCircle } from '@assets/svgs';
import { ScreenHeader, ThemedButton, ThemedView } from '@core/components';
import WrapperScreen from '@core/components/WrapperScreen';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import React, { useState } from 'react';
import { SceneMap, TabBar, TabView } from 'react-native-tab-view';
import usePastLeaveScreenLogic from '../../hooks/usePastLeaveScreenLogic';
import { YearDropdown, ApprovedTab, RejectedTab } from '../components';
import { createPastLeaveStyles } from '../styles/pastLeaveScreenStyles';

const PastLeaveScreen: React.FC = () => {
  const { t } = useAppLocalization();
  const { colors } = useAppTheme();
  const styles = createPastLeaveStyles(colors);

  const {
    selectedYear,
    tabIndex,
    mockPastLeaveData,
    leaveTypeCounts,
    handleYearSelect,
    handleTabChange,
    handleLeaveItemPress,
    handleOpenRequest,
  } = usePastLeaveScreenLogic();

  const [routes] = useState([
    { key: 'approved', title: t('leave.pastLeave.approved') },
    { key: 'rejected', title: t('leave.pastLeave.rejected') },
  ]);

  // Tab Content Components
  const ApprovedTabContent = () => (
    <ApprovedTab
      approvedLeaves={mockPastLeaveData.approvedLeaves}
      leaveTypeCounts={leaveTypeCounts}
      onLeaveItemPress={handleLeaveItemPress}
    />
  );

  const RejectedTabContent = () => (
    <RejectedTab
      rejectedLeaves={mockPastLeaveData.rejectedLeaves}
      onLeaveItemPress={handleLeaveItemPress}
    />
  );

  const renderScene = SceneMap({
    approved: ApprovedTabContent,
    rejected: RejectedTabContent,
  });

  const renderTabBar = (props: any) => (
    <TabBar
      {...props}
      indicatorStyle={styles.tabIndicator}
      style={styles.tabBar}
      tabStyle={styles.tabStyle}
      contentContainerStyle={styles.tabBarContentContainer}
      activeColor={colors.PRIMARY}
      inactiveColor={colors.GRAY}
      pressColor={colors.PRIMARY}
    />
  );

  return (
    <WrapperScreen style={styles.container}>
      <ThemedView style={styles.contentContainer} overrideTheme>
        {/* Header */}
        <ScreenHeader title={t('leave.pastLeave.title')} />

        {/* Year Dropdown */}
        <ThemedView style={styles.yearDropdownContainer} overrideTheme>
          <YearDropdown
            selectedYear={selectedYear}
            onYearSelect={handleYearSelect}
          />
        </ThemedView>

        {/* Tab View */}
        <TabView
          navigationState={{ index: tabIndex, routes }}
          renderScene={renderScene}
          onIndexChange={handleTabChange}
          renderTabBar={renderTabBar}
          swipeEnabled={false}
          commonOptions={{
            labelStyle: styles.tabLabel,
          }}
        />
      </ThemedView>

      {/* Floating Action Button */}
      <ThemedButton
        text={t('leave.pastLeave.openRequest')}
        onPress={handleOpenRequest}
        leftComponent={<AddIconCircle color={colors.WHITE} />}
        style={styles.floatingButton}
      />
    </WrapperScreen>
  );
};

export default PastLeaveScreen;
