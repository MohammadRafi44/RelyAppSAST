import React, { useRef } from 'react';
import { Keyboard, Platform } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { Controller } from 'react-hook-form';
import {
  ScreenHeader,
  ThemedButton,
  ThemedInput,
  WrapperScreen,
  ThemedText,
  ThemedView,
  CustomDatePickerInput,
  CustomDatePickerInputRef,
} from '@component';
import { ThemedInputRef } from '@component/ThemedInput';
import { useAppLocalization } from '@core/hooks';
import { useDocumentFormLogic } from '../../hooks/useDocumentFormLogic';
import CountryDropdown from '../../../emergencyContacts/presentation/components/CountryDropdown';
import { DocumentType } from '@core/types/DocumentType';
import InfoBottomSheet from '@component/InfoBottomSheet';
import ThemedDropdown from '../components/ThemedDropdown';
import { getDropdownData } from '../../data/dropdownData';

export const DocumentForm: React.FC = () => {
  const { t } = useAppLocalization();

  const {
    styles,
    documentType,
    control,
    handleSubmit,
    formState: { errors, isValid },
    onSubmit,
    isUpdating,
    handleBackPress,
    focusNext,
    submitSheetRef,
    handleCloseSubmitSheet,
  } = useDocumentFormLogic({});

  // Refs for focusing
  const passportRef = useRef<ThemedInputRef>(null);
  const issueDateRef = useRef<CustomDatePickerInputRef>(null);
  const expiryDateRef = useRef<CustomDatePickerInputRef>(null);
  const countryRef = useRef<any>(null);
  const birthRef = useRef<ThemedInputRef>(null);
  const uidRef = useRef<ThemedInputRef>(null);
  const fileNumberRef = useRef<ThemedInputRef>(null);
  const sponsorRef = useRef<any>(null);
  const emirateRef = useRef<any>(null);
  const emirateIDRef = useRef<ThemedInputRef>(null);
  const iloeNumberRef = useRef<ThemedInputRef>(null);
  const driversLicenseNumberRef = useRef<ThemedInputRef>(null);
  const driversLicenseTypeRef = useRef<ThemedInputRef>(null);

  // ---------------------
  // DOCUMENT FORM SECTIONS
  // ---------------------

  const renderPassportFields = () => (
    <>
      {/* Passport Number */}
      <Controller
        control={control}
        name="passportNumber"
        rules={{ required: 'Passport Number is required' }}
        render={({ field: { onChange, value } }) => (
          <ThemedInput
            ref={passportRef}
            label="Passport Number"
            placeholder="Enter Passport Number"
            value={value}
            onChangeText={onChange}
            error={errors.passportNumber?.message}
            returnKeyType="next"
            onSubmitEditing={() => focusNext(issueDateRef)}
          />
        )}
      />

      {/* Issue Date */}
      <Controller
        control={control}
        name="issueDate"
        rules={{ required: 'Issue Date is required' }}
        render={({ field: { onChange, value } }) => (
          <CustomDatePickerInput
            ref={issueDateRef}
            label="Issue Date"
            placeholder="Select Issue Date"
            value={value}
            onChange={date => {
              onChange(date);
              focusNext(expiryDateRef);
            }}
            error={errors.issueDate?.message}
          />
        )}
      />

      {/* Expiry Date */}
      <Controller
        control={control}
        name="expiryDate"
        rules={{ required: 'Expiry Date is required' }}
        render={({ field: { onChange, value } }) => (
          <CustomDatePickerInput
            ref={expiryDateRef}
            label="Expiry Date"
            placeholder="Select Expiry Date"
            value={value}
            onChange={date => {
              onChange(date);
              focusNext(countryRef);
            }}
            error={errors.expiryDate?.message}
          />
        )}
      />

      {/* Issuing Country */}
      <Controller
        control={control}
        name="issuingCountry"
        rules={{ required: 'Issuing Country is required' }}
        render={({ field: { onChange, value } }) => (
          <CountryDropdown
            label="Issuing Country"
            placeholder="Select Country"
            value={value}
            onSelect={onChange}
            error={errors.issuingCountry?.message}
          />
        )}
      />

      {/* Place of Birth */}
      <Controller
        control={control}
        name="placeOfBirth"
        rules={{ required: 'Place of Birth is required' }}
        render={({ field: { onChange, value } }) => (
          <ThemedInput
            ref={birthRef}
            label="Place of Birth"
            placeholder="Enter Place of Birth"
            value={value}
            onChangeText={onChange}
            error={errors.placeOfBirth?.message}
            returnKeyType="done"
            onSubmitEditing={Keyboard.dismiss}
          />
        )}
      />
    </>
  );

  const renderVisaFields = () => (
    <>
      {/* UID Number */}
      <Controller
        control={control}
        name="uidNumber"
        rules={{
          required: 'U ID Number is required',
          minLength: { value: 15, message: 'Must be 15 digits' },
        }}
        render={({ field: { onChange, value } }) => (
          <ThemedInput
            ref={uidRef}
            label="U ID Number"
            placeholder="Enter 15-digit UID Number"
            keyboardType="numeric"
            value={value}
            onChangeText={onChange}
            error={errors.uidNumber?.message}
            returnKeyType="next"
            onSubmitEditing={() => focusNext(issueDateRef)}
          />
        )}
      />

      {/* Issue Date */}
      <Controller
        control={control}
        name="issueDate"
        rules={{ required: 'Issue Date is required' }}
        render={({ field: { onChange, value } }) => (
          <CustomDatePickerInput
            ref={issueDateRef}
            label="Issue Date"
            placeholder="Select Issue Date"
            value={value}
            onChange={date => {
              onChange(date);
              focusNext(expiryDateRef);
            }}
            error={errors.issueDate?.message}
          />
        )}
      />

      {/* Expiry Date */}
      <Controller
        control={control}
        name="expiryDate"
        rules={{ required: 'Expiry Date is required' }}
        render={({ field: { onChange, value } }) => (
          <CustomDatePickerInput
            ref={expiryDateRef}
            label="Expiry Date"
            placeholder="Select Expiry Date"
            value={value}
            onChange={date => {
              onChange(date);
              focusNext(fileNumberRef);
            }}
            error={errors.expiryDate?.message}
          />
        )}
      />

      {/* File Number */}
      <Controller
        control={control}
        name="fileNumber"
        rules={{
          required: 'File Number is required',
          pattern: {
            value: /^[0-9]{3}\/[0-9]{4}\/[0-9]\/[0-9]{5}$/,
            message: 'Format: xxx/xxxx/x/xxxxx',
          },
        }}
        render={({ field: { onChange, value } }) => (
          <ThemedInput
            ref={fileNumberRef}
            label="File Number"
            placeholder="Format: xxx/xxxx/x/xxxxx"
            value={value}
            onChangeText={onChange}
            error={errors.fileNumber?.message}
            returnKeyType="next"
            onSubmitEditing={() => focusNext(sponsorRef)}
          />
        )}
      />

      {/* Visa Sponsor */}
      <Controller
        control={control}
        name="visaSponsor"
        rules={{ required: 'Visa Sponsor is required' }}
        render={({ field: { onChange, value } }) => (
          <ThemedDropdown
            data={getDropdownData('visaSponsor')}
            placeholder="Select Visa Sponsor"
            value={value}
            onSelect={item => onChange(item.value)}
            error={errors.visaSponsor?.message}
          />
        )}
      />

      {/* Issuing Emirate */}
      <Controller
        control={control}
        name="issuingEmirate"
        rules={{ required: 'Issuing Emirate is required' }}
        render={({ field: { onChange, value } }) => (
          <ThemedDropdown
            ref={emirateRef}
            data={getDropdownData('issuingEmirate')}
            placeholder="Select Emirate"
            value={value}
            onSelect={item => onChange(item.value)}
            error={errors.issuingEmirate?.message}
          />
        )}
      />
    </>
  );

  const renderEmiratesIDFields = () => (
    <>
      {/* Emirates ID Number */}
      <Controller
        control={control}
        name="emiratesIdNumber"
        rules={{
          required: 'Emirates ID Number is required',
          pattern: {
            value: /^[0-9]{3}-[0-9]{4}-[0-9]{7}-[0-9]$/,
            message: 'Format: xxx-xxxx-xxxxxxx-x',
          },
        }}
        render={({ field: { onChange, value } }) => (
          <ThemedInput
            ref={emirateIDRef}
            label="Emirates ID Number"
            placeholder="xxx-xxxx-xxxxxxx-x"
            keyboardType="numeric"
            value={value}
            onChangeText={onChange}
            error={errors.emiratesIdNumber?.message}
            returnKeyType="next"
            onSubmitEditing={() => focusNext(issueDateRef)}
          />
        )}
      />

      {/* Issue Date */}
      <Controller
        control={control}
        name="issueDate"
        rules={{ required: 'Issue Date is required' }}
        render={({ field: { onChange, value } }) => (
          <CustomDatePickerInput
            ref={issueDateRef}
            label="Issue Date"
            placeholder="Select Issue Date"
            value={value}
            onChange={date => {
              onChange(date);
              focusNext(expiryDateRef);
            }}
            error={errors.issueDate?.message}
          />
        )}
      />

      {/* Expiry Date */}
      <Controller
        control={control}
        name="expiryDate"
        rules={{
          required: 'Expiry Date is required',
          validate: (value, formValues) => {
            const issueDate = formValues.issueDate;
            if (!issueDate) return true; // skip until issue date selected
            if (new Date(value) <= new Date(issueDate)) {
              return 'Expiry Date must be after Issue Date';
            }
            return true;
          },
        }}
        render={({ field: { onChange, value } }) => (
          <CustomDatePickerInput
            ref={expiryDateRef}
            label="Expiry Date"
            placeholder="Select Expiry Date"
            value={value}
            onChange={date => onChange(date)}
            error={errors.expiryDate?.message}
          />
        )}
      />

      {/* Issuing Emirate */}
      <Controller
        control={control}
        name="issuingEmirate"
        rules={{ required: 'Issuing Emirate is required' }}
        render={({ field: { onChange, value } }) => (
          <ThemedDropdown
            ref={emirateRef}
            data={getDropdownData('issuingEmirate')}
            placeholder="Select Emirate"
            value={value}
            onSelect={item => onChange(item.value)}
            error={errors.issuingEmirate?.message}
          />
        )}
      />
    </>
  );

  const renderILOEFields = () => (
    <>
      {/* ILOE Number */}
      <Controller
        control={control}
        name="iloeNumber"
        rules={{ required: 'ILOE Number is required' }}
        render={({ field: { onChange, value } }) => (
          <ThemedInput
            ref={iloeNumberRef}
            label="ILOE Number"
            placeholder="Enter ILOE Number"
            value={value}
            onChangeText={onChange}
          />
        )}
      />

      {/* Issue Date */}
      <Controller
        control={control}
        name="issueDate"
        rules={{ required: 'Issue Date is required' }}
        render={({ field: { onChange, value } }) => (
          <CustomDatePickerInput
            ref={issueDateRef}
            label="Issue Date"
            placeholder="Select Issue Date"
            value={value}
            onChange={date => {
              onChange(date);
              focusNext(expiryDateRef);
            }}
            error={errors.issueDate?.message}
          />
        )}
      />

      {/* Expiry Date */}
      <Controller
        control={control}
        name="expiryDate"
        rules={{ required: 'Expiry Date is required' }}
        render={({ field: { onChange, value } }) => (
          <CustomDatePickerInput
            ref={expiryDateRef}
            label="Expiry Date"
            placeholder="Select Expiry Date"
            value={value}
            onChange={date => {
              onChange(date);
            }}
            error={errors.expiryDate?.message}
          />
        )}
      />
    </>
  );

  const renderDriversLicenseFields = () => (
    <>
      {/* Drivers License Number */}
      <Controller
        control={control}
        name="driversLicenseNumber"
        rules={{ required: 'Drivers License Number is required' }}
        render={({ field: { onChange, value } }) => (
          <ThemedInput
            ref={driversLicenseNumberRef}
            label="Drivers License Number"
            placeholder="Enter Drivers License Number"
            value={value}
            onChangeText={onChange}
          />
        )}
      />
      {/* Issue Date */}
      <Controller
        control={control}
        name="issueDate"
        rules={{ required: 'Issue Date is required' }}
        render={({ field: { onChange, value } }) => (
          <CustomDatePickerInput
            ref={issueDateRef}
            label="Issue Date"
            placeholder="Select Issue Date"
            value={value}
            onChange={date => {
              onChange(date);
              focusNext(expiryDateRef);
            }}
            error={errors.issueDate?.message}
          />
        )}
      />

      {/* Expiry Date */}
      <Controller
        control={control}
        name="expiryDate"
        rules={{ required: 'Expiry Date is required' }}
        render={({ field: { onChange, value } }) => (
          <CustomDatePickerInput
            ref={expiryDateRef}
            label="Expiry Date"
            placeholder="Select Expiry Date"
            value={value}
            onChange={date => {
              onChange(date);
              focusNext(driversLicenseTypeRef);
            }}
            error={errors.expiryDate?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="driversLicenseType"
        rules={{ required: 'Drivers License Type is required' }}
        render={({ field: { onChange, value } }) => (
          <ThemedInput
            ref={driversLicenseTypeRef}
            label="Drivers License Type"
            placeholder="Enter Drivers License Type"
            value={value}
            onChangeText={onChange}
          />
        )}
      />

      {/* Issuing Country */}
      <Controller
        control={control}
        name="issuingCountry"
        rules={{ required: 'Issuing Country is required' }}
        render={({ field: { onChange, value } }) => (
          <CountryDropdown
            label="Issuing Country"
            placeholder="Select Country"
            value={value}
            onSelect={onChange}
            error={errors.issuingCountry?.message}
          />
        )}
      />
    </>
  );

  return (
    <WrapperScreen style={styles.container}>
      <KeyboardAwareScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        extraScrollHeight={Platform.OS === 'ios' ? 100 : 50} // gives room when dropdown or date picker opens
        enableOnAndroid
      >
        <ScreenHeader
          title={t('uploadForm.title')}
          onBackPress={handleBackPress}
        />
        <ThemedText style={styles.description}>
          {t('uploadForm.subtitle')}
        </ThemedText>

        {documentType === DocumentType.PASSPORT && renderPassportFields()}
        {documentType === DocumentType.RESIDENCE_VISA && renderVisaFields()}
        {documentType === DocumentType.EMIRATES_ID && renderEmiratesIDFields()}
        {documentType === DocumentType.ILOE && renderILOEFields()}
        {documentType === DocumentType.DRIVERS_LICENSE &&
          renderDriversLicenseFields()}

        <ThemedView style={styles.buttonContainer} overrideTheme>
          <ThemedButton
            text={t('uploadForm.button')}
            onPress={handleSubmit(onSubmit)}
            disabled={!isValid || isUpdating}
            isLoading={isUpdating}
            loadingText={t('uploadForm.submitting')}
          />
        </ThemedView>
      </KeyboardAwareScrollView>

      {/* Submit Confirmation Bottom Sheet */}
      <InfoBottomSheet
        bottomSheetRef={submitSheetRef}
        showCloseIcon={true}
        title={t('documentForm.submitTitle')}
        message={t('documentForm.submitMessage')}
        onButtonPress={handleCloseSubmitSheet}
      />
    </WrapperScreen>
  );
};
