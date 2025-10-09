import { navigate } from '@routes/navigation_handler';
import routes from '@routes/routes';


export const useProfileScreenLogic = () => {

    
  const handleNotificationPress = () => {
    console.log('Notification pressed');
  };

  const handlePersonalDataPress = () => {
    navigate(routes.PROFILE_EDIT_SCREEN);
  };

  const handleLeavesPress = () => {
    console.log('Leaves pressed');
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

  const handleLogoutPress = () => {
    console.log('Logout pressed');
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
  };
};