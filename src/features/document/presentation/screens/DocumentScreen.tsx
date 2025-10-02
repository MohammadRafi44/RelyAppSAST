import { useAppLocalization, useAppTheme } from '@core/hooks';
import React from 'react';

import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { createDocumentStyles } from '../styles';
import WrapperScreen from '@component/WrapperScreen';
import { ScreenHeader } from '@component/ScreenHeader';
import { goBack, navigate } from '@routes/navigation_handler';

const documents = [
  { id: 1, title: 'Passport', subtitle: '12 months to expire', icon: '🛂' },
  { id: 2, title: 'Emirates ID', subtitle: '8 months to expire', icon: '🪪' },
  { id: 3, title: 'Visa', subtitle: '16 months to expire', icon: '📄' },
  {
    id: 4,
    title: "Driver's license",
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
  { id: 2, title: 'Education certificate', subtitle: 'Updated', icon: '🧾' },

  { id: 3, title: 'Work permit', subtitle: '2014', icon: '✉️' },
];

export const DocumentScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { isRTL } = useAppLocalization();
  const styles = createDocumentStyles(colors, isRTL);

  const handleDocumentPress = (documentTitle: string) => {
    console.log(`Navigate to ${documentTitle}`);

    // Special handling for salary certificate
    if (documentTitle === 'Salary certificate') {
      navigate('salaryCertificateScreen', {
        documentType: documentTitle,
      });
      return;
    }

    // Navigate to the dynamic document details screen for other documents
    navigate('documentDetailsScreen', {
      documentType: documentTitle,
    });
  };

  const handleBackPress = () => {
    console.log('Back pressed');
    goBack();
  };

  const handleHelpPress = () => {
    console.log('Help pressed');
  };

  return (
    <WrapperScreen>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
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
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              onPress={() => handleDocumentPress(item.title)}
              activeOpacity={0.7}
            >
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
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              onPress={() => handleDocumentPress(item.title)}
              activeOpacity={0.7}
            >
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
