import React from 'react';
import { ScrollView } from 'react-native';

import ScreenWrapper from '@component/ScreenWrapper';
import { ThemedButton } from '@component/ThemedButton';
import { ThemedText } from '@component/ThemedText';
import { ThemedView } from '@component/ThemedView';
import { LogoIcon } from '@core/assets/svgs';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import BenefitList from '../components/BenefitList';
import { createOnboardingStyles } from '../styles/onboardingStyles';

export const OnboardingScreen: React.FC = () => {
  const { t, isRTL } = useAppLocalization();
  const { colors } = useAppTheme();
  const styles = createOnboardingStyles(colors, isRTL);

  return (
    <ScreenWrapper style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ThemedView style={styles.titleBlock} overrideTheme>
          <LogoIcon
            width={styles.iconSize.fontSize}
            height={styles.iconSize.fontSize}
          />
          <ThemedText style={styles.titleText}>{t('login.yourJob')}</ThemedText>
          <ThemedText style={styles.subtitleText}>
            {t('login.simplified')}
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.benefitsBlock} overrideTheme>
          <BenefitList />
        </ThemedView>

        <ThemedView style={styles.footerBlock} overrideTheme>
          <ThemedText style={styles.disclaimerText} variant="onSurface">
            {t('login.byGettingStarted')}{' '}
            <ThemedText style={styles.highlightedText}>
              {t('login.termsAndConditions')}
            </ThemedText>{' '}
            {t('login.and')}{' '}
            <ThemedText style={styles.highlightedText}>
              {t('login.privacyPolicy')}
            </ThemedText>
          </ThemedText>
          <ThemedButton text={t('login.cta')} style={styles.cta} />
        </ThemedView>
      </ScrollView>
    </ScreenWrapper>
  );
};
