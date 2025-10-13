import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import MainNavigator from './main_navigator';
import { navigationRef } from '../navigation_handler';
import AuthNavigator from './auth_navigator';
import BootSplash from 'react-native-bootsplash';
import { useSelector } from 'react-redux';
import { RootState } from '@core/state/root_reducer';
import { getTokens } from '@core/utils/tokenStorage';

const Navigation: React.FC = () => {
  const isLoggedIn = useSelector((state: RootState) => state.auth.isLoggedIn);
  const [hasAccessToken, setHasAccessToken] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const checkToken = async () => {
      try {
        const tokens = await getTokens();
        setHasAccessToken(!!tokens?.AccessToken);
      } catch (error) {
        console.error('Error checking tokens:', error);
        setHasAccessToken(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkToken();
  }, [isLoggedIn]);

  // Watch for changes in isLoggedIn state to update token state
  useEffect(() => {
    if (!isLoggedIn) {
      setHasAccessToken(false);
    }
  }, [isLoggedIn]);

  // Show loading while checking token
  if (isLoading) {
    return null; // Or show a loading screen
  }

  // Use Redux state as primary check - if user is logged out, show auth navigator
  const shouldShowMainNavigator = isLoggedIn && hasAccessToken;

  console.log(
    'App Navigator - isLoggedIn:',
    isLoggedIn,
    'hasAccessToken:',
    hasAccessToken,
    'shouldShowMainNavigator:',
    shouldShowMainNavigator,
  );

  return (
    <NavigationContainer
      ref={navigationRef}
      onReady={() => BootSplash.hide({ fade: true })}
    >
      {shouldShowMainNavigator ? <MainNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};

export default Navigation;
