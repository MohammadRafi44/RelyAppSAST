import React from 'react';
import { ThemedText, ThemedView } from '@core/components';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { createHealthInsuranceCardStyles } from '../styles/HealthInsuranceCardStyles';
import { ETextVariant } from '@visuals/app_fonts';
import { HealthInsuranceRecord } from '@features/healthInsurance/types/health_insurance_types';

interface HealthInsuranceCardProps {
  healthInsuranceData: HealthInsuranceRecord | null;
}

export const HealthInsuranceCard: React.FC<HealthInsuranceCardProps> = ({
  healthInsuranceData,
}) => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createHealthInsuranceCardStyles(colors, isRTL);


  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.infoRow}>
        <ThemedText style={styles.label} size={ETextVariant.Size_03_Weight_400}>
          {t('healthInsurance.providerName', 'Insurance Provider Name')}
        </ThemedText>
        <ThemedText style={styles.value} size={ETextVariant.Size_03_Weight_500}>
          {''}
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.separator} />

      <ThemedView style={styles.infoRow}>
        <ThemedText style={styles.label} size={ETextVariant.Size_03_Weight_400}>
          {t('healthInsurance.cardNumber', 'Insurance card number')}
        </ThemedText>
        <ThemedText style={styles.value} size={ETextVariant.Size_03_Weight_500}>
          {''}
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.separator} />

      <ThemedView style={styles.infoRow}>
        <ThemedText style={styles.label} size={ETextVariant.Size_03_Weight_400}>
          {t('healthInsurance.category', 'Category')}
        </ThemedText>
        <ThemedText style={styles.value} size={ETextVariant.Size_03_Weight_500}>
          {healthInsuranceData?.Category || ''}
        </ThemedText>
      </ThemedView>
    </ThemedView>
  );
};
