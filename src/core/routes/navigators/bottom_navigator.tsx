import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import routes from '../routes';
import * as Screens from '../routes_barrel';
import { BriefCaseIcon, HomeIcon, UserIcon, WarningIcon } from '@assets/svgs';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { StyleSheet } from 'react-native';
import { ThemedView } from '@component';
import { _fontPX, HPX, WPX } from '@config/ui_config';
import { ColorScheme } from '@visuals/colors';
import { FONT } from '@visuals/typography';

const BottomNavigator = () => {
  const Tab = createBottomTabNavigator();
  const { t, isRTL } = useAppLocalization();
  const { colors } = useAppTheme();
  const styles = createBottomNavigatorStyles(colors, isRTL);
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarItemStyle: styles.tabBarItem,
        tabBarInactiveTintColor: colors.ON_SECONDARY_VARIANT,
        tabBarActiveTintColor: colors.PRIMARY,
        tabBarLabelStyle: styles.tabBarLabelStyle,
      }}
    >
      <Tab.Screen
        name={routes.DASHBOARD_SCREEN}
        component={Screens.DashboardScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <ThemedView
              style={focused ? styles.iconContainer : {}}
              overrideTheme
            >
              <HomeIcon color={color} />
            </ThemedView>
          ),
          tabBarLabel: t('bottomNavigation.home'),
        }}
      />
      <Tab.Screen
        name={routes.MY_JOB_SCREEN}
        component={Screens.MyJobScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <ThemedView
              style={focused ? styles.iconContainer : {}}
              overrideTheme
            >
              <BriefCaseIcon color={color} />
            </ThemedView>
          ),
          tabBarLabel: t('bottomNavigation.myJob'),
        }}
      />
      <Tab.Screen
        name={routes.PROFILE_SCREEN}
        component={Screens.ProfileScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <ThemedView
              style={focused ? styles.iconContainer : {}}
              overrideTheme
            >
              <UserIcon color={color} />
            </ThemedView>
          ),
          tabBarLabel: t('bottomNavigation.myProfile'),
        }}
      />
      <Tab.Screen
        name={routes.SOS_SCREEN}
        component={Screens.SosScreen}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <ThemedView
              style={focused ? styles.iconContainer : {}}
              overrideTheme
            >
              <WarningIcon color={color} />
            </ThemedView>
          ),
          tabBarLabel: t('bottomNavigation.sos'),
        }}
      />
    </Tab.Navigator>
  );
};

const createBottomNavigatorStyles = (colors: ColorScheme, isRTL: boolean) =>
  StyleSheet.create({
    tabBar: {
      backgroundColor: colors.WHITE,
      borderTopWidth: 0,
      borderRadius: WPX(16),
      height: HPX(82),
      shadowColor: colors.BLACK,
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 5,
    },
    tabBarItem: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: HPX(8),
    },
    iconContainer: {
      width: WPX(46),
      height: HPX(26),
      backgroundColor: colors.PRIMARY85,
      borderRadius: WPX(20),
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: HPX(4),
    },
    iconSize: {
      fontSize: _fontPX(20),
    },
    tabBarLabelStyle: {
      fontSize: FONT.Size_01_Weight_500.fontSize,
      fontFamily: FONT.Size_01_Weight_500.fontFamily,
    },
  });

export default BottomNavigator;
