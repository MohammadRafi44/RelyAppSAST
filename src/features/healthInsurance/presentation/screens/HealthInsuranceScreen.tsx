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

const HealthInsuranceScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createHealthInsuranceStyles(colors, isRTL);

  const handleBackPress = () => {
    console.log('Back pressed');
    // Navigation.goBack();
  };

  const handleHelpPress = () => {
    console.log('Help pressed');
  };

  const handleRequestCorrectionPress = () => {
    console.log('Request correction pressed');
  };

  return (
    <WrapperScreen style={styles.container}>
      {/* Header */}
      <ScreenHeader
        onBackPress={handleBackPress}
        onHelpPress={handleHelpPress}
      />

      {/* Title and Subtitle */}
      <ThemedView variant="surfaceVariant" style={styles.titleContainer}>
        <ThemedText style={styles.title}>
          {t('healthInsurance.title', 'Health insurance')}
        </ThemedText>
        <ThemedText style={styles.subtitle}>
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
        <ThemedView variant="surfaceVariant" style={styles.cardContainer}>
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
          leftComponent={
            <AddIconCircle
              width={styles.buttonIconSize.fontSize}
              height={styles.buttonIconSize.fontSize}
              color={colors.WHITE}
            />
          }
        />
      </ThemedView>
    </WrapperScreen>
  );
};

export default HealthInsuranceScreen;
