import { ThemedButton } from '@component/ThemedButton';
import { ThemedText } from '@component/ThemedText';
import { ThemedView } from '@component/ThemedView';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useEmployeeIdLoginScreenLogic } from '../../hooks/useEmployeeIdLoginScreenLogic';
import { createEmployeeIdLoginStyles } from '../styles/employeeIdLoginStyles';
import ArrowBack from '@component/ArrowBack';
import ScreenWrapper from '@component/ScreenWrapper';
import InfoBottomSheet from '@component/InfoBottomSheet';

export const EmployeeIdLoginScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createEmployeeIdLoginStyles(colors, isRTL);
  const {
    isInputFocused,
    setIsInputFocused,
    error,
    isLoading,
    employeeId,
    setEmployeeId,
    openInfoSheet,
    openErrorSheet,
    handleContinue,
    handleCloseErrorSheet,
    handleCloseInfoSheet,
    infoSheetRef,
    errorSheetRef,
  } = useEmployeeIdLoginScreenLogic();

  return (
    <ScreenWrapper>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <ThemedView style={styles.inner} overrideTheme>
            <ThemedView overrideTheme>
              {/* Header with Back Arrow */}
              <ArrowBack />

              <ThemedText style={styles.title}>
                {t('employeeId.title')}
              </ThemedText>
              <ThemedText style={styles.subtitle} variant="onSurfaceVariant">
                {t('employeeId.subtitle')}
              </ThemedText>

              <ThemedView
                style={[
                  styles.inputWrapper,
                  isInputFocused && styles.inputFocusedStyles,
                  error && styles.errorInputStyles,
                ]}
                overrideTheme
              >
                <ThemedView style={styles.labelFieldContainer} overrideTheme>
                  <ThemedText
                    style={[
                      styles.label,
                      isInputFocused && styles.labelFocused,
                      error && styles.labelError,
                    ]}
                    overrideTheme
                  >
                    {t('employeeId.label')}
                  </ThemedText>

                  <TextInput
                    style={styles.input}
                    keyboardType="number-pad"
                    value={employeeId}
                    onChangeText={setEmployeeId}
                    placeholder={'XXXXXXXX'}
                    placeholderTextColor={colors.ON_SURFACE_VARIANT}
                    returnKeyType="done"
                    onFocus={() => setIsInputFocused(true)}
                    onBlur={() => setIsInputFocused(false)}
                    // editable={!isLoading}
                  />
                </ThemedView>
                <TouchableOpacity
                  onPress={openInfoSheet}
                  style={{ alignSelf: 'center' }}
                >
                  <Icon
                    name="information-circle-outline"
                    size={styles.iconSize.fontSize}
                    color={colors.PRIMARY}
                  />
                </TouchableOpacity>
              </ThemedView>

              {error && (
                <ThemedText style={styles.errorText} overrideTheme>
                  {error}{' '}
                  <ThemedText
                    style={styles.link}
                    onPress={openErrorSheet}
                    overrideTheme
                  >
                    {t('employeeId.tapHere')}
                  </ThemedText>
                </ThemedText>
              )}
            </ThemedView>

            <ThemedButton
              style={styles.button}
              onPress={handleContinue}
              text={
                isLoading ? t('employeeId.sending') : t('employeeId.continue')
              }
              disabled={!employeeId.trim() || isLoading}
            />

            <InfoBottomSheet
              bottomSheetRef={infoSheetRef as any}
              title={t('employeeId.employeeIdQuery')}
              message={t('employeeId.needInformation')}
              buttonLabel={t('common.close')}
              onButtonPress={handleCloseInfoSheet}
            />

            <InfoBottomSheet
              bottomSheetRef={errorSheetRef as any}
              title={t('employeeId.havingProblem')}
              message={t('employeeId.havingProblemDesc')}
              buttonLabel={t('common.close')}
              onButtonPress={handleCloseErrorSheet}
            />
          </ThemedView>
        </ScrollView>
      </KeyboardAvoidingView>
    </ScreenWrapper>
  );
};
