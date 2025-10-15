import { EditIcon, HealthIcon, MultiUserIcon, UserIcon } from '@assets/svgs';
import ArrowBack from '@component/ArrowBack';
import WrapperScreen from '@component/WrapperScreen';
import { ThemedText, ThemedView } from '@core/components';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { ETextVariant } from '@visuals/app_fonts';
import React from 'react';
import { ScrollView, TouchableOpacity } from 'react-native';
import { PictureBottomSheet } from '@core/components';
import { createProfileEditStyles } from '../styles';
import { ProfileInfoCard, ProfileDataItem, ProfileAvatar } from '../components';
import { useProfileEditScreenLogic } from '../../hooks/useProfileEditScreenLogic';

const ProfileEditScreen: React.FC = () => {
  const { colors, isDark } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createProfileEditStyles(colors, isRTL);
  const {
    profilePictureBottomSheetRef,
    isSelecting,
    isUpdatingProfile,
    handleProfileImagePress,
    handlePersonalDetailsPress,
    handleEmergencyContactPress,
    handleHealthInsurancePress,
    handleCameraPress,
    handleGalleryPress,
    handleFilesPress,
    handleDrivePress,
    employeeDetailsData,
    isLoadingEmployeeDetails,
    employeeDetailsError, 
  } = useProfileEditScreenLogic();

  // Helper function to get employee name
  const getEmployeeName = () => {
    if (isLoadingEmployeeDetails) return 'Loading...';
    if (employeeDetailsError) return '';
    if (!employeeDetailsData?.NameInfo) return '';
    
    const { FirstName, LastName, MiddleName } = employeeDetailsData.NameInfo;
    return [FirstName, MiddleName, LastName].filter(Boolean).join(' ') || '';
  };

  // Helper function to get employee role
  const getEmployeeRole = () => {
    if (isLoadingEmployeeDetails) return 'Loading...';
    if (employeeDetailsError) return '';
    if (!employeeDetailsData?.WorkRelationshipInfo?.[0]?.Assignments?.[0]?.PositionName) {
      return '';
    }
    return employeeDetailsData.WorkRelationshipInfo[0].Assignments[0].PositionName;
  };

  // Helper function to get phone number
  const getPhoneNumber = () => {
    if (isLoadingEmployeeDetails) return 'Loading...';
    if (employeeDetailsError) return '';
    if (!employeeDetailsData?.PhoneInfo?.[0]?.PhoneNumber) {
      return '';
    }
    return employeeDetailsData.PhoneInfo[0].PhoneNumber;
  };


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
                name={getEmployeeName()}
                size={styles.profileImage.width}
                avatarBackgroundColor={colors.DEEP_PURPLE}
                isUploading={isUpdatingProfile}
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
                {getEmployeeName()}
              </ThemedText>
              <ThemedText
                style={styles.profileRole}
                size={ETextVariant.Size_03_Weight_400}
              >
                {getEmployeeRole()}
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
              emiratesId={isLoadingEmployeeDetails ? 'Loading...' : (employeeDetailsData?.EmiratesID || '')}
              employeeId={isLoadingEmployeeDetails ? 'Loading...' : (employeeDetailsData?.EmployeeNumber || '')}
              mobileNumber={getPhoneNumber()}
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
        
      </ScrollView>
      <PictureBottomSheet
          bottomSheetRef={profilePictureBottomSheetRef as any}
          onCameraPress={handleCameraPress}
          onGalleryPress={handleGalleryPress}
          onFilesPress={handleFilesPress}
          onDrivePress={handleDrivePress}
          isSelecting={isSelecting}
        />
    </WrapperScreen>
  );
};

export default ProfileEditScreen;
