import { LogoutIcon } from '@assets/svgs';
import { ThemedButton, ThemedView } from '@core/components';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import React from 'react';
import { ScrollView } from 'react-native';
import { useProfileScreenLogic } from '../../hooks/useProfileScreenLogic';
import {
  DocumentsCard,
  FloatingActionButton,
  JobPortalCard,
  LeavesCard,
  PersonalDataCard,
  ProfileHeader,
  RosterCard,
} from '../components';
import { createProfileScreenStyles } from '../styles/ProfileScreenStyles';

const ProfileScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createProfileScreenStyles(colors, isRTL);
  const {
    handleNotificationPress,
    handlePersonalDataPress,
    handleLeavesPress,
    handleDocumentsPress,
    handleRosterPress,
    handleJobPortalPress,
    handleFloatingActionPress,
    handleLogoutPress,
    employeeDetails,
  } = useProfileScreenLogic();

  return (
    <ThemedView variant="background" style={styles.container}>
      {/* Header with Gradient */}
      <ProfileHeader onNotificationPress={handleNotificationPress} />

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Personal Data Card */}
        <PersonalDataCard
          onPress={handlePersonalDataPress}
          name={employeeDetails?.NameInfo?.FirstName || ''}
          role={
            employeeDetails?.WorkRelationshipInfo[0]?.Assignments[0]
              ?.PositionName || ''
          }
        />

        {/* Leaves Card */}
        <LeavesCard
          onPress={handleLeavesPress}
          handleRedirectIcon={handleLeavesPress}
          approvedDays={10}
          pendingDays={3}
          daysOffLeft={17}
          totalDaysOff={30}
        />

        {/* Documents and Roster Row */}
        <ThemedView style={styles.rowContainer} overrideTheme>
          <ThemedView style={styles.halfWidth} overrideTheme>
            <DocumentsCard onPress={handleDocumentsPress} />
          </ThemedView>
          <ThemedView style={styles.halfWidth} overrideTheme>
            <RosterCard onPress={handleRosterPress} />
          </ThemedView>
        </ThemedView>

        {/* Job Portal Card */}
        <JobPortalCard onPress={handleJobPortalPress} applicationsOpen={2} />

        {/* Logout Button */}
        <ThemedButton
          variant="outline"
          style={styles.logoutButton}
          onPress={handleLogoutPress}
          customBackgroundColor="transparent"
          customBorderColor={colors.PRIMARY}
          customTextColor={colors.PRIMARY}
          overrideTheme
          leftComponent={
            <LogoutIcon
              width={styles.LogoutIcon.fontSize}
              height={styles.LogoutIcon.fontSize}
              color={styles.LogoutIcon.color}
              style={styles.LogoutIconStyles}
            />
          }
        >
          {t('profile.logout', 'Logout')}
        </ThemedButton>

        {/* Bottom Spacer for FAB */}
        <ThemedView style={styles.bottomSpacer} overrideTheme />
      </ScrollView>

      {/* Floating Action Button */}
      {/* <FloatingActionButton onPress={handleFloatingActionPress} /> */}
    </ThemedView>
  );
};

export default ProfileScreen;
