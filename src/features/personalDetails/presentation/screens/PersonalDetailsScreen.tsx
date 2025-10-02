import React from 'react';
import { ScrollView } from 'react-native';
import {
  ThemedView,
  ThemedText,
  ScreenHeader,
  ThemedButton,
} from '@core/components';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import WrapperScreen from '@component/WrapperScreen';
import { AddIconCircle } from '@assets/svgs';
import { createPersonalDetailsStyles } from '../styles/PersonalDetailsStyles';
import { PersonalDetailsCard } from '../components';

const PersonalDetailsScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createPersonalDetailsStyles(colors, isRTL);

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
          {t('personalDetails.title', 'Personal details')}
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          {t(
            'personalDetails.subtitle',
            'Here is a breakdown of all your personal data',
          )}
        </ThemedText>
      </ThemedView>

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Personal Details Card */}
        <ThemedView variant="surfaceVariant" style={styles.cardContainer}>
          <PersonalDetailsCard
            title={t('personalDetails.titleValue', 'Mr')}
            firstName={t('personalDetails.firstNameValue', 'Salem')}
            lastName={t('personalDetails.lastNameValue', 'Haddad')}
            bloodGroup={t('personalDetails.bloodGroupValue', 'O+')}
            country={t('personalDetails.countryValue', 'Pakistan')}
            dateOfJoining={t(
              'personalDetails.dateOfJoiningValue',
              '12/12/2024',
            )}
            passportNumber={t(
              'personalDetails.passportNumberValue',
              'F123456789',
            )}
            dateOfBirth={t('personalDetails.dateOfBirthValue', '12/03/1989')}
          />
        </ThemedView>
      </ScrollView>

      {/* Request Correction Button */}
      <ThemedView style={styles.buttonContainer} overrideTheme>
        <ThemedButton
          text={t('personalDetails.requestCorrection', 'Request correction')}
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

export default PersonalDetailsScreen;
