import React from 'react';
import { ScrollView, TouchableOpacity } from 'react-native';
import { ThemedView, ThemedText, ScreenHeader } from '@core/components';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { createProfileEditStyles } from '../styles';
import { ProfileInfoCard, ProfileDataItem, ProfileAvatar } from '../components';
import WrapperScreen from '@component/WrapperScreen';
import { UserIcon, HealthIcon, MultiUserIcon, EditIcon } from '@assets/svgs';

const ProfileEditScreen: React.FC = () => {
  const { colors, isDark } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createProfileEditStyles(colors, isRTL);

  const handleBackPress = () => {
    console.log('Back pressed');
    // Navigation.goBack();
  };

  const handleHelpPress = () => {
    console.log('Help pressed');
  };

  const handlePersonalDetailsPress = () => {
    console.log('Personal details pressed');
  };

  const handleEmergencyContactPress = () => {
    console.log('Emergency contact pressed');
  };

  const handleHealthInsurancePress = () => {
    console.log('Health insurance pressed');
    // Navigation.navigate('HealthInsuranceScreen');
  };

  const handleProfileImagePress = () => {
    console.log('Profile image edit pressed');
  };

  return (
    <WrapperScreen style={styles.container}>
      {/* Header */}
      <ScreenHeader
        onBackPress={handleBackPress}
        onHelpPress={handleHelpPress}
      />

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Section */}
        <ThemedView
          variant="background"
          style={styles.profileSection}
          overrideTheme
        >
          <ThemedView
            variant="background"
            style={styles.profileImageContainer}
            overrideTheme
          >
            <ProfileAvatar
              name={t('profile.personalData.name', 'Salem Haddad')}
              size={styles.profileImage.width}
              avatarBackgroundColor={colors.DEEP_PURPLE}
              //   imageUri="https://via.placeholder.com/80x80/DE0090/FFFFFF?text=SH"
            />
            <TouchableOpacity
              style={styles.editImageButton}
              onPress={handleProfileImagePress}
            >
              <EditIcon
                width={styles.editImageIcon.fontSize}
                height={styles.editImageIcon.fontSize}
                color={colors.BACKGROUND}
              />
            </TouchableOpacity>
          </ThemedView>

          <ThemedView
            variant="background"
            style={styles.profileInfo}
            overrideTheme
          >
            <ThemedText style={styles.profileName}>
              {t('profile.personalData.name', 'Salem Haddad')}
            </ThemedText>
            <ThemedText style={styles.profileRole}>
              {t('profile.personalData.role', 'Technician')}
            </ThemedText>
          </ThemedView>
        </ThemedView>

        {/* ID and Contact Information */}
        <ThemedView
          variant="background"
          style={styles.sectionContainer}
          overrideTheme
        >
          <ThemedText style={styles.sectionTitle}>
            {t('profile.edit.idAndContact', 'ID and contact information')}
          </ThemedText>
          <ProfileInfoCard
            emiratesId="123456"
            employeeId="987654"
            mobileNumber="+971 789 578 389"
          />
        </ThemedView>

        {/* My Data Section */}
        <ThemedView
          variant="background"
          style={styles.sectionContainer}
          overrideTheme
        >
          <ThemedText style={styles.sectionTitle}>
            {t('profile.edit.myData', 'My data')}
          </ThemedText>

          <ProfileDataItem
            icon={
              <UserIcon
                width={styles.dataCardsIcon.fontSize}
                height={styles.dataCardsIcon.fontSize}
                color={isDark ? colors.PRIMARY : colors.DEEP_PURPLE}
              />
            }
            title={t('profile.edit.personalDetails', 'Personal details')}
            subtitle={t(
              'profile.edit.personalDetailsSubtitle',
              'Date of birth, country, blood group, passport number...',
            )}
            onPress={handlePersonalDetailsPress}
          />

          <ProfileDataItem
            icon={
              <MultiUserIcon
                width={styles.dataCardsIcon.fontSize}
                height={styles.dataCardsIcon.fontSize}
                color={isDark ? colors.PRIMARY : colors.DEEP_PURPLE}
              />
            }
            title={t('profile.edit.emergencyContact', 'Emergency contact')}
            subtitle={t(
              'profile.edit.emergencyContactSubtitle',
              'UAE and international emergency contact',
            )}
            onPress={handleEmergencyContactPress}
          />

          <ProfileDataItem
            icon={
              <HealthIcon
                width={styles.dataCardsIcon.fontSize}
                height={styles.dataCardsIcon.fontSize}
                color={isDark ? colors.PRIMARY : colors.DEEP_PURPLE}
              />
            }
            title={t('profile.edit.healthInsurance', 'Health insurance')}
            subtitle={t(
              'profile.edit.healthInsuranceSubtitle',
              'Provider name and card number',
            )}
            onPress={handleHealthInsurancePress}
          />
        </ThemedView>
      </ScrollView>
    </WrapperScreen>
  );
};

export default ProfileEditScreen;
