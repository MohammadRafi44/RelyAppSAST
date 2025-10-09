import React, { useRef, useState, useEffect } from 'react';
import { ScrollView, View, Text, ActivityIndicator } from 'react-native';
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
  const { 
    styles, 
    handleBackPress, 
    handleGenerateDocument, 
    isGenerating, 
    t,
    employeeRecord,
    isApiLoading,
    apiError
  } = useSalaryCertificateScreenLogic({ route });

  // Bottom sheet ref
  const bottomSheetRef = useRef<BottomSheetModal>(null!);

  // State for company name
  const [companyName, setCompanyName] = useState('');

  // Get salary certificates from API data
  const salaryCertificates = employeeRecord?.Data?.Records?.map((record: any, recordIndex: number) => ({
    id: record.RecordId || recordIndex.toString(),
    fileName: record.Attachments?.[0]?.Name || `Salary Certificate ${recordIndex + 1}`,
    companyName: record.CompanyName || 'Company',
    generatedDate: record.UpdatedDate ? new Date(record.UpdatedDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
    recordId: record.RecordId,
    attachments: record.Attachments || [],
  })) || [];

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
      
      // TODO: Implement actual certificate generation API call
      // After successful generation, the data will be automatically fetched
      // from the API and displayed in the list
      
      bottomSheetRef.current?.close();
      setCompanyName(''); // Reset form
      showToast('success',  t('salaryCertificate.generatedSuccessfully'));
    }
  };

  // Handle close bottom sheet
  const handleCloseSheet = () => {
    bottomSheetRef.current?.snapToIndex(-1);
    setCompanyName(''); // Reset form
  };

  // Show success toast when data is loaded successfully
  // useEffect(() => {
  //   if (!isApiLoading && !apiError && employeeRecord?.Data?.Records && employeeRecord.Data.Records.length > 0) {
  //     showToast('success', t('salaryCertificate.generatedSuccessfully'));
  //   }
  // }, [isApiLoading, apiError, employeeRecord]);


  // Handle loading state with activity loader
  if (isApiLoading) {
    return (
      <WrapperScreen style={styles.skeletonContainer}>
        <ScreenHeader
          onBackPress={handleBackPress}
          title={t('salaryCertificate.title')}
        />
        <ThemedView style={styles.loadingContainer} overrideTheme>
          <ActivityIndicator
            size="large"
            color={colors.PRIMARY}
            style={styles.loadingIndicator}
          />
          <ThemedText variant="onSurface" style={styles.loadingTitle}>
            Loading salary certificates...
          </ThemedText>
          <ThemedText variant="onSurfaceVariant" style={styles.loadingSubtitle}>
            Please wait while we fetch your documents
          </ThemedText>
        </ThemedView>
      </WrapperScreen>
    );
  }

  // Handle API error state - show toast instead of UI
  if (apiError) {
    showToast('error', t('salaryCertificate.generationFailed'));
  }

  // Handle no records case
  if (
    !employeeRecord?.Data?.Records ||
    employeeRecord.Data.Records.length === 0
  ) {
    return (
      <WrapperScreen style={styles.skeletonContainer}>
        <ScreenHeader
          onBackPress={handleBackPress}
          title={t('salaryCertificate.title')}
        />
        <ThemedView style={styles.emptyStateContainer} overrideTheme>
          <ThemedText variant="onSurfaceVariant" style={styles.emptyStateText}>
          {t('salaryCertificate.emptyState')}
          </ThemedText>
        </ThemedView>
      </WrapperScreen>
    );
  }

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

          {/* Document Files Section - Render real API data */}
          <ThemedView style={styles.filesSection} overrideTheme>
            {salaryCertificates.map((certificate: any) => (
              <FileItem
                key={certificate.id}
                fileName={certificate.fileName}
                date={certificate.generatedDate}
                description={certificate.companyName}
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
