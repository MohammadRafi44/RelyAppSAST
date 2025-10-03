import { useAppLocalization, useAppTheme } from '@core/hooks';
import React from 'react';

import { ScreenHeader } from '@component/ScreenHeader';
import { ThemedText } from '@component/ThemedText';
import { ThemedView } from '@component/ThemedView';
import WrapperScreen from '@component/WrapperScreen';
import { WPX } from '@config/ui_config';
import { goBack, navigate } from '@routes/navigation_handler';
import { FlatList, View } from 'react-native';
import { SectionListBlock } from '../components';
import { getSections } from '../components/sectionsData';
import { createDocumentStyles } from '../styles/DocumentScreenStyles';

export const DocumentScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { t } = useAppLocalization();
  const styles = createDocumentStyles(colors);
  const sections = getSections(t);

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
      <ScreenHeader
        title={t('myDocuments.title')}
        onBackPress={handleBackPress}
        onHelpPress={handleHelpPress}
      />
      <ThemedView style={styles.container} overrideTheme>
        <FlatList
          data={sections}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <SectionListBlock title={item.title} data={item.data} />
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={
            <View style={{ marginTop: WPX(2) }}>
              <ThemedText style={styles.sectionTitle}>
                {t('profile.sections.warnings', 'Warnings')}
              </ThemedText>
              <View style={styles.warningBox}>
                <ThemedText style={styles.warningText}>
                  {t(
                    'profile.warnings.none',
                    'You don’t have any warning letter',
                  )}
                </ThemedText>
              </View>
            </View>
          }
        />
      </ThemedView>
    </WrapperScreen>
  );
};
