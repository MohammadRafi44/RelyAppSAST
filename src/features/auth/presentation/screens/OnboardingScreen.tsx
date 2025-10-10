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
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import routes from '@routes/routes';
import { navigate } from '@routes/navigation_handler';
import { ETextVariant } from '@visuals/app_fonts';
import { useSelector } from 'react-redux';
import { RootState } from '@reduxjs/toolkit/query';

export const OnboardingScreen: React.FC = () => {
  const { t, isRTL } = useAppLocalization();
  const { colors } = useAppTheme();
  const user = useSelector((state: RootState) => state.auth.employeeDetails);
  const styles = createOnboardingStyles(colors, isRTL);

  const privacyPolicySheetRef = useRef<BottomSheetModal>(null);
  const tcSheetRef = useRef<BottomSheetModal>(null);

  const handlePrivacyPolicy = () => {
    privacyPolicySheetRef.current?.present();
  };
  const handleTermsAndConditions = () => {
    tcSheetRef.current?.present();
  };

  const handleGetStarted = () => {
    if(user){
      navigate(routes.REAUTH_SCREEN);
    }else{
      navigate(routes.EMPLOYEE_ID_LOGIN_SCREEN);
    }

  };

  return (
    <ScreenWrapper style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ThemedView style={styles.titleBlock} overrideTheme>
          <LogoIcon />
          <ThemedText
            style={styles.titleText}
            size={ETextVariant.Size_08_Weight_400}
          >
            {t('login.yourJob')}
          </ThemedText>
          <ThemedText
            style={styles.subtitleText}
            size={ETextVariant.Size_08_Weight_500}
          >
            {t('login.simplified')}
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.benefitsBlock} overrideTheme>
          <BenefitList />
        </ThemedView>

        <ThemedView style={styles.footerBlock} overrideTheme>
          <ThemedText
            style={styles.disclaimerText}
            variant="onSurface"
            size={ETextVariant.Size_02_Weight_500}
          >
            {t('login.byGettingStarted')}{' '}
            <ThemedText
              style={styles.highlightedText}
              onPress={handleTermsAndConditions}
              size={ETextVariant.Size_02_Weight_500}
            >
              {t('login.termsAndConditions')}
            </ThemedText>{' '}
            {t('login.and')}{' '}
            <ThemedText
              style={styles.highlightedText}
              onPress={handlePrivacyPolicy}
              size={ETextVariant.Size_02_Weight_500}
            >
              {t('login.privacyPolicy')}
            </ThemedText>
          </ThemedText>
          <ThemedButton
            text={t('login.cta')}
            style={styles.cta}
            onPress={handleGetStarted}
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
