import React from 'react';
import { ThemedText, ThemedView } from '@core/components';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { createProfileInfoCardStyles } from '../styles';

interface ProfileInfoCardProps {
  emiratesId: string;
  employeeId: string;
  mobileNumber: string;
}

export const ProfileInfoCard: React.FC<ProfileInfoCardProps> = ({
  emiratesId,
  employeeId,
  mobileNumber,
}) => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createProfileInfoCardStyles(colors, isRTL);

  return (
    <ThemedView style={styles.container} overrideTheme>
      <ThemedView style={styles.infoRow} overrideTheme>
        <ThemedText style={styles.label}>
          {t('profile.edit.emiratesId', 'Emirates ID')}
        </ThemedText>
        <ThemedText style={styles.value}>{emiratesId}</ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.separator} overrideTheme />
      
      <ThemedView style={styles.infoRow} overrideTheme>
        <ThemedText style={styles.label}>
          {t('profile.edit.employeeId', 'Employee ID')}
        </ThemedText>
        <ThemedText style={styles.value}>{employeeId}</ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.separator} overrideTheme />
      
      <ThemedView style={styles.infoRow} overrideTheme>
        <ThemedText style={styles.label}>
          {t('profile.edit.mobileNumber', 'Mobile number')}
        </ThemedText>
        <ThemedText style={styles.value}>{mobileNumber}</ThemedText>
      </ThemedView>
    </ThemedView>
  );
};
