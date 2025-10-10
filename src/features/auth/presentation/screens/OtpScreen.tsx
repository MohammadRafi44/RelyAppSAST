import ArrowBack from '@component/ArrowBack';
import InfoBottomSheet from '@component/InfoBottomSheet';
import { ThemedButton } from '@component/ThemedButton';
import { ThemedText } from '@component/ThemedText';
import { ThemedView } from '@component/ThemedView';
import WrapperScreen from '@component/WrapperScreen';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { ETextVariant } from '@visuals/app_fonts';
import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { OtpInput } from 'react-native-otp-entry';
import { useOtpScreenLogic } from '../../hooks/useOtpScreenLogic';
import { createOtpScreenStyles } from '../styles/otpScreenStyles';

export const OTPScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createOtpScreenStyles(colors, isRTL);

  const {
    otpCode,
    setOtpCode,
    loading,
    error,
    seconds,
    isResending,
    handleVerifyOtp,
    handleResendOtp,
    phoneNumber,
    infoSheetRef,
    errorSheetRef,
    handleCloseInfoSheet,
    handleCloseErrorSheet,
    openErrorSheet,
  } = useOtpScreenLogic();

  return (
    <WrapperScreen>
      <KeyboardAvoidingView
        style={styles.flex1}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <ThemedView style={styles.inner} overrideTheme>
            {/* Header */}
            <ThemedView style={styles.container}>
              <ArrowBack />

              <ThemedText
                style={styles.title}
                size={ETextVariant.Size_07_Weight_500}
              >
                {t('otp.title')}
              </ThemedText>
              <ThemedText
                style={styles.subtitle}
                size={ETextVariant.Size_03_Weight_400}
                variant="onSurfaceVariant"
              >
                {t('otp.subtitle', { phoneMasked: phoneNumber || '***345' })}
              </ThemedText>

              {/* OTP Input */}
              <ThemedView style={styles.otpContainer} overrideTheme>
                <OtpInput
                  numberOfDigits={6}
                  focusColor={colors.PRIMARY}
                  onTextChange={setOtpCode}
                  theme={{
                    containerStyle: styles.otpWrapper,
                    pinCodeContainerStyle: {
                      ...styles.otpDigitBox,
                      ...(error ? styles.otpDigitBoxError : {}),
                    },
                    pinCodeTextStyle: {
                      ...styles.otpDigitText,
                      ...(error ? styles.otpDigitTextError : {}),
                    },
                    focusStickStyle: {
                      backgroundColor: colors.PRIMARY,
                    },
                  }}
                  autoFocus
                />
              </ThemedView>

              {/* Error */}
              {error && (
                <ThemedText
                  style={styles.errorText}
                  overrideTheme
                  size={ETextVariant.Size_02_Weight_400}
                >
                  {error}{' '}
                  <ThemedText
                    style={styles.link}
                    onPress={openErrorSheet}
                    overrideTheme
                    size={ETextVariant.Size_02_Weight_500}
                  >
                    {t('common.tapHere')}
                  </ThemedText>
                </ThemedText>
              )}

              {/* Resend */}
              <ThemedView overrideTheme>
                {seconds > 0 ? (
                  <ThemedText
                    style={styles.resendText}
                    variant="onSurfaceVariant"
                    size={ETextVariant.Size_02_Weight_400}
                  >
                    {t('otp.resendCountdown', { seconds })}
                  </ThemedText>
                ) : (
                  <ThemedButton
                    style={styles.resendButton}
                    onPress={handleResendOtp}
                    variant="outline"
                    textStyle={styles.resendButtonText}
                    text={
                      isResending ? t('otp.sending') : t('otp.resendButton')
                    }
                    disabled={isResending}
                  />
                )}
              </ThemedView>
            </ThemedView>

            {/* Continue Button */}
            <ThemedButton
              style={styles.button}
              onPress={handleVerifyOtp}
              text={loading ? t('otp.verifying') : t('otp.continue')}
              disabled={otpCode.length !== 6 || loading}
            />

            {/* Bottom Sheets */}
            <InfoBottomSheet
              bottomSheetRef={infoSheetRef as any}
              title={t('otp.failedLogin.title')}
              message={t('otp.failedLogin.message')}
              buttonLabel={t('otp.failedLogin.close')}
              onButtonPress={handleCloseInfoSheet}
            />

            <InfoBottomSheet
              bottomSheetRef={errorSheetRef as any}
              title={t('otp.failedLogin.title')}
              message={t('otp.failedLogin.message')}
              buttonLabel={t('otp.failedLogin.close')}
              onButtonPress={handleCloseErrorSheet}
            />
          </ThemedView>
        </ScrollView>
      </KeyboardAvoidingView>
    </WrapperScreen>
  );
};
