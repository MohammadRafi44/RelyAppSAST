import {
  PictureBottomSheet,
  ScreenHeader,
  ThemedButton,
  ThemedText,
  ThemedView,
  WrapperScreen,
} from '@component';
import { useAppLocalization } from '@core/hooks';
import { ETextVariant } from '@visuals/app_fonts';
import { TFunction } from 'i18next';
import React from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useUploadDocumentLogic } from '../../hooks/useUploadDocumentLogic';
import { getUploadTips } from '../components/StaticData';
import { useRoute } from '@react-navigation/native';

export const UploadDocument: React.FC = () => {
  const { t } = useAppLocalization();
  const route = useRoute();
  const tips = getUploadTips(t as TFunction<'translation'>);

  const {
    styles,
    documentUploadBottomSheetRef,
    handleBackPress,
    handleForm,
    handleCameraPress,
    handleGalleryPress,
    handleFilesPress,
    isSelecting,
  } = useUploadDocumentLogic({ route });

  return (
    <WrapperScreen>
      <ThemedView style={styles.container} overrideTheme>
        <ScreenHeader
          title={t('uploadDocument.title')}
          onBackPress={handleBackPress}
        />
        <ThemedText
          size={ETextVariant.Size_04_Weight_500}
          style={styles.tipsTitle}
        >
          {t('uploadDocument.tipsTitle')}
        </ThemedText>

        <ThemedView style={styles.tipsContainer} overrideTheme>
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
      {/* Document upload Selection Bottom Sheet - Outside ScrollView */}
      <PictureBottomSheet
        bottomSheetRef={documentUploadBottomSheetRef}
        onCameraPress={handleCameraPress}
        onGalleryPress={handleGalleryPress}
        onFilesPress={handleFilesPress}
        onDrivePress={() => null} // Drive is not implemented for documents
        isSelecting={isSelecting}
      />
    </WrapperScreen>
  );
};
