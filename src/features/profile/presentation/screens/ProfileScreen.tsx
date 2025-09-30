import React from 'react';
import { ScrollView, View } from 'react-native';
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

const ProfileScreen = () => {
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
    console.log('Documents pressed');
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
        <View style={styles.rowContainer}>
          <View style={styles.halfWidth}>
            <DocumentsCard onPress={handleDocumentsPress} />
          </View>
          <View style={styles.halfWidth}>
            <RosterCard onPress={handleRosterPress} />
          </View>
        </View>

        {/* Job Portal Card */}
        <JobPortalCard
          onPress={handleJobPortalPress}
          applicationsOpen={2}
        />

        {/* Logout Button */}
        <ThemedButton
          variant="outline"
          size="large"
          style={styles.logoutButton}
          onPress={handleLogoutPress}
          customBackgroundColor="transparent"
          customBorderColor={colors.PRIMARY}
          customTextColor={colors.PRIMARY}
        >
          🚪 {t('profile.logout', 'Logout')}
        </ThemedButton>

        {/* Bottom Spacer for FAB */}
        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* Floating Action Button */}
      <FloatingActionButton onPress={handleFloatingActionPress} />
    </ThemedView>
  );
};

export default ProfileScreen;
