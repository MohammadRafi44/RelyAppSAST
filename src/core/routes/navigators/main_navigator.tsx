import React from 'react';
import navigationStrings from '../routes';
import * as Screens from '../routes_barrel';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomNavigator from './bottom_navigator';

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
        name={navigationStrings.BOTTOM_NAVIGATOR}
        component={BottomNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.LEAVE_OVERVIEW_SCREEN}
        component={Screens.LeaveOverviewScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.LEAVE_CALENDAR_SCREEN}
        component={Screens.LeaveCalendarScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.LEAVE_DETAILS_SCREEN}
        component={Screens.LeaveDetailsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.LEAVE_TYPE_SELECTION_SCREEN}
        component={Screens.LeaveTypeSelectionScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.LEAVE_REQUEST_SCREEN}
        component={Screens.LeaveRequestScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.PAST_LEAVE_SCREEN}
        component={Screens.PastLeaveScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.PROFILE_SCREEN}
        component={Screens.ProfileScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.PROFILE_EDIT_SCREEN}
        component={Screens.ProfileEditScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.PERSONAL_DETAILS_SCREEN}
        component={Screens.PersonalDetailsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.EMERGENCY_CONTACTS_SCREEN}
        component={Screens.EmergencyContactsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.HEALTH_INSURANCE_SCREEN}
        component={Screens.HealthInsuranceScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.DOCUMENT_SCREEN}
        component={Screens.DocumentScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.DOCUMENT_DETAILS_SCREEN}
        component={Screens.DocumentDetailsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.DOCUMENT_REVIEW_SCREEN}
        component={Screens.DocumentReviewScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.ADDITIONAL_DOCUMENT_PAGE_SCREEN}
        component={Screens.AdditionalDocumentPageScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.SALARY_CERTIFICATE_SCREEN}
        component={Screens.SalaryCertificateScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.DASHBOARD_SCREEN}
        component={Screens.DashboardScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.CREATE_REQUEST_SCREEN}
        component={Screens.CreateRequestScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.CREATE_REQUEST_REASON_SCREEN}
        component={Screens.CreateRequestReasonScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.GLOBAL_ERRORS_SCREEN}
        component={Screens.GlobalErrors}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.UPLOAD_DOCUMENT}
        component={Screens.UploadDocument}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={navigationStrings.DOCUMENT_FORM}
        component={Screens.DocumentForm}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
