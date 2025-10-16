import React from 'react';
import { ScrollView, TouchableOpacity } from 'react-native';
import { ScreenHeader } from '@core/components/ScreenHeader';
import {
  ThemedText,
  ThemedView,
  ThemedButton,
  PictureBottomSheet,
} from '@core/components';
import WrapperScreen from '@core/components/WrapperScreen';
import { useAdditionalDocumentPageScreenLogic } from '../../hooks';
import { ETextVariant } from '@visuals/app_fonts';
import { useAppLocalization } from '@core/hooks';

interface AdditionalDocumentPageScreenProps {
  route?: {
    params?: {
      capturedImages?: Array<{
        uri: string;
        name?: string;
        type?: string;
        size?: number;
      }>;
      documentType?: string;
      onFinishUpload?: (images: any[]) => void;
      onAddMorePages?: () => void;
    };
  };
}

export const AdditionalDocumentPageScreen: React.FC<
  AdditionalDocumentPageScreenProps
> = ({ route }) => {
  const { t } = useAppLocalization();
  const {
    styles,
    handleBackPress,
    handleUploadBackPagePress,
    handleFinishUploadPress,
    isProcessing,
    isSelecting,
    documentUpdateBottomSheetRef,
    handleCameraPress,
    handleGalleryPress,
    handleFilesPress,
  } = useAdditionalDocumentPageScreenLogic({ route });

  return (
    <WrapperScreen>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader onBackPress={handleBackPress} />

        {/* Main Content */}
        <ThemedView style={styles.mainContent} overrideTheme>
          {/* Title Section */}
          <ThemedView style={styles.titleSection} overrideTheme>
            <ThemedText
              size={ETextVariant.Size_07_Weight_500}
              variant="onSurface"
              style={styles.title}
            >
              {t('additionalDocumentPage.title')}
            </ThemedText>
          </ThemedView>

          {/* Tips Section */}
          <ThemedView style={styles.tipsSection} overrideTheme>
            <ThemedText
              variant="onSurface"
              style={styles.tipsTitle}
              size={ETextVariant.Size_04_Weight_500}
            >
              {t('additionalDocumentPage.tipsTitle')}
            </ThemedText>

            <ThemedView style={styles.tipsList} overrideTheme>
              <ThemedText
                variant="onSurface"
                style={styles.tipItem}
                size={ETextVariant.Size_04_Weight_400}
              >
                • {t('additionalDocumentPage.tips.tip1')}
              </ThemedText>
              <ThemedText
                variant="onSurface"
                style={styles.tipItem}
                size={ETextVariant.Size_04_Weight_400}
              >
                • {t('additionalDocumentPage.tips.tip2')}
              </ThemedText>
              <ThemedText
                variant="onSurface"
                style={styles.tipItem}
                size={ETextVariant.Size_04_Weight_400}
              >
                • {t('additionalDocumentPage.tips.tip3')}
              </ThemedText>
            </ThemedView>
          </ThemedView>
        </ThemedView>
        {/* Document Update Selection Bottom Sheet - Outside ScrollView */}
        <PictureBottomSheet
          bottomSheetRef={documentUpdateBottomSheetRef}
          onCameraPress={handleCameraPress}
          onGalleryPress={handleGalleryPress}
          onFilesPress={handleFilesPress}
          onDrivePress={() => null} // Drive is not implemented for documents
          isSelecting={isSelecting}
        />
        {/* Action Buttons - Fixed at Bottom */}
        <ThemedView style={styles.actionButtonsContainer} overrideTheme>
          <ThemedButton
            text={t('additionalDocumentPage.uploadBackPageButton')}
            onPress={handleUploadBackPagePress}
            textStyle={styles.uploadButtonText}
            style={[
              styles.uploadButton,
              isProcessing && styles.processingButton,
            ]}
            disabled={isProcessing}
          />
          <TouchableOpacity
            style={styles.finishButton}
            onPress={handleFinishUploadPress}
            disabled={isProcessing}
            activeOpacity={0.7}
          >
            <ThemedText
              variant="onPrimary"
              style={styles.finishButtonText}
              size={ETextVariant.Size_04_Weight_500}
            >
              {t('additionalDocumentPage.finishUploadButton')}
            </ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </ScrollView>
    </WrapperScreen>
  );
};
