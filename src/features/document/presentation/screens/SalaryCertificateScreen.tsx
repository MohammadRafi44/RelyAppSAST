import React, { useRef, useState } from 'react';
import { ScrollView, View, Text } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ScreenHeader } from '@core/components/ScreenHeader';
import { ThemedText, ThemedView, ThemedIconButton } from '@core/components';
import WrapperScreen from '@core/components/WrapperScreen';
import { AddIconCircle } from '@assets/svgs';
import { useSalaryCertificateScreenLogic } from '../../hooks';
import CommonBottomSheet from '@component/CommonBottomSheet';
import { useAppTheme } from '@core/hooks';
import { _scaleWidth } from '@core/config/ui_config';

interface SalaryCertificateScreenProps {
  route?: {
    params?: {
      documentType?: string;
    };
  };
}

export const SalaryCertificateScreen: React.FC<
  SalaryCertificateScreenProps
> = ({ route }) => {
  const { colors } = useAppTheme();
  const { styles, handleBackPress, handleGenerateDocument, isGenerating, t } =
    useSalaryCertificateScreenLogic({ route });

  // Bottom sheet ref
  const bottomSheetRef = useRef<BottomSheetModal>(null!);

  // State for company name
  const [companyName, setCompanyName] = useState('');

  // Plus icon with rounded border
  const PlusIcon = () => (
    <View style={styles.plusIconContainer}>
      <Icon name="add" size={16} color="#FFFFFF" />
    </View>
  );

  // Handle button press - open bottom sheet
  const handleButtonPress = () => {
    bottomSheetRef.current?.snapToIndex(0);
  };

  // Handle generate from bottom sheet
  const handleGenerateFromSheet = () => {
    if (companyName.trim()) {
      console.log('Generating certificate for company:', companyName.trim());
      // TODO: Implement actual generation logic
      bottomSheetRef.current?.snapToIndex(-1);
      setCompanyName(''); // Reset form
    }
  };

  // Handle close bottom sheet
  const handleCloseSheet = () => {
    bottomSheetRef.current?.snapToIndex(-1);
    setCompanyName(''); // Reset form
  };

  return (
    <WrapperScreen>
      <View style={styles.container}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <ScreenHeader
            onBackPress={handleBackPress}
            onHelpPress={handleHelpPress}
            title={t('salaryCertificate.title')}
          />

          {/* Empty State Message */}
          <ThemedView style={styles.emptyStateContainer}>
            <ThemedText variant="onSurfaceVariant" style={styles.emptyStateText}>
              {t('salaryCertificate.emptyState')}
            </ThemedText>
          </ThemedView>
        </ScrollView>

        {/* Generate Document Button - Fixed at bottom */}
        <ThemedButton
          text={t('salaryCertificate.generateNewCertificate')}
          variant="primary"
          size="medium"
          onPress={handleButtonPress}
          isLoading={isGenerating}
          loadingText={t('salaryCertificate.generating')}
          style={styles.generateButtonContainer}
          leftComponent={<PlusIcon />}
        />
      </View>

      {/* Bottom Sheet */}
      <CommonBottomSheet
        bottomSheetRef={bottomSheetRef}
        title={t('salaryCertificate.bottomSheet.title')}
        inputField={{
          label: t('salaryCertificate.bottomSheet.companyNameLabel'),
          value: companyName,
          onChangeText: setCompanyName,
          placeholder: t('salaryCertificate.bottomSheet.companyNamePlaceholder'),
        }}
        buttonLabel={t('salaryCertificate.bottomSheet.generateButton')}
        onButtonPress={handleGenerateFromSheet}
      />
        {/* Generate Document Button - Fixed at Bottom */}
        <ThemedView style={styles.bottomButtonContainer}>
          <ThemedIconButton
            text={t('salaryCertificate.generateButton')}
            onPress={handleGenerateDocument}
            isLoading={isGenerating}
            loadingText={t('salaryCertificate.generating')}
            icon={
              <AddIconCircle
                width={_scaleWidth(5)}
                height={_scaleWidth(5)}
                color={colors.ON_PRIMARY}
              />
            }
            style={styles.generateButton}
          />
        </ThemedView>
      </ThemedView>
    </WrapperScreen>
  );
};
