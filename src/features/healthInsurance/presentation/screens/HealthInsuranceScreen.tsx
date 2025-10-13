import { AddIconCircle } from '@assets/svgs';
import WrapperScreen from '@component/WrapperScreen';
import {
  ScreenHeader,
  ThemedButton,
  ThemedText,
  ThemedView,
} from '@core/components';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import React from 'react';
import { ScrollView, ActivityIndicator } from 'react-native';
import { HealthInsuranceCard } from '../components/HealthInsuranceCard';
import { createHealthInsuranceStyles } from '../styles/HealthInsuranceStyles';
import ArrowBack from '@component/ArrowBack';
import useHealthInsuranceScreenLogic from '../../hooks/useHealthInsuranceScreenLogic';
import { ETextVariant } from '@visuals/app_fonts';

const HealthInsuranceScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createHealthInsuranceStyles(colors, isRTL);
  const {
    handleRequestCorrectionPress,
    healthInsuranceData,
    isHealthInsuranceLoading,
    healthInsuranceError,
  } = useHealthInsuranceScreenLogic();

  const renderContent = () => {
    if (isHealthInsuranceLoading) {
      return (
        <ThemedView style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.PRIMARY} />
          <ThemedText
            style={styles.loadingText}
            size={ETextVariant.Size_03_Weight_400}
          >
            {t('healthInsurance.loading', 'Loading health insurance data...')}
          </ThemedText>
        </ThemedView>
      );
    }

    if (healthInsuranceError) {
      return (
        <ThemedView style={styles.errorContainer}>
          <ThemedText
            style={styles.errorText}
            size={ETextVariant.Size_03_Weight_400}
          >
            {t(
              'healthInsurance.error',
              'Failed to load health insurance data. Please try again.',
            )}
          </ThemedText>
        </ThemedView>
      );
    }
    if (!healthInsuranceData) {
      return (
        <WrapperScreen style={styles.errorContainer}>
          <ThemedText
            style={styles.errorText}
            size={ETextVariant.Size_03_Weight_400}
          >
            {t('healthInsurance.noData', 'No health insurance data available')}
          </ThemedText>
        </WrapperScreen>
      );
    }

    return (
      <ThemedView variant="surfaceVariant">
        <HealthInsuranceCard healthInsuranceData={healthInsuranceData} />
      </ThemedView>
    );
  };

  return (
    <WrapperScreen style={styles.container}>
      {/* Title and Subtitle */}
      <ThemedView variant="surfaceVariant" style={styles.titleContainer}>
        {/* Header */}
        <ArrowBack />
        <ThemedText style={styles.title} size={ETextVariant.Size_07_Weight_500}>
          {t('healthInsurance.title', 'Health insurance')}
        </ThemedText>
        <ThemedText
          style={styles.subtitle}
          size={ETextVariant.Size_03_Weight_400}
        >
          {t(
            'healthInsurance.subtitle',
            'Here is a breakdown of all your insurance data',
          )}
        </ThemedText>
      </ThemedView>

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {renderContent()}
      </ScrollView>

      {/* Request Correction Button */}
      <ThemedView style={styles.buttonContainer} overrideTheme>
        <ThemedButton
          text={t('healthInsurance.requestCorrection', 'Request correction')}
          onPress={handleRequestCorrectionPress}
          leftComponent={<AddIconCircle color={colors.WHITE} />}
          disabled={isHealthInsuranceLoading}
        />
      </ThemedView>
    </WrapperScreen>
  );
};

export default HealthInsuranceScreen;
