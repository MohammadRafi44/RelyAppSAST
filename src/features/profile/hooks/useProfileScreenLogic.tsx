import { navigate, navigationRef } from '@routes/navigation_handler';
import routes from '@routes/routes';
import { useDispatch, useSelector } from 'react-redux';
import { clearTokens } from '@core/utils/tokenStorage';
import { logout } from '../../auth/state/auth_slice';
import { RootState } from '@core/state/root_reducer';

export const useProfileScreenLogic = () => {
  const employeeDetails = useSelector(
    (state: RootState) => state.auth.employeeDetails,
  );
  const dispatch = useDispatch();

  const handleNotificationPress = () => {
    console.log('Notification pressed');
  };

  const handlePersonalDataPress = () => {
    navigate(routes.PROFILE_EDIT_SCREEN);
  };

  const handleLeavesPress = () => {
    navigate(routes.LEAVE_OVERVIEW_SCREEN);
  };

  const handleDocumentsPress = () => {
    navigate(routes.DOCUMENT_SCREEN);
  };

  const handleRosterPress = () => {
    console.log('Roster pressed');
  };

  const handleJobPortalPress = () => {
    console.log('Job portal pressed');
  };

  const handleFloatingActionPress = () => {
    console.log('Floating action pressed');
  };

  const handleLogoutPress = async () => {
    console.log('Logout pressed');
    try {
      // Clear stored tokens from secure storage
      await clearTokens();
      console.log('Tokens cleared successfully');

      // Reset Redux auth state - this will automatically trigger navigation to auth stack
      dispatch(logout());
      console.log('Redux state reset - isLoggedIn should now be false');

      console.log(
        'Logout successful - user will be automatically redirected to auth flow',
      );
    } catch (error) {
      console.error('Error during logout:', error);
      // Even if token clearing fails, still reset the Redux state
      dispatch(logout());
      console.log('Redux state reset after error');
    }
  };

  return {
    handleNotificationPress,
    handlePersonalDataPress,
    handleLeavesPress,
    handleDocumentsPress,
    handleRosterPress,
    handleJobPortalPress,
    handleFloatingActionPress,
    handleLogoutPress,
    employeeDetails,
  };
};
