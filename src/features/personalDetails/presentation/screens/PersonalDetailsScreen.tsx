import { AddIconCircle } from '@assets/svgs';
import ArrowBack from '@component/ArrowBack';
import WrapperScreen from '@component/WrapperScreen';
import { ThemedButton, ThemedText, ThemedView } from '@core/components';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { ETextVariant } from '@visuals/app_fonts';
import React from 'react';
import { ScrollView } from 'react-native';
import usePersonalDetailsScreenLogic from '../../hooks/usePersonalDetailsScreenLogic';
import { PersonalDetailsCard } from '../components';
import { createPersonalDetailsStyles } from '../styles/PersonalDetailsStyles';

const PersonalDetailsScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createPersonalDetailsStyles(colors, isRTL);
  const { handleRequestCorrectionPress } = usePersonalDetailsScreenLogic();

  return (
    <WrapperScreen style={styles.container}>
      {/* Title and Subtitle */}
      <ThemedView variant="surfaceVariant" style={styles.titleContainer}>
        {/* Header */}
        <ArrowBack />
        <ThemedText style={styles.title} size={ETextVariant.Size_07_Weight_500}>
          {t('personalDetails.title', 'Personal details')}
        </ThemedText>
        <ThemedText
          style={styles.subtitle}
          size={ETextVariant.Size_03_Weight_400}
        >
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
        <ThemedView variant="surfaceVariant">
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
          leftComponent={<AddIconCircle color={colors.WHITE} />}
        />
      </ThemedView>
    </WrapperScreen>
  );
};

export default PersonalDetailsScreen;
