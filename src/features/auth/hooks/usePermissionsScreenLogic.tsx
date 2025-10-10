import { useCallback, useMemo, useState } from 'react';
import { Platform, Linking } from 'react-native';
import ReactNativeBiometrics from 'react-native-biometrics';
import { PERMISSIONS, request, check, RESULTS } from 'react-native-permissions';
import { useDispatch } from 'react-redux';
import { updatePermissions } from '../state/auth_slice';
import { AppDispatch } from '@core/state/store';
import routes from '@routes/routes';
import { useAppLocalization } from '@core/hooks';
import { setBiometricEnabled } from '@core/utils/securePreferences';

// Import icons
import { navigate } from '@routes/navigation_handler';
import { BiometricIcon, LocationIcon } from '@assets/svgs';

export type PermissionsItem = {
  id: string;
  icon: any;
  titleKey: string;
  subtitleKey: string;
};

export const usePermissionsScreenLogic = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useAppLocalization();

  const [location, setLocation] = useState(false);
  const [biometric, setBiometric] = useState(false);

  // Dialog states
  const [showLocationSettingsDialog, setShowLocationSettingsDialog] = useState(false);
  const [showBiometricDialog, setShowBiometricDialog] = useState(false);
  const [showErrorDialog, setShowErrorDialog] = useState(false);

  const [dialogContent, setDialogContent] = useState({
    title: '',
    description: '',
  });

  /**
   * Permission items list for UI rendering
   */
  const items: PermissionsItem[] = useMemo(
    () => [
      {
        id: 'location',
        icon: LocationIcon,
        titleKey: 'permissions.location.title',
        subtitleKey: 'permissions.location.subtitle',
      },
      {
        id: 'biometric',
        icon: BiometricIcon,
        titleKey: 'permissions.biometric.title',
        subtitleKey: 'permissions.biometric.subtitle',
      },
    ],
    [],
  );

  /**
   * Handle Location Permission
   */
  const handleLocationPermission = useCallback(async () => {
    try {
      const permission =
        Platform.OS === 'ios'
          ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
          : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;

      // First check current permission status
      const currentStatus = await check(permission);

      if (currentStatus === RESULTS.GRANTED) {
        setLocation(true);
        dispatch(updatePermissions({ location: true }));
        return true;
      }

      // If already blocked, show settings dialog immediately
      if (currentStatus === RESULTS.BLOCKED) {
        setLocation(false);
        dispatch(updatePermissions({ location: false }));
        setShowLocationSettingsDialog(true);
        return false;
      }

      // Request permission
      const result = await request(permission);

      if (result === RESULTS.GRANTED) {
        setLocation(true);
        dispatch(updatePermissions({ location: true }));
        return true;
      }

      // If denied or blocked, show settings dialog
      if (result === RESULTS.DENIED || result === RESULTS.BLOCKED) {
        setLocation(false);
        dispatch(updatePermissions({ location: false }));
        setShowLocationSettingsDialog(true);
      }

      return false;
    } catch (error) {
      setDialogContent({
        title: t('permissions.location.errorTitle'),
        description: t('permissions.location.errorDescription'),
      });
      setShowErrorDialog(true);
      return false;
    }
  }, [dispatch, t]);

  /**
   * Handle Biometric Permission
   */
  const handleBiometricPermission = useCallback(async () => {
    const rnBiometrics = new ReactNativeBiometrics();

    try {
      const { available } = await rnBiometrics.isSensorAvailable();

      if (available) {
        setDialogContent({
          title: t('permissions.biometric.enableTitle'),
          description: t('permissions.biometric.enableDescription'),
        });
        setShowBiometricDialog(true);
        return false;
      }

      setDialogContent({
        title: t('permissions.biometric.notAvailableTitle'),
        description: t('permissions.biometric.notAvailableDescription'),
      });
      setShowErrorDialog(true);
      return false;
    } catch (error) {
      setDialogContent({
        title: t('permissions.biometric.errorTitle'),
        description: t('permissions.biometric.errorDescription'),
      });
      setShowErrorDialog(true);
      return false;
    }
  }, [dispatch, t]);

  const confirmEnableBiometric = useCallback(async () => {
    setShowBiometricDialog(false);
    const rnBiometrics = new ReactNativeBiometrics();
    try {
      const { success } = await rnBiometrics.simplePrompt({
        promptMessage: t('permissions.biometric.promptMessage'),
      });
      if (success) {
        setBiometric(true);
        dispatch(updatePermissions({ biometric: true }));
        await setBiometricEnabled(true);
        return;
      }

      // User canceled or failed
      setBiometric(false);
      await setBiometricEnabled(false);
    } catch (error) {
      setBiometric(false);
      await setBiometricEnabled(false);
      setDialogContent({
        title: t('permissions.biometric.errorTitle'),
        description: t('permissions.biometric.errorDescription'),
      });
      setShowErrorDialog(true);
    }
  }, [dispatch, t]);

  const declineEnableBiometric = useCallback(async () => {
    setShowBiometricDialog(false);
    setBiometric(false);
    await setBiometricEnabled(false);
  }, []);

  /**
   * Handle Continue → check permissions then navigate
   */
  const handleContinue = useCallback(async () => {
    const locationGranted = await handleLocationPermission();

    // Proceed if at least location is granted (biometric is optional)
    if (locationGranted) {
      setTimeout(() => {
        navigate(routes.SUCCESS_SCREEN);
      }, 1500);
    }
  }, [handleLocationPermission]);

  /**
   * Handle opening device settings
   */
  const handleOpenSettings = useCallback(() => {
    setShowLocationSettingsDialog(false);
    Linking.openSettings();
  }, []);

  /**
   * Handle canceling settings dialog
   */
  const handleCancelSettings = useCallback(() => {
    setShowLocationSettingsDialog(false);
  }, []);

  return {
    items,
    handleContinue,
    location,
    biometric,
    showLocationSettingsDialog,
    showBiometricDialog,
    showErrorDialog,
    dialogContent,
    handleLocationPermission,
    handleBiometricPermission,
    confirmEnableBiometric,
    declineEnableBiometric,
    handleOpenSettings,
    handleCancelSettings,
    setShowLocationSettingsDialog,
    setShowBiometricDialog,
    setShowErrorDialog,
  };
};
