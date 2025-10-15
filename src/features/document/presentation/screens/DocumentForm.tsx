import React from 'react';
import { Keyboard, TouchableWithoutFeedback, ScrollView } from 'react-native';
import { Controller } from 'react-hook-form';
import {
  ScreenHeader,
  ThemedButton,
  ThemedText,
  ThemedView,
  ThemeInput,
  WrapperScreen,
  DatePickerInput,
} from '@component';
import { useAppLocalization } from '@core/hooks';
import { useDocumentFormLogic } from '../../hooks/useDocumentFormLogic';
import InfoBottomSheet from '@core/components/InfoBottomSheet';

export const DocumentForm: React.FC = () => {
  const { t } = useAppLocalization();
  const {
    styles,
    control,
    handleSubmit,
    formState: { errors, isValid },
    onSubmit,
    recordData,
    employeeId,
    isUpdating,
    handleBackPress,
    handleCloseSubmitSheet,
    submitSheetRef,
  } = useDocumentFormLogic({});

  // Check if we have the required data
  if (!recordData) {
    console.warn('DocumentForm: No recordData in state. Form will be empty.');
  }
  if (!employeeId) {
    console.warn(
      'DocumentForm: No employeeId in state. Update functionality will not work.',
    );
  }

  // Early return if no data is available
  if (!recordData || !employeeId) {
    return (
      <WrapperScreen>
        <ScreenHeader
          title={t('uploadForm.title')}
          onBackPress={handleBackPress}
        />
        <ThemedView style={styles.container} overrideTheme>
          <ThemedText style={styles.errorText}>
            No data available. Please go back and try again.
          </ThemedText>
        </ThemedView>
      </WrapperScreen>
    );
  }

  return (
    <WrapperScreen>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <ScreenHeader
            title={t('uploadForm.title')}
            onBackPress={handleBackPress}
          />
          <ThemedText style={styles.description}>
            {t('uploadForm.subtitle')}
          </ThemedText>

          {/* Passport Number */}
          <Controller
            control={control}
            name="passportNumber"
            render={({ field: { onChange, value } }) => (
              <ThemeInput
                label={t('uploadForm.fields.passportNumber.label')}
                placeholder={t('uploadForm.fields.passportNumber.placeholder')}
                value={value}
                onChangeText={onChange}
                error={errors.passportNumber?.message}
              />
            )}
          />

          {/* Issue Date */}
          <Controller
            control={control}
            name="issueDate"
            render={({ field: { onChange, value } }) => (
              <DatePickerInput
                label={t('uploadForm.fields.issueDate.label')}
                placeholder={t('uploadForm.fields.issueDate.placeholder')}
                value={value}
                onChange={onChange}
                error={errors.issueDate?.message}
                disabled={false}
              />
            )}
          />

          {/* Expiry Date */}
          <Controller
            control={control}
            name="expiryDate"
            render={({ field: { onChange, value } }) => (
              <DatePickerInput
                label={t('uploadForm.fields.expirationDate.label')}
                placeholder={t('uploadForm.fields.expirationDate.placeholder')}
                value={value}
                onChange={onChange}
                error={errors.expiryDate?.message}
                disabled={false}
              />
            )}
          />

          {/* Issuing Country */}
          <Controller
            control={control}
            name="issuingCountry"
            render={({ field: { onChange, value } }) => (
              <ThemeInput
                label={t('uploadForm.fields.country.label')}
                placeholder={t('uploadForm.fields.country.placeholder')}
                value={value}
                onChangeText={onChange}
                error={errors.issuingCountry?.message}
              />
            )}
          />

          {/* Place of Birth */}
          <Controller
            control={control}
            name="placeOfBirth"
            render={({ field: { onChange, value } }) => (
              <ThemeInput
                label={t('uploadForm.fields.placeOfBirth.label')}
                placeholder={t('uploadForm.fields.placeOfBirth.placeholder')}
                value={value}
                onChangeText={onChange}
                error={errors.placeOfBirth?.message}
              />
            )}
          />

          {/* Submit Button */}
          <ThemedView style={styles.buttonContainer} overrideTheme>
            <ThemedButton
              text={t('uploadForm.button')}
              onPress={handleSubmit(onSubmit)}
              style={[
                styles.button,
                !isValid ? styles.disabledButton : null,
                isUpdating ? styles.loadingButton : null,
              ]}
              textStyle={
                !isValid || isUpdating
                  ? styles.disabledButtonText
                  : styles.buttonText
              }
              disabled={!isValid || isUpdating}
              isLoading={isUpdating}
              loadingText={t('uploadForm.submitting')}
            />
          </ThemedView>
        </ScrollView>
      </TouchableWithoutFeedback>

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
