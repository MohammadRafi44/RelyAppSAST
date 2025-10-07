import React from 'react';
import { ThemedText, ThemedView } from '@core/components';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { createProfileInfoCardStyles } from '../styles';
import { ETextVariant } from '@visuals/app_fonts';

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
        <ThemedText style={styles.label} size={ETextVariant.Size_03_Weight_400}>
          {t('profile.edit.emiratesId', 'Emirates ID')}
        </ThemedText>
        <ThemedText style={styles.value} size={ETextVariant.Size_03_Weight_500}>{emiratesId}</ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.separator} overrideTheme />
      
      <ThemedView style={styles.infoRow} overrideTheme>
        <ThemedText style={styles.label} size={ETextVariant.Size_03_Weight_400}>
          {t('profile.edit.employeeId', 'Employee ID')}
        </ThemedText>
        <ThemedText style={styles.value} size={ETextVariant.Size_03_Weight_500}>{employeeId}</ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.separator} overrideTheme />
      
      <ThemedView style={styles.infoRow} overrideTheme>
        <ThemedText style={styles.label} size={ETextVariant.Size_03_Weight_400}>
          {t('profile.edit.mobileNumber', 'Mobile number')}
        </ThemedText>
        <ThemedText style={styles.value} size={ETextVariant.Size_03_Weight_500}>{mobileNumber}</ThemedText>
      </ThemedView>
    </ThemedView>
  );
};
