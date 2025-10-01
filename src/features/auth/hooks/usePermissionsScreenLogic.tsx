import { useCallback, useMemo, useState } from 'react';
import { Platform } from 'react-native';
import ReactNativeBiometrics from 'react-native-biometrics';
import { PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import { useDispatch } from 'react-redux';
import { updatePermissions } from '../state/auth_slice';
import { AppDispatch } from '@core/state/store';
import routes from '@routes/routes';

// Import icons
import LocationIcon from '@assets/svgs/LocationIcon.svg';
import BiometricIcon from '@assets/svgs/BiometricIcon.svg';
import { navigate } from '@routes/navigation_handler';

export type PermissionsItem = {
  id: string;
  icon: any;
  titleKey: string;
  subtitleKey: string;
};

export const usePermissionsScreenLogic = () => {
  const dispatch = useDispatch<AppDispatch>();

  const [location, setLocation] = useState(false);
  const [biometric, setBiometric] = useState(false);

  // Dialog states
  const [showGoToSettingPopup, setShowGoToSettingPopup] = useState(false);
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

      const result = await request(permission);

      if (result === RESULTS.GRANTED) {
        setLocation(true);
        dispatch(updatePermissions({ location: true }));
        return true;
      }

      if (result === RESULTS.BLOCKED) {
        setLocation(false);
        dispatch(updatePermissions({ location: false }));
        setShowGoToSettingPopup(true);
      }

      return false;
    } catch (error) {
      setDialogContent({
        title: 'Location Error',
        description: 'Unable to request location permission.',
      });
      setShowErrorDialog(true);
      return false;
    }
  }, [dispatch]);

  /**
   * Handle Biometric Permission
   */
  const handleBiometricPermission = useCallback(async () => {
    const rnBiometrics = new ReactNativeBiometrics();

    try {
      const { available } = await rnBiometrics.isSensorAvailable();

      if (available) {
        setBiometric(true);
        dispatch(updatePermissions({ biometric: true }));
        return true;
      }

      setDialogContent({
        title: 'Biometric Not Available',
        description: 'Your device does not support biometric authentication.',
      });
      setShowBiometricDialog(true);

      return false;
    } catch (error) {
      setDialogContent({
        title: 'Error',
        description: 'Failed to check biometric availability.',
      });
      setShowErrorDialog(true);
      return false;
    }
  }, [dispatch]);

  /**
   * Handle Continue → check permissions then navigate
   */
  const handleContinue = useCallback(async () => {
    const locationGranted = await handleLocationPermission();
    await handleBiometricPermission();

    // ✅ Proceed if at least location is granted
    if (locationGranted) {
      setTimeout(() => {
        navigate(routes.SUCCESS_SCREEN);
      }, 1500);
    }
  }, [handleLocationPermission, handleBiometricPermission]);

  return {
    items,
    handleContinue,
    location,
    biometric,
    showGoToSettingPopup,
    showBiometricDialog,
    showErrorDialog,
    dialogContent,
    handleLocationPermission,
    handleBiometricPermission,
    setShowGoToSettingPopup,
    setShowBiometricDialog,
    setShowErrorDialog,
  };
};
