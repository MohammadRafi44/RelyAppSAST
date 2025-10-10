import React from 'react';
import navigationStrings from '../routes';
import * as Screens from '../routes_barrel';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import GlobalErrors from '@component/GlobalErrors';
import { useSelector } from 'react-redux';
import { RootState } from '@reduxjs/toolkit/query';



export default function () {

  const Stack = createNativeStackNavigator();


  return (
    <Stack.Navigator>
      {/* <Stack.Screen
        name={navigationStrings.DEMO_SCREEN}
        component={Screens.DemoScreen}
        options={{ headerShown: false }}
      /> */}

      <Stack.Screen
        name={navigationStrings.ONBOARDING_SCREEN}
        component={Screens.OnboardingScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.EMPLOYEE_ID_LOGIN_SCREEN}
        component={Screens.EmployeeIdLoginScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.AUTH_SCREEN}
        component={Screens.AuthScreen}
        options={{ headerShown: false }}
      />
      
      <Stack.Screen
        name={navigationStrings.REAUTH_SCREEN}
        component={Screens.ReAuthScreen}
        options={{ headerShown: false }}
      />
      
      <Stack.Screen
        name={navigationStrings.REAUTH_SCREEN}
        component={Screens.ReAuthScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.OTP_SCREEN}
        component={Screens.OTPScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.NOTIFICATION_PERMISSION_SCREEN}
        component={Screens.NotificationPermissionsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.PERMISSIONS_SCREEN}
        component={Screens.PermissionsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.SUCCESS_SCREEN}
        component={Screens.SuccessScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.GLOBAL_ERRORS_SCREEN}
        component={Screens.GlobalErrors}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.DASHBOARD_SCREEN}
        component={Screens.DashboardScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
