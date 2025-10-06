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
import { Keyboard, TouchableWithoutFeedback } from 'react-native';

export const DocumentForm: React.FC = () => {
  const { colors } = useAppTheme();
  const { t } = useAppLocalization();
  const styles = createDocumentFormStyles(colors);

  const { form, handleHelpPress, handleBackPress, handleChange } =
    useDocumentScreenLogic();

  return (
    <WrapperScreen>
      <ScreenHeader
        title={t('uploadForm.title')}
        onBackPress={handleBackPress}
        onHelpPress={handleHelpPress}
      />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <ThemedView style={styles.container} overrideTheme>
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
      <ThemedButton style={styles.button}>
        {t('uploadForm.button')}
      </ThemedButton>
    </WrapperScreen>
  );
};
