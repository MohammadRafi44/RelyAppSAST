import {
  ScreenHeader,
  ThemedButton,
  ThemedText,
  ThemedView,
  ThemeInput,
  WrapperScreen,
} from '@component';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { ETextVariant } from '@visuals/app_fonts';
import React from 'react';
import { useDocumentScreenLogic } from '../../hooks/useDocumentScreenLogic';
import { createDocumentFormStyles } from '../styles/DocumentForm';
import { Keyboard, TouchableWithoutFeedback, ScrollView } from 'react-native';
import InfoBottomSheet from '@core/components/InfoBottomSheet';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

export const DocumentForm: React.FC = () => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createDocumentFormStyles(colors, isRTL);

  const {
    form,
    handleBackPress,
    handleChange,
    isFormValid,
    handleSubmit,
    submitSheetRef,
    handleCloseSubmitSheet,
  } = useDocumentScreenLogic();

  return (
    <WrapperScreen>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          title={t('uploadForm.title')}
          onBackPress={handleBackPress}
        />
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <ThemedView overrideTheme>
            <ThemedText
              size={ETextVariant.Size_03_Weight_400}
              style={styles.description}
            >
              {t('uploadForm.subtitle')}
            </ThemedText>

            <ThemeInput
              label={t('uploadForm.fields.passportNumber.label')}
              placeholder={t('uploadForm.fields.passportNumber.placeholder')}
              value={form.passportNumber}
              onChangeText={text => handleChange('passportNumber', text)}
            />

            <ThemeInput
              label={t('uploadForm.fields.country.label')}
              placeholder={t('uploadForm.fields.country.placeholder')}
              value={form.country}
              onChangeText={text => handleChange('country', text)}
            />

            <ThemeInput
              label={t('uploadForm.fields.placeOfBirth.label')}
              placeholder={t('uploadForm.fields.placeOfBirth.placeholder')}
              value={form.placeOfBirth}
              onChangeText={text => handleChange('placeOfBirth', text)}
            />

            <ThemeInput
              label={t('uploadForm.fields.issueDate.label')}
              placeholder={t('uploadForm.fields.issueDate.placeholder')}
              value={form.issueDate}
              onChangeText={text => handleChange('issueDate', text)}
            />

            <ThemeInput
              label={t('uploadForm.fields.expirationDate.label')}
              placeholder={t('uploadForm.fields.expirationDate.placeholder')}
              value={form.expirationDate}
              onChangeText={text => handleChange('expirationDate', text)}
            />
          </ThemedView>
        </TouchableWithoutFeedback>

        {/* Submit Button - Fixed at Bottom */}
        <ThemedView style={styles.buttonContainer} overrideTheme>
          <ThemedButton
            style={[styles.button, !isFormValid && styles.disabledButton]}
            textStyle={
              !isFormValid ? styles.disabledButtonText : styles.buttonText
            }
            onPress={handleSubmit}
            disabled={!isFormValid}
          >
            {t('uploadForm.button')}
          </ThemedButton>
        </ThemedView>

        {/* Submission Confirmation Bottom Sheet */}
        <InfoBottomSheet
          bottomSheetRef={submitSheetRef as React.RefObject<BottomSheetModal>}
          title={t('documentForm.submitTitle')}
          message={t('documentForm.submitMessage')}
          buttonLabel={t('documentForm.okButton')}
          onButtonPress={handleCloseSubmitSheet}
        />
      </ScrollView>
    </WrapperScreen>
  );
};
