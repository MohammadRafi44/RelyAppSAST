import React from 'react';
import { ScrollView, TouchableOpacity, Image } from 'react-native';
import { ScreenHeader } from '@core/components/ScreenHeader';
import { ThemedText, ThemedView, ThemedButton } from '@core/components';
import WrapperScreen from '@core/components/WrapperScreen';
import { useDocumentReviewScreenLogic } from '../../hooks';
import { ETextVariant } from '@visuals/app_fonts';
import { _fontPX } from '@config/ui_config';
import { useAppLocalization } from '@core/hooks';
import Pdf from 'react-native-pdf';

interface DocumentReviewScreenProps {
  route?: {
    params?: {
      capturedImage?: {
        uri: string;
        name?: string;
        type?: string;
        size?: number;
        base64?: string;
      };
      documentType?: string;
      onConfirm?: (image: any) => void;
      onRetake?: () => void;
      isBackPicture?: boolean;
    };
  };
}

export const DocumentReviewScreen: React.FC<DocumentReviewScreenProps> = ({
  route,
}) => {
  const { t } = useAppLocalization();
  const {
    styles,
    capturedImage,
    handleBackPress,
    handleConfirmPress,
    handleRetakePress,
    isProcessing,
  } = useDocumentReviewScreenLogic({ route });
  const isPDF = capturedImage?.type === 'application/pdf';

  // Construct PDF source (supports both base64 and URI)
  const pdfSource =
    capturedImage?.base64 && isPDF
      ? { uri: `data:application/pdf;base64,${capturedImage.base64}` }
      : capturedImage?.uri
      ? { uri: capturedImage.uri }
      : undefined;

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
          {/* Question Section */}
          <ThemedView style={styles.questionSection} overrideTheme>
            <ThemedText
              size={ETextVariant.Size_07_Weight_500}
              variant="onSurface"
              style={styles.questionTitle}
            >
              {t('documentReview.question')}
            </ThemedText>
            <ThemedText
              variant="onSurfaceVariant"
              style={styles.questionSubtitle}
              size={ETextVariant.Size_03_Weight_400}
            >
              {t('documentReview.subtitle')}
            </ThemedText>
          </ThemedView>

          {/* Document Preview Section */}
          <ThemedView style={styles.imageSection} overrideTheme>
            {isPDF && pdfSource ? (
              <Pdf
                source={pdfSource}
                style={styles.pdfViewer}
                trustAllCerts={false}
                onError={error => console.log('PDF error:', error)}
              />
            ) : capturedImage?.uri ? (
              <Image
                source={{ uri: capturedImage.uri }}
                style={styles.documentImage}
                resizeMode="cover"
              />
            ) : (
              <ThemedView style={styles.noImageContainer} overrideTheme>
                <ThemedText
                  variant="onSurfaceVariant"
                  style={styles.noImageText}
                  size={ETextVariant.Size_05_Weight_500}
                >
                  {t('documentReview.noImageText')}
                </ThemedText>
              </ThemedView>
            )}
          </ThemedView>
        </ThemedView>

        {/* Action Buttons - Fixed at Bottom */}
        <ThemedView style={styles.actionButtonsContainer} overrideTheme>
          <ThemedButton
            text={t('documentReview.confirmButton')}
            onPress={handleConfirmPress}
            textStyle={{ fontSize: _fontPX(16) }}
            style={[
              styles.confirmButton,
              isProcessing && styles.processingButton,
            ]}
            disabled={isProcessing}
          />
          <TouchableOpacity
            style={styles.retakeButton}
            onPress={handleRetakePress}
            disabled={isProcessing}
            activeOpacity={0.7}
          >
            <ThemedText
              variant="onPrimary"
              style={styles.retakeButtonText}
              size={ETextVariant.Size_04_Weight_500}
            >
              {t('documentReview.retakeButton')}
            </ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </ScrollView>
    </WrapperScreen>
  );
};
