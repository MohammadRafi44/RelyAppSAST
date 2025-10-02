import React from 'react';
import { ScrollView } from 'react-native';
import { ScreenHeader } from '@core/components/ScreenHeader';
import { ThemedText, ThemedButton, ThemedView } from '@core/components';
import WrapperScreen from '@core/components/WrapperScreen';
import { useSalaryCertificateScreenLogic } from '../../hooks';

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
  const {
    styles,
    handleBackPress,
    handleHelpPress,
    handleGenerateDocument,
    isGenerating,
    t,
  } = useSalaryCertificateScreenLogic({ route });

  return (
    <WrapperScreen>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          onBackPress={handleBackPress}
          onHelpPress={handleHelpPress}
          title={t('salaryCertificate.title')}
        />

        {/* Empty State Message */}
        <ThemedView style={styles.emptyStateContainer}>
          <ThemedText variant="onSurfaceVariant" style={styles.emptyStateText}>
            {t('salaryCertificate.emptyState')}
          </ThemedText>
        </ThemedView>

        {/* Generate Document Button */}
        <ThemedButton
          text={t('salaryCertificate.generateButton')}
          variant="primary"
          size="medium"
          onPress={handleGenerateDocument}
          isLoading={isGenerating}
          loadingText={t('salaryCertificate.generating')}
          style={styles.generateButtonContainer}
        />
      </ScrollView>
    </WrapperScreen>
  );
};
