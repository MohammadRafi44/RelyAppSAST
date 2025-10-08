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

const EmergencyContactsScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { isRTL, t } = useAppLocalization();
  const styles = createEmergencyContactsScreenStyles(colors, isRTL);

  // State for contacts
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

  const closeAllSheets = () => {
    successSheetRef.current?.dismiss();
    errorSheetRef.current?.dismiss();
  };

  const handleFormSubmit = async (formData: EmergencyContactFormData) => {
    setIsLoading(true);
    closeAllSheets();

    try {
      // Simulate API call with random success/failure for demo
      await new Promise<void>(resolve => setTimeout(resolve, 1000));

      // Randomly simulate success or failure for demo
      const isSuccess = Math.random() > 0.3;

      if (!isSuccess) {
        throw new Error('Simulated API error');
      }

      const contactData: EmergencyContact = {
        id:
          isEditing && editingContact
            ? editingContact.id
            : Date.now().toString(),
        ...formData,
        type: currentFormType,
        createdAt:
          isEditing && editingContact
            ? editingContact.createdAt
            : new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      if (currentFormType === 'UAE') {
        setUaeContact(contactData);
      } else {
        setInternationalContact(contactData);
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
            {uaeContact ? (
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
                      {uaeContact.firstName}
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
                      {uaeContact.lastName}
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
                      {uaeContact.country}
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
                      {uaeContact.prefix} {uaeContact.mobileNumber}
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
                      {uaeContact.relationshipStatus}
                    </ThemedText>
                  </ThemedView>
                </ThemedView>
                <ThemedButton
                  text={t('emergencyContacts.editDetails')}
                  onPress={() => handleEditContact(uaeContact)}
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
            {internationalContact ? (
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
                      {internationalContact.firstName}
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
                      {internationalContact.lastName}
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
                      {internationalContact.country}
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
                      {internationalContact.prefix}{' '}
                      {internationalContact.mobileNumber}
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
                      {internationalContact.relationshipStatus}
                    </ThemedText>
                  </ThemedView>
                </ThemedView>
                <ThemedButton
                  text={t('emergencyContacts.editDetails')}
                  onPress={() => handleEditContact(internationalContact)}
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
              isEditing && editingContact?.type === 'UAE'
                ? editingContact
                : undefined
            }
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
            isLoading={isLoading}
          />

          {/* International Contact Form Bottom Sheet */}
          <EmergencyContactFormSheet
            bottomSheetRef={internationalFormRef}
            contactType="International"
            initialData={
              isEditing && editingContact?.type === 'International'
                ? editingContact
                : undefined
            }
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
            isLoading={isLoading}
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
