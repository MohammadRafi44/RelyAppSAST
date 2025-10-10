import React from 'react';
import { ThemedText, ThemedView } from '@core/components';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { createPersonalDetailsCardStyles } from '../styles/PersonalDetailsCardStyles';

interface PersonalDetailsCardProps {
  title: string;
  firstName: string;
  lastName: string;
  bloodGroup: string;
  country: string;
  dateOfJoining: string;
  passportNumber: string;
  dateOfBirth: string;
}

export const PersonalDetailsCard: React.FC<PersonalDetailsCardProps> = ({
  title,
  firstName,
  lastName,
  bloodGroup,
  country,
  dateOfJoining,
  passportNumber,
  dateOfBirth,
}) => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createPersonalDetailsCardStyles(colors, isRTL);

  const renderDetailRow = (label: string, value: string, isLast: boolean = false) => (
    <>
      <ThemedView style={styles.infoRow}>
        <ThemedText style={styles.label}>{label}</ThemedText>
        <ThemedText style={styles.value}>{value}</ThemedText>
      </ThemedView>
      {!isLast && <ThemedView style={styles.separator} />}
    </>
  );

  return (
    <ThemedView style={styles.container}>
      {/* {renderDetailRow(
        t('personalDetails.titleLabel', 'Title'),
        title
      )} */}
      {renderDetailRow(
        t('personalDetails.firstName', 'First name'),
        firstName
      )}
      {renderDetailRow(
        t('personalDetails.lastName', 'Last name'),
        lastName
      )}
      {renderDetailRow(
        t('personalDetails.bloodGroup', 'Blood group'),
        bloodGroup
      )}
      {renderDetailRow(
        t('personalDetails.country', 'Country'),
        country
      )}
      {renderDetailRow(
        t('personalDetails.dateOfJoining', 'Date of joining'),
        dateOfJoining
      )}
      {renderDetailRow(
        t('personalDetails.passportNumber', 'Passport number'),
        passportNumber
      )}
      {renderDetailRow(
        t('personalDetails.dateOfBirth', 'Date of birth'),
        dateOfBirth,
        true
      )}
    </ThemedView>
  );
};
