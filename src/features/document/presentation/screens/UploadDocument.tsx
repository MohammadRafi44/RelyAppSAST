import {
  ScreenHeader,
  ThemedButton,
  ThemedText,
  ThemedView,
  WrapperScreen,
} from '@component';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { ETextVariant } from '@visuals/app_fonts';
import { TFunction } from 'i18next';
import React from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useDocumentScreenLogic } from '../../hooks/useDocumentScreenLogic';
import { getUploadTips } from '../components/StaticData';
import { createUploadDocumentStyles } from '../styles/UploadDocument';

export const UploadDocument: React.FC = () => {
  const { colors } = useAppTheme();
  const { t } = useAppLocalization();
  const styles = createUploadDocumentStyles(colors);

  const tips = getUploadTips(t as TFunction<'translation'>);

  const { handleHelpPress, handleBackPress, handleForm } =
    useDocumentScreenLogic();

  return (
    <WrapperScreen>
      <ScreenHeader
        title={t('uploadDocument.title')}
        onBackPress={handleBackPress}
        onHelpPress={handleHelpPress}
      />
      <ThemedView style={styles.container} overrideTheme>
        <ThemedText
          size={ETextVariant.Size_04_Weight_500}
          style={styles.tipsTitle}
        >
          {t('uploadDocument.tipsTitle')}
        </ThemedText>

        <ThemedView overrideTheme>
          {tips.map(item => (
            <ThemedView key={item.id} style={styles.tipItem} overrideTheme>
              <MaterialCommunityIcons name="circle-small" size={24} />
              <ThemedText
                size={ETextVariant.Size_04_Weight_400}
                style={styles.tipText}
              >
                {item.text}
              </ThemedText>
            </ThemedView>
          ))}
        </ThemedView>
      </ThemedView>
      <ThemedButton onPress={handleForm} style={styles.button}>
        {t('uploadDocument.button')}
      </ThemedButton>
    </WrapperScreen>
  );
};
