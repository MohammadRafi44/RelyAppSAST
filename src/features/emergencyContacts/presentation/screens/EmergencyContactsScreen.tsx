import { AddIconCircle } from '@assets/svgs';
import ArrowBack from '@component/ArrowBack';
import { ThemedButton } from '@component/ThemedButton';
import { ThemedText } from '@component/ThemedText';
import { ThemedView } from '@component/ThemedView';
import WrapperScreen from '@component/WrapperScreen';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ETextVariant } from '@visuals/app_fonts';
import React, { useRef, useState } from 'react';
import { ScrollView } from 'react-native';
import {
  EmergencyContact,
  EmergencyContactFormData,
} from '../../types/emergency_contact_types';
import EmergencyContactFormSheet from '../components/EmergencyContactFormSheet';
import ErrorSheet from '../components/ErrorSheet';
import SuccessSheet from '../components/SuccessSheet';
import { createEmergencyContactsScreenStyles } from '../styles/emergencyContactsScreenStyles';
import { useEmergencyContactsLogic } from '../../hooks/useEmergencyContactsLogic';

const EmergencyContactsScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { isRTL, t } = useAppLocalization();
  const styles = createEmergencyContactsScreenStyles(colors, isRTL);

      // Use the API hook
      const {
        uaeContact: apiUaeContact,
        internationalContact: apiInternationalContact,
        isLoading: apiIsLoading,
        hasError: apiHasError,
        errorMessage: apiErrorMessage,
        isUpdatingContact,
        isCreatingContact,
        getContactFullName,
        getContactPhoneNumber,
        getContactCountryCode,
        getContactRelationship,
        getContactCountry,
        hasContacts,
        handleUpdateEmergencyContact,
        handleCreateEmergencyContact,
      } = useEmergencyContactsLogic();

  // State for contacts (keeping for backward compatibility with form handling)
  const [uaeContact, setUaeContact] = useState<EmergencyContact | null>(null);
  const [internationalContact, setInternationalContact] =
    useState<EmergencyContact | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Bottom sheet refs
  const uaeFormRef = useRef<BottomSheetModal>(null);
  const internationalFormRef = useRef<BottomSheetModal>(null);
  const successSheetRef = useRef<BottomSheetModal>(null);
  const errorSheetRef = useRef<BottomSheetModal>(null);

  // State for form management
  const [currentFormType, setCurrentFormType] = useState<
    'UAE' | 'International'
  >('UAE');
  const [isEditing, setIsEditing] = useState(false);
  const [editingContact, setEditingContact] = useState<EmergencyContact | null>(
    null,
  );

  // State for success/error messages
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [errorSubtitle, setErrorSubtitle] = useState('');

  const handleAddContact = (type: 'UAE' | 'International') => {
    setCurrentFormType(type);
    setIsEditing(false);
    setEditingContact(null);

    if (type === 'UAE') {
      uaeFormRef.current?.present();
    } else {
      internationalFormRef.current?.present();
    }
  };

  const handleEditContact = (contact: EmergencyContact) => {
    setCurrentFormType(contact.type);
    setIsEditing(true);
    setEditingContact(contact);

    if (contact.type === 'UAE') {
      uaeFormRef.current?.present();
    } else {
      internationalFormRef.current?.present();
    }
  };

  // Helper function to convert API contact to form data
  const convertApiContactToFormData = (apiContact: any): EmergencyContactFormData => {
    const countryCode = apiContact.PhoneInfo?.[0]?.CountryCode || '';
    return {
      firstName: apiContact.NameInfo?.FirstName || '',
      lastName: apiContact.NameInfo?.LastName || '',
      country: apiContact.Country || '',
      countryCode: countryCode,
      prefix: countryCode ? `+${countryCode}` : '', // Add + prefix to country code
      mobileNumber: apiContact.PhoneInfo?.[0]?.Number || '',
      relationshipStatus: apiContact.RelationshipInfo?.[0]?.Status || '',
    };
  };

  const closeAllSheets = () => {
    successSheetRef.current?.dismiss();
    errorSheetRef.current?.dismiss();
  };

  const handleFormSubmit = async (formData: EmergencyContactFormData) => {
    setIsLoading(true);
    closeAllSheets();

        try {
          if (isEditing && editingContact) {
            // Update existing contact using real API
            const currentApiContact = currentFormType === 'UAE' ? apiUaeContact : apiInternationalContact;

            if (!currentApiContact) {
              throw new Error('Contact not found');
            }

            const result = await handleUpdateEmergencyContact(currentApiContact, formData);

            if (!result.success) {
              throw new Error(result.error);
            }
          } else {
            // Add new contact using real API
            const result = await handleCreateEmergencyContact(formData);

            if (!result.success) {
              throw new Error(result.error);
            }

            // Note: The contact list will be automatically refreshed due to invalidatesTags
            // No need to manually update local state
          }

      // Close form
      if (currentFormType === 'UAE') {
        uaeFormRef.current?.dismiss();
      } else {
        internationalFormRef.current?.dismiss();
      }

      // Show success message
      const successKey = isEditing
        ? `emergencyContacts.success.${currentFormType.toLowerCase()}Updated`
        : `emergencyContacts.success.${currentFormType.toLowerCase()}Added`;
      setSuccessMessage(t(successKey));
      setTimeout(() => {
        successSheetRef.current?.present();
      }, 100);
    } catch (err) {
      console.error('Failed to save emergency contact:', err);

      // Close form
      if (currentFormType === 'UAE') {
        uaeFormRef.current?.dismiss();
      } else {
        internationalFormRef.current?.dismiss();
      }

      // Show error message
      const errorKey = `emergencyContacts.error.${currentFormType.toLowerCase()}Failed`;
      setErrorMessage(t(errorKey));
      setErrorSubtitle(t('emergencyContacts.error.subtitle'));
      setTimeout(() => {
        errorSheetRef.current?.present();
      }, 100);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormCancel = () => {
    if (currentFormType === 'UAE') {
      uaeFormRef.current?.dismiss();
    } else {
      internationalFormRef.current?.dismiss();
    }
  };

  const handleSuccessClose = () => {
    successSheetRef.current?.dismiss();
  };

  const handleErrorClose = () => {
    errorSheetRef.current?.dismiss();
  };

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
                  onPress={() => {
                    // Convert API contact to legacy format for editing
                    const legacyContact: EmergencyContact = {
                      id: apiUaeContact.ContactId,
                      firstName: apiUaeContact.NameInfo?.FirstName || '',
                      lastName: apiUaeContact.NameInfo?.LastName || '',
                      country: getContactCountry(apiUaeContact),
                      countryCode: getContactCountryCode(apiUaeContact),
                      prefix: getContactCountryCode(apiUaeContact),
                      mobileNumber: getContactPhoneNumber(apiUaeContact),
                      relationshipStatus: getContactRelationship(apiUaeContact),
                      type: 'UAE',
                      createdAt: apiUaeContact.CreationDate,
                      updatedAt: apiUaeContact.CreationDate,
                    };
                    handleEditContact(legacyContact);
                  }}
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
                  onPress={() => handleAddContact('UAE')}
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
                  onPress={() => {
                    // Convert API contact to legacy format for editing
                    const legacyContact: EmergencyContact = {
                      id: apiInternationalContact.ContactId,
                      firstName: apiInternationalContact.NameInfo?.FirstName || '',
                      lastName: apiInternationalContact.NameInfo?.LastName || '',
                      country: getContactCountry(apiInternationalContact),
                      countryCode: getContactCountryCode(apiInternationalContact),
                      prefix: getContactCountryCode(apiInternationalContact),
                      mobileNumber: getContactPhoneNumber(apiInternationalContact),
                      relationshipStatus: getContactRelationship(apiInternationalContact),
                      type: 'International',
                      createdAt: apiInternationalContact.CreationDate,
                      updatedAt: apiInternationalContact.CreationDate,
                    };
                    handleEditContact(legacyContact);
                  }}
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
                  onPress={() => handleAddContact('International')}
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
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
              isLoading={isLoading || isUpdatingContact || isCreatingContact}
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
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
              isLoading={isLoading || isUpdatingContact || isCreatingContact}
          />

          {/* Success Sheet */}
          <SuccessSheet
            bottomSheetRef={successSheetRef}
            title={successMessage}
            subtitle={t('emergencyContacts.success.subtitle')}
            onClose={handleSuccessClose}
          />

          {/* Error Sheet */}
          <ErrorSheet
            bottomSheetRef={errorSheetRef}
            title={errorMessage}
            subtitle={errorSubtitle}
            onClose={handleErrorClose}
          />
        </ThemedView>
      </ScrollView>
    </WrapperScreen>
  );
};

export default EmergencyContactsScreen;
