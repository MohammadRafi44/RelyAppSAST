import React from 'react';
import { ScrollView, TouchableOpacity, Image } from 'react-native';
import { ScreenHeader } from '@core/components/ScreenHeader';
import { ThemedText, ThemedView, ThemedButton } from '@core/components';
import WrapperScreen from '@core/components/WrapperScreen';
import { useDocumentReviewScreenLogic } from '../../hooks';
import { ETextVariant } from '@visuals/app_fonts';
import { _fontPX } from '@config/ui_config';
import { useAppLocalization } from '@core/hooks';

interface DocumentReviewScreenProps {
  route?: {
    params?: {
      capturedImage?: {
        uri: string;
        name?: string;
        type?: string;
        size?: number;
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
              size={ETextVariant.Size_06_Weight_500}
              variant="onSurface"
              style={styles.questionTitle}
            >
              {t('documentReview.question')}
            </ThemedText>
            <ThemedText
              variant="onSurfaceVariant"
              style={styles.questionSubtitle}
              size={ETextVariant.Size_05_Weight_500}
            >
              {t('documentReview.subtitle')}
            </ThemedText>
          </ThemedView>

          {/* Document Image Section */}
          <ThemedView style={styles.imageSection} overrideTheme>
            {capturedImage?.uri ? (
              <Image
                source={{ uri: capturedImage.uri }}
                style={styles.documentImage}
                resizeMode="contain"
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
