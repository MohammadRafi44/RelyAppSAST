import * as Keychain from 'react-native-keychain';

const SERVICE_NAME = 'AGFS_EmployeeApp_Preferences';

const PREF_KEYS = {
  BIOMETRIC_ENABLED: 'biometric_enabled',
};

export const setBiometricEnabled = async (enabled: boolean): Promise<void> => {
  await Keychain.setInternetCredentials(
    `${SERVICE_NAME}_${PREF_KEYS.BIOMETRIC_ENABLED}`,
    PREF_KEYS.BIOMETRIC_ENABLED,
    enabled ? 'true' : 'false',
  );
};

export const getBiometricEnabled = async (): Promise<boolean> => {
  const result = await Keychain.getInternetCredentials(
    `${SERVICE_NAME}_${PREF_KEYS.BIOMETRIC_ENABLED}`,
  );
  if (result && result.password) {
    return result.password === 'true';
  }
  return false;
};

export const clearBiometricEnabled = async (): Promise<void> => {
  await Keychain.resetInternetCredentials({
    service: `${SERVICE_NAME}_${PREF_KEYS.BIOMETRIC_ENABLED}`,
  });
};


