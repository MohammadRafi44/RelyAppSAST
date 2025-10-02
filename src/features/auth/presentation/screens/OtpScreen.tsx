import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { ThemedButton } from '@component/ThemedButton';
import { ThemedText } from '@component/ThemedText';
import { ThemedView } from '@component/ThemedView';
import ArrowBack from '@component/ArrowBack';
import InfoBottomSheet from '@component/InfoBottomSheet';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { OtpInput } from 'react-native-otp-entry';
import { createOtpScreenStyles } from '../styles/otpScreenStyles';
import { useOtpScreenLogic } from '../../hooks/useOtpScreenLogic';
import WrapperScreen from '@component/WrapperScreen';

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
        keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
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

              <ThemedText style={styles.title}>{t('otp.title')}</ThemedText>
              <ThemedText style={styles.subtitle} variant="onSurfaceVariant">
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
                <ThemedText style={styles.errorText} overrideTheme>
                  {error}{' '}
                  <ThemedText
                    style={styles.link}
                    onPress={openErrorSheet}
                    overrideTheme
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
                  >
                    {t('otp.resendCountdown', { seconds })}
                  </ThemedText>
                ) : (
                  <TouchableOpacity
                    onPress={handleResendOtp}
                    style={styles.resendButton}
                    disabled={isResending}
                  >
                    <ThemedText style={styles.resendButtonText}>
                      {isResending ? t('otp.sending') : t('otp.resendButton')}
                    </ThemedText>
                  </TouchableOpacity>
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
