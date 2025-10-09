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
import { ScrollView } from 'react-native';
import { HealthInsuranceCard } from '../components/HealthInsuranceCard';
import { createHealthInsuranceStyles } from '../styles/HealthInsuranceStyles';
import ArrowBack from '@component/ArrowBack';
import useHealthInsuranceScreenLogic from '../../hooks/useHealthInsuranceScreenLogic';
import { ETextVariant } from '@visuals/app_fonts';

const HealthInsuranceScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createHealthInsuranceStyles(colors, isRTL);
  const { handleRequestCorrectionPress } = useHealthInsuranceScreenLogic();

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
        {/* Insurance Data Card */}
        <ThemedView variant="surfaceVariant">
          <HealthInsuranceCard
            providerName={t(
              'healthInsurance.providerValue',
              'Health perfect 6',
            )}
            cardNumber={t('healthInsurance.cardValue', '054456794')}
            category={t('healthInsurance.categoryValue', 'Health insurance')}
          />
        </ThemedView>
      </ScrollView>

      {/* Request Correction Button */}
      <ThemedView style={styles.buttonContainer} overrideTheme>
        <ThemedButton
          text={t('healthInsurance.requestCorrection', 'Request correction')}
          onPress={handleRequestCorrectionPress}
          leftComponent={<AddIconCircle color={colors.WHITE} />}
        />
      </ThemedView>
    </WrapperScreen>
  );
};

export default HealthInsuranceScreen;
