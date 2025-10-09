import { EditIcon, HealthIcon, MultiUserIcon, UserIcon } from '@assets/svgs';
import ArrowBack from '@component/ArrowBack';
import WrapperScreen from '@component/WrapperScreen';
import { ThemedText, ThemedView } from '@core/components';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { ETextVariant } from '@visuals/app_fonts';
import React from 'react';
import { ScrollView, TouchableOpacity } from 'react-native';
import { PictureBottomSheet } from '@core/components';
import {} from '@core/hooks';
import { createProfileEditStyles } from '../styles';
import { ProfileInfoCard, ProfileDataItem, ProfileAvatar } from '../components';
import { useProfileEditScreenLogic } from '../../hooks/useProfileEditScreenLogic';

const ProfileEditScreen: React.FC = () => {
  const { colors, isDark } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createProfileEditStyles(colors, isRTL);
  const {
    profilePictureBottomSheetRef,
    selectedImage,
    isSelecting,
    handleProfileImagePress,
    handlePersonalDetailsPress,
    handleEmergencyContactPress,
    handleHealthInsurancePress,
    handleCameraPress,
    handleGalleryPress,
    handleFilesPress,
    handleDrivePress,
  } = useProfileEditScreenLogic();

  return (
    <WrapperScreen style={styles.container}>
      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <ThemedView style={styles.inner} overrideTheme>
          {/* Header */}
          <ArrowBack />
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
                imageUri={selectedImage?.uri}
              />
              <TouchableOpacity
                style={styles.editImageButton}
                onPress={handleProfileImagePress}
              >
                <EditIcon color={colors.BACKGROUND} />
              </TouchableOpacity>
            </ThemedView>

            <ThemedView
              variant="background"
              style={styles.profileInfo}
              overrideTheme
            >
              <ThemedText
                style={styles.profileName}
                size={ETextVariant.Size_06_Weight_500}
              >
                {t('profile.personalData.name', 'Salem Haddad')}
              </ThemedText>
              <ThemedText
                style={styles.profileRole}
                size={ETextVariant.Size_03_Weight_400}
              >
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
            <ThemedText
              style={styles.sectionTitle}
              size={ETextVariant.Size_04_Weight_500}
            >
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
            <ThemedText
              style={styles.sectionTitle}
              size={ETextVariant.Size_04_Weight_500}
            >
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
            {/* Profile Picture Selection Bottom Sheet */}
          </ThemedView>
        </ThemedView>
        <PictureBottomSheet
          bottomSheetRef={profilePictureBottomSheetRef as any}
          onCameraPress={handleCameraPress}
          onGalleryPress={handleGalleryPress}
          onFilesPress={handleFilesPress}
          onDrivePress={handleDrivePress}
          isSelecting={isSelecting}
        />
      </ScrollView>
    </WrapperScreen>
  );
};

export default ProfileEditScreen;
