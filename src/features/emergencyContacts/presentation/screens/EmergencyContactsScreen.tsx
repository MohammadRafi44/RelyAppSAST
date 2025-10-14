import { AddIconCircle } from '@assets/svgs';
import ArrowBack from '@component/ArrowBack';
import { ThemedButton } from '@component/ThemedButton';
import { ThemedText } from '@component/ThemedText';
import { ThemedView } from '@component/ThemedView';
import WrapperScreen from '@component/WrapperScreen';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { ETextVariant } from '@visuals/app_fonts';
import React from 'react';
import { ScrollView } from 'react-native';
import EmergencyContactFormSheet from '../components/EmergencyContactFormSheet';
import ErrorSheet from '../components/ErrorSheet';
import SuccessSheet from '../components/SuccessSheet';
import { createEmergencyContactsScreenStyles } from '../styles/emergencyContactsScreenStyles';
import { useEmergencyContactsLogic } from '../../hooks/useEmergencyContactsLogic';

const EmergencyContactsScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { isRTL, t } = useAppLocalization();
  const styles = createEmergencyContactsScreenStyles(colors, isRTL);

  const {
    // Data
    uaeContact: apiUaeContact,
    internationalContact: apiInternationalContact,
    isLoading: apiIsLoading,
    hasError: apiHasError,
    errorMessage: apiErrorMessage,
    isUpdatingContact,
    isCreatingContact,
    isLoadingForm,
    
    // Form State
    currentFormType,
    isEditing,
    editingContact,
    successMessage,
    formErrorMessage,
    errorSubtitle,
    
    // Helper Functions
    getContactFullName,
    getContactPhoneNumber,
    getContactCountryCode,
    getContactRelationship,
    getContactCountry,
    hasContacts,
    convertApiContactToFormData,
    
    // UI Handlers
    handleAddContactPress,
    handleEditContactPress,
    handleFormSubmitPress,
    handleFormCancelPress,
    handleSuccessClosePress,
    handleErrorClosePress,

    // Bottom Sheet Refs
    uaeFormRef,
    internationalFormRef,
    successSheetRef,
    errorSheetRef,
  } = useEmergencyContactsLogic();

  // Show loading state
  if (apiIsLoading) {
    return (
      <WrapperScreen style={styles.container}>
        <ThemedView style={styles.inner} overrideTheme>
          <ThemedView style={styles.header} overrideTheme={true}>
            <ArrowBack />
            <ThemedView variant="surfaceVariant" style={styles.titleContainer}>
              <ThemedText
                style={styles.title}
                size={ETextVariant.Size_07_Weight_500}
              >
                {t('emergencyContacts.title', 'Emergency contacts')}
              </ThemedText>
              <ThemedText
                style={styles.subtitle}
                size={ETextVariant.Size_03_Weight_400}
              >
                {t('emergencyContacts.loading', 'Loading emergency contacts...')}
              </ThemedText>
            </ThemedView>
          </ThemedView>
        </ThemedView>
      </WrapperScreen>
    );
  }

  // Show error state
  if (apiHasError) {
    return (
      <WrapperScreen style={styles.container}>
        <ThemedView style={styles.inner} overrideTheme>
          <ThemedView style={styles.header} overrideTheme={true}>
            <ArrowBack />
            <ThemedView variant="surfaceVariant" style={styles.titleContainer}>
              <ThemedText
                style={styles.title}
                size={ETextVariant.Size_07_Weight_500}
              >
                {t('emergencyContacts.title', 'Emergency contacts')}
              </ThemedText>
              <ThemedText
                style={styles.subtitle}
                size={ETextVariant.Size_03_Weight_400}
              >
                {t('emergencyContacts.error', 'Failed to load emergency contacts')}
              </ThemedText>
            </ThemedView>
          </ThemedView>
        </ThemedView>
      </WrapperScreen>
    );
  }

  return (
    <WrapperScreen style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ThemedView style={styles.inner} overrideTheme>
          <ThemedView style={styles.header} overrideTheme={true}>
            <ArrowBack />
            {/* Title and Subtitle */}
            <ThemedView variant="surfaceVariant" style={styles.titleContainer}>
              <ThemedText
                style={styles.title}
                size={ETextVariant.Size_07_Weight_500}
              >
                {t('emergencyContacts.title', 'Emergency contacts')}
              </ThemedText>
              <ThemedText
                style={styles.subtitle}
                size={ETextVariant.Size_03_Weight_400}
              >
                {t(
                  'emergencyContacts.subtitle',
                  'Here is a breakdown of all your emergency contacts',
                )}
              </ThemedText>
            </ThemedView>
          </ThemedView>
          {/* UAE Emergency Contact Section */}
          <ThemedText
            style={styles.sectionTitle}
            size={ETextVariant.Size_04_Weight_500}
          >
            {t('emergencyContacts.uaeContact')}
          </ThemedText>
          <ThemedView style={styles.contactSection} overrideTheme={true}>
            {apiUaeContact ? (
              <>
                <ThemedView style={styles.contactCard} overrideTheme={true}>
                  <ThemedView style={styles.contactField} overrideTheme={true}>
                    <ThemedText
                      style={styles.contactLabel}
                      size={ETextVariant.Size_03_Weight_400}
                    >
                      {t('emergencyContacts.firstName')}
                    </ThemedText>
                    <ThemedText
                      style={styles.contactValue}
                      size={ETextVariant.Size_03_Weight_500}
                    >
                      {apiUaeContact.NameInfo?.FirstName || ''}
                    </ThemedText>
                  </ThemedView>
                  <ThemedView style={styles.contactField} overrideTheme={true}>
                    <ThemedText
                      style={styles.contactLabel}
                      size={ETextVariant.Size_03_Weight_400}
                    >
                      {t('emergencyContacts.lastName')}
                    </ThemedText>
                    <ThemedText
                      style={styles.contactValue}
                      size={ETextVariant.Size_03_Weight_500}
                    >
                      {apiUaeContact.NameInfo?.LastName || ''}
                    </ThemedText>
                  </ThemedView>
                  <ThemedView style={styles.contactField} overrideTheme={true}>
                    <ThemedText
                      style={styles.contactLabel}
                      size={ETextVariant.Size_03_Weight_400}
                    >
                      {t('emergencyContacts.country')}
                    </ThemedText>
                    <ThemedText
                      style={styles.contactValue}
                      size={ETextVariant.Size_03_Weight_500}
                    >
                      {getContactCountry(apiUaeContact)}
                    </ThemedText>
                  </ThemedView>
                  <ThemedView style={styles.contactField} overrideTheme={true}>
                    <ThemedText
                      style={styles.contactLabel}
                      size={ETextVariant.Size_03_Weight_400}
                    >
                      {t('emergencyContacts.mobileNumber')}
                    </ThemedText>
                    <ThemedText
                      style={styles.contactValue}
                      size={ETextVariant.Size_03_Weight_500}
                    >
                      {getContactCountryCode(apiUaeContact)} {getContactPhoneNumber(apiUaeContact)}
                    </ThemedText>
                  </ThemedView>
                  <ThemedView
                    style={[styles.contactField, styles.removeBottomBorder]}
                    overrideTheme={true}
                  >
                    <ThemedText
                      style={styles.contactLabel}
                      size={ETextVariant.Size_03_Weight_400}
                    >
                      {t('emergencyContacts.relationshipStatus')}
                    </ThemedText>
                    <ThemedText
                      style={styles.contactValue}
                      size={ETextVariant.Size_03_Weight_500}
                    >
                      {getContactRelationship(apiUaeContact)}
                    </ThemedText>
                  </ThemedView>
                </ThemedView>
                 <ThemedButton
                   text={t('emergencyContacts.editDetails')}
                   onPress={() => handleEditContactPress(apiUaeContact)}
                   style={styles.editButton}
                   textStyle={styles.editButtonText}
                   variant="outline"
                 />
              </>
            ) : (
              <>
                <ThemedView
                  style={styles.noContactTextContainer}
                  overrideTheme={true}
                >
                  <ThemedText
                    style={styles.noContactText}
                    size={ETextVariant.Size_02_Weight_400}
                  >
                    {t('emergencyContacts.noUaeContact')}
                  </ThemedText>
                </ThemedView>
                 <ThemedButton
                   text={t('emergencyContacts.addContact')}
                   onPress={() => handleAddContactPress('UAE')}
                   leftComponent={<AddIconCircle color={colors.WHITE} />}
                 />
              </>
            )}
          </ThemedView>

          <ThemedView style={styles.spacing} overrideTheme={true} />

          {/* International Emergency Contact Section */}
          <ThemedText
            style={styles.sectionTitle}
            size={ETextVariant.Size_04_Weight_500}
          >
            {t('emergencyContacts.internationalContact')}
          </ThemedText>
          <ThemedView style={styles.contactSection} overrideTheme={true}>
            {apiInternationalContact ? (
              <>
                <ThemedView style={styles.contactCard} overrideTheme={true}>
                  <ThemedView style={styles.contactField} overrideTheme={true}>
                    <ThemedText
                      style={styles.contactLabel}
                      size={ETextVariant.Size_03_Weight_400}
                    >
                      {t('emergencyContacts.firstName')}
                    </ThemedText>
                    <ThemedText
                      style={styles.contactValue}
                      size={ETextVariant.Size_03_Weight_500}
                    >
                      {apiInternationalContact.NameInfo?.FirstName || ''}
                    </ThemedText>
                  </ThemedView>
                  <ThemedView style={styles.contactField} overrideTheme={true}>
                    <ThemedText
                      style={styles.contactLabel}
                      size={ETextVariant.Size_03_Weight_400}
                    >
                      {t('emergencyContacts.lastName')}
                    </ThemedText>
                    <ThemedText
                      style={styles.contactValue}
                      size={ETextVariant.Size_03_Weight_500}
                    >
                      {apiInternationalContact.NameInfo?.LastName || ''}
                    </ThemedText>
                  </ThemedView>
                  <ThemedView style={styles.contactField} overrideTheme={true}>
                    <ThemedText
                      style={styles.contactLabel}
                      size={ETextVariant.Size_03_Weight_400}
                    >
                      {t('emergencyContacts.country')}
                    </ThemedText>
                    <ThemedText
                      style={styles.contactValue}
                      size={ETextVariant.Size_03_Weight_500}
                    >
                      {getContactCountry(apiInternationalContact)}
                    </ThemedText>
                  </ThemedView>
                  <ThemedView style={styles.contactField} overrideTheme={true}>
                    <ThemedText
                      style={styles.contactLabel}
                      size={ETextVariant.Size_03_Weight_400}
                    >
                      {t('emergencyContacts.mobileNumber')}
                    </ThemedText>
                    <ThemedText
                      style={styles.contactValue}
                      size={ETextVariant.Size_03_Weight_500}
                    >
                      {getContactCountryCode(apiInternationalContact)} {getContactPhoneNumber(apiInternationalContact)}
                    </ThemedText>
                  </ThemedView>
                  <ThemedView
                    style={[styles.contactField, styles.removeBottomBorder]}
                    overrideTheme={true}
                  >
                    <ThemedText
                      style={styles.contactLabel}
                      size={ETextVariant.Size_03_Weight_400}
                    >
                      {t('emergencyContacts.relationshipStatus')}
                    </ThemedText>
                    <ThemedText
                      style={styles.contactValue}
                      size={ETextVariant.Size_03_Weight_500}
                    >
                      {getContactRelationship(apiInternationalContact)}
                    </ThemedText>
                  </ThemedView>
                </ThemedView>
                 <ThemedButton
                   text={t('emergencyContacts.editDetails')}
                   onPress={() => handleEditContactPress(apiInternationalContact)}
                   style={styles.editButton}
                   textStyle={styles.editButtonText}
                   variant="outline"
                 />
              </>
            ) : (
              <>
                <ThemedView
                  style={styles.noContactTextContainer}
                  overrideTheme={true}
                >
                  <ThemedText
                    style={styles.noContactText}
                    size={ETextVariant.Size_02_Weight_400}
                  >
                    {t('emergencyContacts.noInternationalContact')}
                  </ThemedText>
                </ThemedView>
                 <ThemedButton
                   text={t('emergencyContacts.addContact')}
                   onPress={() => handleAddContactPress('International')}
                   leftComponent={<AddIconCircle color={colors.WHITE} />}
                 />
              </>
            )}
          </ThemedView>
           {/* UAE Contact Form Bottom Sheet */}
           <EmergencyContactFormSheet
             bottomSheetRef={uaeFormRef}
             contactType="UAE"
             initialData={
               isEditing && editingContact?.type === 'UAE' && apiUaeContact
                 ? convertApiContactToFormData(apiUaeContact)
                 : undefined
             }
             onSubmit={handleFormSubmitPress}
             onCancel={handleFormCancelPress}
             isLoading={isLoadingForm || isUpdatingContact || isCreatingContact}
           />

          {/* International Contact Form Bottom Sheet */}
          <EmergencyContactFormSheet
            bottomSheetRef={internationalFormRef}
            contactType="International"
            initialData={
              isEditing && editingContact?.type === 'International' && apiInternationalContact
                ? convertApiContactToFormData(apiInternationalContact)
                : undefined
            }
            onSubmit={handleFormSubmitPress}
            onCancel={handleFormCancelPress}
            isLoading={isLoadingForm || isUpdatingContact || isCreatingContact}
          />

          {/* Success Sheet */}
          <SuccessSheet
            bottomSheetRef={successSheetRef}
            title={successMessage}
            subtitle={t('emergencyContacts.success.subtitle')}
            onClose={handleSuccessClosePress}
          />

          {/* Error Sheet */}
          <ErrorSheet
            bottomSheetRef={errorSheetRef}
            title={formErrorMessage}
            subtitle={errorSubtitle}
            onClose={handleErrorClosePress}
          />
        </ThemedView>
      </ScrollView>
    </WrapperScreen>
  );
};

export default EmergencyContactsScreen;
