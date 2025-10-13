import React, { useState, useEffect, useRef } from 'react';
import { TouchableOpacity, Keyboard } from 'react-native';
import {
  BottomSheetModal,
  BottomSheetBackdrop,
  BottomSheetScrollView,
} from '@gorhom/bottom-sheet';
import { ThemedView } from '@component/ThemedView';
import { ThemedText } from '@component/ThemedText';
import { ThemedButton } from '@component/ThemedButton';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { EmergencyContactFormData } from '../../types/emergency_contact_types';
import FloatingLabelInput from './FloatingLabelInput';
import FloatingLabelPhoneInput from './FloatingLabelPhoneInput';
import CountryDropdown from './CountryDropdown';
import { createEmergencyContactFormSheetStyles } from '../styles/emergencyContactFormSheetStyles';
import { CloseIcon } from '@assets/svgs';
import { ETextVariant } from '@visuals/app_fonts';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface EmergencyContactFormSheetProps {
  bottomSheetRef: React.RefObject<BottomSheetModal | null>;
  contactType: 'UAE' | 'International';
  initialData?: EmergencyContactFormData;
  onSubmit: (data: EmergencyContactFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

const EmergencyContactFormSheet: React.FC<EmergencyContactFormSheetProps> = ({
  bottomSheetRef,
  contactType,
  initialData,
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  const { colors } = useAppTheme();
  const { isRTL, t } = useAppLocalization();
  const insets = useSafeAreaInsets();
  const styles = createEmergencyContactFormSheetStyles(colors, isRTL, insets);

  const [formData, setFormData] = useState<EmergencyContactFormData>({
    firstName: initialData?.firstName || '',
    lastName: initialData?.lastName || '',
    country:
      initialData?.country ||
      (contactType === 'UAE' ? 'United Arab Emirates' : ''),
    countryCode:
      initialData?.countryCode || (contactType === 'UAE' ? 'AE' : ''),
    prefix: initialData?.prefix || (contactType === 'UAE' ? '+971' : ''),
    mobileNumber: initialData?.mobileNumber || '',
    relationshipStatus: initialData?.relationshipStatus || '',
  });

  const [errors, setErrors] = useState<Partial<EmergencyContactFormData>>({});
  const isInitializedRef = useRef(false);
  const previousInitialDataRef = useRef<EmergencyContactFormData | undefined>(undefined);

  // Update form data when initialData changes, but only when modal opens or data actually changes
  useEffect(() => {
    // Check if initialData has actually changed by comparing key fields
    const hasDataChanged = !previousInitialDataRef.current || 
      previousInitialDataRef.current.firstName !== initialData?.firstName ||
      previousInitialDataRef.current.lastName !== initialData?.lastName ||
      previousInitialDataRef.current.country !== initialData?.country ||
      previousInitialDataRef.current.mobileNumber !== initialData?.mobileNumber ||
      previousInitialDataRef.current.relationshipStatus !== initialData?.relationshipStatus;
    
    if (!isInitializedRef.current || hasDataChanged) {
      if (initialData) {
        setFormData({
          firstName: initialData.firstName || '',
          lastName: initialData.lastName || '',
          country: initialData.country || (contactType === 'UAE' ? 'United Arab Emirates' : ''),
          countryCode: initialData.countryCode || (contactType === 'UAE' ? 'AE' : ''),
          prefix: initialData.prefix || (contactType === 'UAE' ? '+971' : ''),
          mobileNumber: initialData.mobileNumber || '',
          relationshipStatus: initialData.relationshipStatus || '',
        });
      } else {
        // Reset form when no initial data
        setFormData({
          firstName: '',
          lastName: '',
          country: contactType === 'UAE' ? 'United Arab Emirates' : '',
          countryCode: contactType === 'UAE' ? 'AE' : '',
          prefix: contactType === 'UAE' ? '+971' : '',
          mobileNumber: '',
          relationshipStatus: '',
        });
      }
      // Clear errors when data changes
      setErrors({});
      
      // Update refs
      isInitializedRef.current = true;
      previousInitialDataRef.current = initialData;
    }
  }, [initialData, contactType]);

  const handleInputChange = (
    field: keyof EmergencyContactFormData,
    value: string,
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  // Reset form state when modal is dismissed
  const handleCancel = () => {
    // Reset the initialization flag so form can be re-initialized next time
    isInitializedRef.current = false;
    previousInitialDataRef.current = undefined;
    onCancel();
  };

  const handleCountrySelect = (country: {
    code: string;
    name: string;
    prefix: string;
  }) => {
    setFormData(prev => ({
      ...prev,
      country: country.name,
      countryCode: country.code,
      prefix: country.prefix,
    }));
    // Clear country and prefix errors
    if (errors.country) {
      setErrors(prev => ({ ...prev, country: undefined }));
    }
    if (errors.prefix) {
      setErrors(prev => ({ ...prev, prefix: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<EmergencyContactFormData> = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = t('emergencyContacts.validation.firstNameRequired');
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = t('emergencyContacts.validation.lastNameRequired');
    }

    if (!formData.country.trim()) {
      newErrors.country = t('emergencyContacts.validation.countryRequired');
    }

    if (!formData.prefix.trim()) {
      newErrors.prefix = t('emergencyContacts.validation.prefixRequired');
    }

    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = t(
        'emergencyContacts.validation.mobileNumberRequired',
      );
    } else if (!/^\d{9,15}$/.test(formData.mobileNumber.replace(/\s/g, ''))) {
      newErrors.mobileNumber = t(
        'emergencyContacts.validation.mobileNumberInvalid',
      );
    }

    // If either prefix or mobile number has error, show error for mobile number field
    if (newErrors.prefix || newErrors.mobileNumber) {
      newErrors.mobileNumber = newErrors.prefix || newErrors.mobileNumber;
      delete newErrors.prefix;
    }

    if (!formData.relationshipStatus.trim()) {
      newErrors.relationshipStatus = t(
        'emergencyContacts.validation.relationshipRequired',
      );
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onSubmit(formData);
      // Reset the initialization flag after successful submit
      isInitializedRef.current = false;
      previousInitialDataRef.current = undefined;
    }
  };

  const renderBackdrop = (props: any) => (
    <BottomSheetBackdrop
      {...props}
      disappearsOnIndex={-1}
      appearsOnIndex={0}
      opacity={0.5}
    />
  );

  const onChange = (index: number) => {
    if (index === -1) {
      console.log('index', index);
      Keyboard.dismiss();
      setErrors({});
      // Reset the initialization flag when modal is dismissed
      isInitializedRef.current = false;
      previousInitialDataRef.current = undefined;
    }
  };

  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      onChange={onChange}
      enableDynamicSizing
      backdropComponent={renderBackdrop}
      enablePanDownToClose
      enableOverDrag
      backgroundStyle={styles.bottomSheetBackground}
      handleIndicatorStyle={styles.handleIndicator}
      android_keyboardInputMode="adjustPan"
      enableBlurKeyboardOnGesture={true}
    >
      <BottomSheetScrollView style={styles.formContainer}>
        <ThemedView style={styles.header} overrideTheme={true}>
          <TouchableOpacity onPress={handleCancel} style={styles.closeButton}>
            <CloseIcon color={colors.ON_SURFACE_VARIANT} />
          </TouchableOpacity>
          <ThemedView style={styles.headerTop} overrideTheme={true}>
            <ThemedText
              style={styles.title}
              size={ETextVariant.Size_06_Weight_500}
            >
              {contactType === 'UAE'
                ? t('emergencyContacts.uaeContact')
                : t('emergencyContacts.internationalContact')}
            </ThemedText>
          </ThemedView>
          <ThemedText
            style={styles.ratingText}
            size={ETextVariant.Size_03_Weight_400}
          >
            {t('emergencyContacts.ratingText')}
          </ThemedText>
        </ThemedView>
        <FloatingLabelInput
          label={t('emergencyContacts.firstName')}
          value={formData.firstName}
          onChangeText={value => handleInputChange('firstName', value)}
          placeholder={t('emergencyContacts.firstName')}
          error={errors.firstName}
          // style={styles.textInput} // can pass it as prop
        />

        <FloatingLabelInput
          label={t('emergencyContacts.lastName')}
          value={formData.lastName}
          onChangeText={value => handleInputChange('lastName', value)}
          placeholder={t('emergencyContacts.lastName')}
          error={errors.lastName}
        />

        <CountryDropdown
          label={t('emergencyContacts.country')}
          value={formData.country}
          onSelect={handleCountrySelect}
          placeholder={t('emergencyContacts.country')}
          error={errors.country}
          disabled={contactType === 'UAE'}
        />

        <FloatingLabelPhoneInput
          prefixLabel={t('emergencyContacts.prefix')}
          mobileLabel={t('emergencyContacts.mobileNumber')}
          prefixValue={formData.prefix}
          mobileValue={formData.mobileNumber}
          onPrefixChange={value => handleInputChange('prefix', value)}
          onMobileChange={value => handleInputChange('mobileNumber', value)}
          prefixPlaceholder={contactType === 'UAE' ? '+971' : '+92'}
          mobilePlaceholder="555 555 555"
          error={errors.prefix || errors.mobileNumber}
          prefixStyle={errors.prefix && styles.textInputError}
          mobileStyle={errors.mobileNumber && styles.textInputError}
          prefixDisabled={true}
        />

        <FloatingLabelInput
          label={t('emergencyContacts.relationshipStatus')}
          value={formData.relationshipStatus}
          onChangeText={value => handleInputChange('relationshipStatus', value)}
          placeholder={t('emergencyContacts.relationshipStatus')}
          error={errors.relationshipStatus}
        />
        <ThemedButton
          text={
            initialData
              ? t('emergencyContacts.save')
              : t('emergencyContacts.addNewContact')
          }
          style={styles.button}
          onPress={handleSubmit}
          isLoading={isLoading}
          disabled={isLoading}
        />
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
};

export default EmergencyContactFormSheet;
