import { TextInput, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import ScreenWrapper from '@core/components/ScreenWrapper';
import { ThemedView, ThemedText, ThemedButton } from '@core/components';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { createAuthStyles } from '../styles/authStyles';

const AuthScreen = () => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createAuthStyles(colors, isRTL);

  const [employeeId, setEmployeeId] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = () => {
    setIsLoading(true);
    // Handle login logic here
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <ScreenWrapper>
      <ThemedView variant="background" style={styles.container}>
        <ThemedView variant="surface" style={styles.contentContainer}>
          {/* Header */}
          <ThemedView variant="surface" style={styles.header}>
            <ThemedText variant="onSurface" style={styles.title}>
              {t('employeeId.title', 'Welcome to Rely')}
            </ThemedText>
            <ThemedText variant="onSurfaceVariant" style={styles.subtitle}>
              {t(
                'employeeId.subtitle',
                'Please enter your Employee ID to log in',
              )}
            </ThemedText>
          </ThemedView>

          {/* Form */}
          <ThemedView variant="surface" style={styles.formContainer}>
            <ThemedView variant="surfaceVariant" style={styles.inputContainer}>
              <ThemedText variant="onSurface" style={styles.label}>
                {t('employeeId.label', 'Employee ID')}
              </ThemedText>
              <TextInput
                style={styles.input}
                placeholder={t('employeeId.hint', 'Employee ID')}
                placeholderTextColor={colors.ON_SURFACE_VARIANT}
                value={employeeId}
                onChangeText={setEmployeeId}
                keyboardType="numeric"
                textAlign={isRTL ? 'right' : 'left'}
              />
            </ThemedView>

            <ThemedView variant="surface" style={styles.buttonContainer}>
              <ThemedButton
                variant="primary"
                size="large"
                onPress={handleLogin}
                isLoading={isLoading}
                loadingText={t('employeeId.sending', 'Sending OTP...')}
                text={t('employeeId.continue', 'Continue')}
              />
            </ThemedView>
          </ThemedView>

          {/* Help Section */}
          <ThemedView variant="surface" style={styles.helpContainer}>
            <ThemedText variant="onSurfaceVariant" style={styles.helpText}>
              {t('employeeId.helpTitle', 'Need help?')}
            </ThemedText>
            <TouchableOpacity>
              <ThemedText variant="onPrimary" style={styles.helpLink}>
                {t('employeeId.tapHere', 'tap here')}
              </ThemedText>
            </TouchableOpacity>
          </ThemedView>
        </ThemedView>
      </ThemedView>
    </ScreenWrapper>
  );
};

export default AuthScreen;
