import React, { useRef } from 'react';
import { ScrollView } from 'react-native';

import ScreenWrapper from '@component/ScreenWrapper';
import { ThemedButton } from '@component/ThemedButton';
import { ThemedText } from '@component/ThemedText';
import { ThemedView } from '@component/ThemedView';
import { LogoIcon } from '@core/assets/svgs';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import BenefitList from '../components/BenefitList';
import { createOnboardingStyles } from '../styles/onboardingStyles';
import PolicyBottomSheet from '../components/PolicyBottomSheet';
import BottomSheet from '@gorhom/bottom-sheet';
import routes from '@routes/routes';
import { navigate } from '@routes/navigation_handler';

export const OnboardingScreen: React.FC = () => {
  const { t, isRTL } = useAppLocalization();
  const { colors } = useAppTheme();
  const styles = createOnboardingStyles(colors, isRTL);

  const privacyPolicySheetRef = useRef<BottomSheet>(null);
  const tcSheetRef = useRef<BottomSheet>(null);

  const handlePrivacyPolicy = () => {
    privacyPolicySheetRef.current?.expand();
  };
  const handleTermsAndConditions = () => {
    tcSheetRef.current?.expand();
  };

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
            <ThemedText
              style={styles.highlightedText}
              onPress={handleTermsAndConditions}
            >
              {t('login.termsAndConditions')}
            </ThemedText>{' '}
            {t('login.and')}{' '}
            <ThemedText
              style={styles.highlightedText}
              onPress={handlePrivacyPolicy}
            >
              {t('login.privacyPolicy')}
            </ThemedText>
          </ThemedText>
          <ThemedButton
            text={t('login.cta')}
            style={styles.cta}
            onPress={() => navigate(routes.EMPLOYEE_ID_LOGIN_SCREEN)}
          />
        </ThemedView>
        <PolicyBottomSheet
          bottomSheetRef={privacyPolicySheetRef as any}
          title="Privacy Policy"
        />
        <PolicyBottomSheet
          bottomSheetRef={tcSheetRef as any}
          title="Terms and Conditions"
        />
      </ScrollView>
    </ScreenWrapper>
  );
};
