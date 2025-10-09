import React from 'react';
import { ScrollView } from 'react-native';
import { ThemedView, ThemedButton } from '@core/components';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { createProfileScreenStyles } from '../styles/ProfileScreenStyles';
import {
  ProfileHeader,
  PersonalDataCard,
  LeavesCard,
  DocumentsCard,
  RosterCard,
  JobPortalCard,
  FloatingActionButton,
} from '../components';
import { LogoutIcon } from '@assets/svgs';
import { navigate } from '@routes/navigation_handler';
import routes from '@routes/routes';

const ProfileScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createProfileScreenStyles(colors, isRTL);

  const handleNotificationPress = () => {
    console.log('Notification pressed');
  };

  const handlePersonalDataPress = () => {
    console.log('Personal data pressed');
  };

  const handlePersonalDetailsPress = () => {
    console.log('Personal details pressed');
  };

  const handleHealthInsurancePress = () => {
    console.log('Health insurance pressed');
  };

  const handleEmergencyContactPress = () => {
    console.log('Emergency contact pressed');
  };

  const handleLeavesPress = () => {
    console.log('Leaves pressed');
  };

  const handleDocumentsPress = () => {
    navigate(routes.DOCUMENT_SCREEN);
  };

  const handleRosterPress = () => {
    console.log('Roster pressed');
  };

  const handleJobPortalPress = () => {
    console.log('Job portal pressed');
  };

  const handleFloatingActionPress = () => {
    console.log('Floating action pressed');
  };

  const handleLogoutPress = () => {
    console.log('Logout pressed');
  };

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
          onPersonalDetailsPress={handlePersonalDetailsPress}
          onHealthInsurancePress={handleHealthInsurancePress}
          onEmergencyContactPress={handleEmergencyContactPress}
        />

        {/* Leaves Card */}
        <LeavesCard
          onPress={handleLeavesPress}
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
