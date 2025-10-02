import React from 'react';
import { ThemedText, ThemedView } from '@core/components';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { createHealthInsuranceCardStyles } from '../styles/HealthInsuranceCardStyles';


interface HealthInsuranceCardProps {
  providerName: string;
  cardNumber: string;
  category: string;
}

export const HealthInsuranceCard: React.FC<HealthInsuranceCardProps> = ({
  providerName,
  cardNumber,
  category,
}) => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createHealthInsuranceCardStyles(colors, isRTL);

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.infoRow}>
        <ThemedText style={styles.label}>
          {t('healthInsurance.providerName', 'Insurance provider name')}
        </ThemedText>
        <ThemedText style={styles.value}>{providerName}</ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.separator} />
      
      <ThemedView style={styles.infoRow}>
        <ThemedText style={styles.label}>
          {t('healthInsurance.cardNumber', 'Insurance card number')}
        </ThemedText>
        <ThemedText style={styles.value}>{cardNumber}</ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.separator} />
      
      <ThemedView style={styles.infoRow}>
        <ThemedText style={styles.label}>
          {t('healthInsurance.category', 'Category')}
        </ThemedText>
        <ThemedText style={styles.value}>{category}</ThemedText>
      </ThemedView>
    </ThemedView>
  );
};
