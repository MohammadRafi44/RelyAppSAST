import React from 'react';
import { ScrollView } from 'react-native';
import { ScreenHeader } from '@core/components/ScreenHeader';
import { ThemedText, ThemedView, ThemedIconButton } from '@core/components';
import WrapperScreen from '@core/components/WrapperScreen';
import { AddIconCircle } from '@assets/svgs';
import { useSalaryCertificateScreenLogic } from '../../hooks';
import { useAppTheme } from '@core/hooks';
import { _scaleWidth } from '@core/config/ui_config';

interface SalaryCertificateScreenProps {
  route?: {
    params?: {
      documentType?: string;
    };
  };
}

export const SalaryCertificateScreen: React.FC<
  SalaryCertificateScreenProps
> = ({ route }) => {
  const { colors } = useAppTheme();
  const { styles, handleBackPress, handleGenerateDocument, isGenerating, t } =
    useSalaryCertificateScreenLogic({ route });

  return (
    <WrapperScreen>
      <ThemedView style={styles.container}>
        <ScrollView
          style={styles.scrollContainer}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <ScreenHeader
            onBackPress={handleBackPress}
            title={t('salaryCertificate.title')}
          />
          {/* Empty State Message */}
          <ThemedView style={styles.emptyStateContainer}>
            <ThemedText
              variant="onSurfaceVariant"
              style={styles.emptyStateText}
            >
              {t('salaryCertificate.emptyState')}
            </ThemedText>
          </ThemedView>
        </ScrollView>

        {/* Generate Document Button - Fixed at Bottom */}
        <ThemedView style={styles.bottomButtonContainer}>
          <ThemedIconButton
            text={t('salaryCertificate.generateButton')}
            onPress={handleGenerateDocument}
            isLoading={isGenerating}
            loadingText={t('salaryCertificate.generating')}
            icon={
              <AddIconCircle
                width={_scaleWidth(5)}
                height={_scaleWidth(5)}
                color={colors.ON_PRIMARY}
              />
            }
            style={styles.generateButton}
          />
        </ThemedView>
      </ThemedView>
    </WrapperScreen>
  );
};
