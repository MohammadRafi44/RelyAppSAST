import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import MainNavigator from './main_navigator';
import {navigationRef} from '../navigation_handler';
import AuthNavigator from './auth_navigator';
import BootSplash from 'react-native-bootsplash'

const Navigation: React.FC = () => {
    
  return (
    <NavigationContainer ref={navigationRef} onReady={()=>BootSplash.hide({fade:true})}>
        {false? <AuthNavigator/> : <MainNavigator />}
    </NavigationContainer>
  );
};

export default Navigation;
