import { InfoIcon } from '@assets/svgs';
import InfoBottomSheet from '@component/InfoBottomSheet';
import ScreenWrapper from '@component/ScreenWrapper';
import { ThemedButton } from '@component/ThemedButton';
import { ThemedText } from '@component/ThemedText';
import { ThemedView } from '@component/ThemedView';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { ETextVariant } from '@visuals/app_fonts';
import React from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { ProfileAvatar } from '../../../profile/presentation/components';
import { useEmployeeIdLoginScreenLogic } from '../../hooks/useEmployeeIdLoginScreenLogic';
import { createEmployeeIdLoginStyles } from '../styles/employeeIdLoginStyles';
import { createReAuthStyles } from '../styles/reAuthStyles';
export const ReAuthScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createEmployeeIdLoginStyles(colors, isRTL);
  const reAuthStyles = createReAuthStyles(colors);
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
    user,
    handleLoginWithDifferent,
    handleEmployeeIdChange,
  } = useEmployeeIdLoginScreenLogic();

  return (
    <ScreenWrapper>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <ThemedView style={styles.inner} overrideTheme>
            <ThemedView overrideTheme>
              {/* Profile Image and Username */}
              <ThemedView style={reAuthStyles.profileSection} overrideTheme>
                <ProfileAvatar
                  name={
                    user.employeeDetails?.NameInfo.FirstName +
                    ' ' +
                    user.employeeDetails?.NameInfo.LastName
                  }
                  size={reAuthStyles.profileImage.width}
                />
                <ThemedText
                  size={ETextVariant.Size_07_Weight_500}
                  style={reAuthStyles.username}
                >
                  {user.employeeDetails?.NameInfo.FirstName}{' '}
                  {user.employeeDetails?.NameInfo.LastName} 👋
                </ThemedText>
              </ThemedView>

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
                    size={ETextVariant.Size_01_Weight_400}
                    overrideTheme
                  >
                    {t('employeeId.label')}
                  </ThemedText>

                  <TextInput
                    style={styles.input}
                    keyboardType="number-pad"
                    value={employeeId}
                    onChangeText={handleEmployeeIdChange}
                    placeholder={'XXXXXXXX'}
                    placeholderTextColor={colors.ON_SURFACE_VARIANT}
                    returnKeyType="done"
                    onFocus={() => setIsInputFocused(true)}
                    onBlur={() => setIsInputFocused(false)}
                    editable={false}
                  />
                </ThemedView>
                <TouchableOpacity
                  onPress={openInfoSheet}
                  style={{ alignSelf: 'center' }}
                >
                  <InfoIcon color={colors.PRIMARY} />
                </TouchableOpacity>
              </ThemedView>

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
                    {t('employeeId.tapHere')}
                  </ThemedText>
                </ThemedText>
              )}
            </ThemedView>

            {/* Bottom section with button and login with different option */}
            <ThemedView style={reAuthStyles.bottomSection} overrideTheme>
              <ThemedButton
                onPress={handleContinue}
                text={
                  isLoading ? t('employeeId.sending') : t('userLogin.login')
                }
                disabled={isLoading || !user.employeeDetails?.EmployeeNumber}
              />

              {/* Login with different employee ID option */}
              <TouchableOpacity
                style={reAuthStyles.loginWithDifferentContainer}
                onPress={handleLoginWithDifferent}
              >
                <ThemedText
                  size={ETextVariant.Size_04_Weight_500}
                  style={reAuthStyles.loginWithDifferentText}
                  overrideTheme
                >
                  {t('employeeId.LoginWithDifferent')}
                </ThemedText>
              </TouchableOpacity>
            </ThemedView>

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

export default ReAuthScreen;
