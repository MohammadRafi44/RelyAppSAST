import { useAppLocalization, useAppTheme } from '@core/hooks';
import React from 'react';

import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { createDocumentStyles } from '../styles';
import WrapperScreen from '@component/WrapperScreen';
import { ScreenHeader } from '@component/ScreenHeader';

const documents = [
  { id: 1, title: 'Passport', subtitle: '12 months to expire', icon: '🛂' },
  { id: 2, title: 'Emirates ID', subtitle: '8 months to expire', icon: '🪪' },
  { id: 3, title: 'Visa', subtitle: '16 months to expire', icon: '📄' },
  {
    id: 4,
    title: 'Driver’s license',
    subtitle: '16 months to expire',
    icon: '🚗',
  },
];

const certificates = [
  {
    id: 1,
    title: 'Salary certificate',
    subtitle: 'Last: May 2025',
    icon: '📷',
  },
  { id: 2, title: 'ILOE', subtitle: 'Updated', icon: '🧾' },
  { id: 3, title: 'Work permit', subtitle: '2014', icon: '✉️' },
];

export const DocumentScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createDocumentStyles(colors, isRTL);

  const handleNotificationPress = () => {
    console.log('Notification pressed');
  };

  const handlePersonalDataPress = () => {
    console.log('Personal data pressed');
  };

  const handlePersonalDetailsPress = () => {
    console.log('Personal details pressed');
  };

  const handleHealthInsurancePress = () => {
    console.log('Health insurance pressed');
  };

  const handleEmergencyContactPress = () => {
    console.log('Emergency contact pressed');
  };

  const handleLeavesPress = () => {
    console.log('Leaves pressed');
  };

  const handleDocumentsPress = () => {
    console.log('Documents pressed');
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
  const handleBackPress = () => {
    console.log('Back pressed');
    // Navigation.goBack();
  };

  const handleHelpPress = () => {
    console.log('Help pressed');
  };

  return (
    <WrapperScreen>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        {/* <Text style={styles.header}>My documents</Text> */}
        <ScreenHeader
          onBackPress={handleBackPress}
          onHelpPress={handleHelpPress}
          title="My documents"
        />
        {/* Documents Section */}
        {/* <Text style={styles.sectionTitle}>Documents</Text> */}
        <View style={styles.grid}>
          {documents.map(item => (
            <TouchableOpacity key={item.id} style={styles.card}>
              <Text style={styles.icon}>{item.icon}</Text>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Certificates Section */}
        <Text style={styles.sectionTitle}>Certificates</Text>
        <View style={styles.grid}>
          {certificates.map(item => (
            <TouchableOpacity key={item.id} style={styles.card}>
              <Text style={styles.icon}>{item.icon}</Text>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Warnings Section */}
        <Text style={styles.sectionTitle}>Warnings</Text>
        <View style={styles.warningBox}>
          <Text style={styles.warningText}>
            You don’t have any warning letter
          </Text>
        </View>
      </ScrollView>
    </WrapperScreen>
  );
};
