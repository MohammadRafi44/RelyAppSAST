import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import MainNavigator from './main_navigator';
import { navigationRef } from '../navigation_handler';
import AuthNavigator from './auth_navigator';
import BootSplash from 'react-native-bootsplash';
import { useSelector } from 'react-redux';
import { RootState } from '@core/state/root_reducer';

const Navigation: React.FC = () => {
  const isLoggedIn = useSelector((state: RootState) => state.auth.isLoggedIn);

  return (
    <NavigationContainer
      ref={navigationRef}
      onReady={() => BootSplash.hide({ fade: true })}
    >
      {!isLoggedIn ? <MainNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};

export default Navigation;
