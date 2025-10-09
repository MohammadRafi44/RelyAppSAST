import React, { useRef, useState } from 'react';
import { ScrollView, View, Text } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ScreenHeader } from '@core/components/ScreenHeader';
import { ThemedText, ThemedView, ThemedIconButton, ThemedButton, FileItem } from '@core/components';
import WrapperScreen from '@core/components/WrapperScreen';
import { AddIconCircle, DocCertificateIcon, SalaryCertIcon } from '@assets/svgs';
import { useSalaryCertificateScreenLogic } from '../../hooks';
import CommonBottomSheet from '@component/CommonBottomSheet';
import { useAppTheme } from '@core/hooks';
import { _scaleWidth } from '@core/config/ui_config';
import { showToast } from '@utils/toastService';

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

  // Mock data for salary certificates (replace with real API data)
  const [salaryCertificates, setSalaryCertificates] = useState([
    {
      id: '1',
      fileName: 'Salary Certificate - ABC Company.pdf',
      companyName: 'ABC Company',
      generatedDate: '2024-01-15',
    },
    {
      id: '2', 
      fileName: 'Salary Certificate - XYZ Corp.pdf',
      companyName: 'XYZ Corp',
      generatedDate: '2024-01-10',
    },
  ]);

  // Mock download function
  const handleDownloadCertificate = (certificateId: string) => {
    console.log('Downloading certificate:', certificateId);
    // TODO: Implement actual download logic
  };

  // Mock preview function
  const handlePreviewCertificate = (certificateId: string) => {
    console.log('Previewing certificate:', certificateId);
    // TODO: Implement actual preview logic
  };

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
    handleGenerateDocument();
    if (companyName.trim()) {
      console.log('Generating certificate for company:', companyName.trim());
      
      // Add new certificate to the list
      const newCertificate = {
        id: Date.now().toString(),
        fileName: `Salary Certificate - ${companyName.trim()}.pdf`,
        description: `Generated on ${new Date().toISOString().split('T')[0]}`,
        companyName: companyName.trim(),
        generatedDate: new Date().toISOString().split('T')[0],
      };
      
      setSalaryCertificates(prev => [newCertificate, ...prev]);
      // bottomSheetRef.current?.snapToIndex(-1);
      bottomSheetRef.current?.close()
      setCompanyName(''); // Reset form
      showToast('error', t('salaryCertificate.generationFailed'));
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
            title={t('salaryCertificate.title')}
          />

          {/* Conditional Rendering: FileItems or Empty State */}
          {salaryCertificates.length > 0 ? (
            <ThemedView style={styles.filesSection} overrideTheme>
              {salaryCertificates.map((certificate) => (
                <FileItem
                  key={certificate.id}
                  fileName={certificate.fileName}
                  date={certificate.generatedDate}
                  icon={SalaryCertIcon}
                  onPress={() => handlePreviewCertificate(certificate.id)}
                  onDownloadPress={() => handleDownloadCertificate(certificate.id)}
                  isDownloading={false} // You can add loading state per certificate
                  disabled={false}
                  styles={{
                    fileItem: styles.fileItem,
                    fileInfo: styles.fileInfo,
                    fileIcon: styles.fileIcon,
                    textColumn: styles.textColumn,
                    fileName: styles.fileName,
                    fileDate: styles.fileDate,
                    fileDescription: styles.fileDescription,
                    downloadButton: styles.downloadButton,
                  }}
                />
              ))}
            </ThemedView>
          ) : (
            <ThemedView style={styles.emptyStateContainer}>
              <ThemedText variant="onSurfaceVariant" style={styles.emptyStateText}>
                {t('salaryCertificate.emptyState')}
              </ThemedText>
            </ThemedView>
          )}
        </ScrollView>
        {/* Generate Document Button - Fixed at Bottom */}
        <ThemedView style={styles.bottomButtonContainer}>
          <ThemedIconButton
            text={t('salaryCertificate.generateNewCertificate')}
            onPress={handleButtonPress}
            // isLoading={isGenerating}
            // loadingText={t('salaryCertificate.generating')}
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
        isGenerating={isGenerating}
        loadingText={t('salaryCertificate.generating')}
      />
        
    </WrapperScreen>
  );
};
