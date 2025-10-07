import { useState, useCallback } from 'react';
import { Linking } from 'react-native';
import { useDispatch } from 'react-redux';
import { requestNotifications } from 'react-native-permissions';
import { AppDispatch } from '@core/state/store';
import routes from '@routes/routes';
import { useAppLocalization } from '@core/hooks';
import { updatePermissions } from '../state/auth_slice';
import { navigate } from '@routes/navigation_handler';

export const useNotificationPermissionsScreenLogic = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useAppLocalization();

  const [notifications, setNotifications] = useState(false);
  const [showSettingsDialog, setShowSettingsDialog] = useState(false);

  const handleNotificationPermission = useCallback(async () => {
    const result = await requestNotifications(['alert', 'badge', 'sound']);

    if (result.status === 'granted') {
      setNotifications(true);
      dispatch(updatePermissions({ notifications: true }));
      navigate(routes.PERMISSIONS_SCREEN);
    } else {
      setShowSettingsDialog(true);
    }
  }, [t, dispatch]);

  const handleOpenSettings = useCallback(() => {
    setShowSettingsDialog(false);
    Linking.openSettings();
  }, []);

  const handleCancelSettings = useCallback(() => {
    setShowSettingsDialog(false);
  }, []);

  return {
    t,
    notifications,
    showSettingsDialog,
    handleNotificationPermission,
    handleOpenSettings,
    handleCancelSettings,
  };
};
