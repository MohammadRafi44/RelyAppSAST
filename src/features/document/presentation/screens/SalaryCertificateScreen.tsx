import React, { useRef, useState } from 'react';
import { ScrollView, View, ActivityIndicator } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ScreenHeader } from '@core/components/ScreenHeader';
import {
  ThemedText,
  ThemedView,
  ThemedIconButton,
  FileItem,
} from '@core/components';
import WrapperScreen from '@core/components/WrapperScreen';
import { AddIconCircle, SalaryCertIcon } from '@assets/svgs';
import { useSalaryCertificateScreenLogic } from '../../hooks';
import CommonBottomSheet from '@component/CommonBottomSheet';
import { useAppTheme } from '@core/hooks';
import { _scaleWidth } from '@core/config/ui_config';
import { showToast } from '@utils/toastService';
import { handleFileDownload } from '../../utils/fileDownloadUtils';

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
    apiError,
    downloadDocument,
    isDownloading,
  } = useSalaryCertificateScreenLogic({ route });

  // Bottom sheet ref
  const bottomSheetRef = useRef<BottomSheetModal>(null!);

  // State for company name
  const [companyName, setCompanyName] = useState('');

  // Get salary certificates from API data
  const salaryCertificates =
    employeeRecord?.Data?.Records?.map((record: any, recordIndex: number) => ({
      id: record.RecordId || recordIndex.toString(),
      fileName:
        record.Attachments?.[0]?.Name ||
        `Salary Certificate ${recordIndex + 1}`,
      companyName: record.CompanyName || 'Company',
      generatedDate: record.UpdatedDate
        ? new Date(record.UpdatedDate).toISOString().split('T')[0]
        : new Date().toISOString().split('T')[0],
      recordId: record.RecordId,
      attachments: record.Attachments || [],
    })) || [];

  // Download function using real API
  const handleDownloadCertificate = async (
    recordId: string,
    attachmentId: string,
  ) => {
    console.log('Downloading certificate:', recordId, attachmentId);
    try {
      const result = await downloadDocument(recordId, attachmentId, false); // isForPreview = false for actual download

      if (result?.success && result?.data) {
        const downloadSuccess = await handleFileDownload(
          result,
          `salary_certificate_${recordId}.pdf`,
        );
        if (downloadSuccess) {
          showToast(
            'success',
            t('salaryCertificate.certificateDownloadedSuccessfully'),
          );
        }
      } else {
        showToast('error', t('salaryCertificate.generationFailed'));
      }
    } catch (error) {
      console.error('Download error:', error);
      showToast('error', t('salaryCertificate.generationFailed'));
    }
  };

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
      showToast('success', t('salaryCertificate.generatedSuccessfully'));
    }
  };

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
            {t('salaryCertificate.loading')}
          </ThemedText>
          <ThemedText variant="onSurfaceVariant" style={styles.loadingSubtitle}>
            {t('salaryCertificate.pleaseWait')}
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
        <View style={styles.container}>
          <ScrollView
            // style={styles.scrollView}
            contentContainerStyle={styles.content}
            showsVerticalScrollIndicator={false}
          >
            <ThemedView style={styles.emptyStateContainer} overrideTheme>
              <ThemedText
                variant="onSurfaceVariant"
                style={styles.emptyStateText}
              >
                {t('salaryCertificate.emptyState')}
              </ThemedText>
            </ThemedView>
          </ScrollView>
          {/* Generate Document Button - Fixed at Bottom */}
          <ThemedView style={styles.bottomButtonContainer}>
            <ThemedIconButton
              text={t('salaryCertificate.generateNewCertificate')}
              onPress={handleButtonPress}
              icon={
                <AddIconCircle
                  width={_scaleWidth(5)}
                  height={_scaleWidth(5)}
                  color={colors.ON_PRIMARY}
                />
              }
              style={styles.generateButton}
            />

            {/* Debug Button - Only for development */}
            {/* {__DEV__ && (
              <ThemedButton
                text="Show Downloaded Files"
                onPress={handleShowDownloadedFiles}
                style={[styles.generateButton, { marginTop: 10, backgroundColor: colors.ERROR }]}
              />
            )} */}
          </ThemedView>
        </View>
      </WrapperScreen>
    );
  }

  return (
    <WrapperScreen style={styles.skeletonContainer}>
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
                onPress={() =>
                  handleDownloadCertificate(
                    certificate.recordId,
                    certificate.attachments?.[0]?.UniqueAttchmentId,
                  )
                }
                onDownloadPress={() =>
                  handleDownloadCertificate(
                    certificate.recordId,
                    certificate.attachments?.[0]?.UniqueAttchmentId,
                  )
                }
                isDownloading={isDownloading}
                disabled={isDownloading}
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
            icon={
              <AddIconCircle
                width={_scaleWidth(5)}
                height={_scaleWidth(5)}
                color={colors.ON_PRIMARY}
              />
            }
            style={styles.generateButton}
          />

          {/* Debug Button - Only for development */}
          {/* {__DEV__ && (
            <ThemedButton
              text="Show Downloaded Files"
              onPress={handleShowDownloadedFiles}
              style={[styles.generateButton, { marginTop: 10, backgroundColor: colors.SURFACE_VARIANT }]}
            />
          )} */}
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
          placeholder: t(
            'salaryCertificate.bottomSheet.companyNamePlaceholder',
          ),
        }}
        buttonLabel={t('salaryCertificate.bottomSheet.generateButton')}
        onButtonPress={handleGenerateFromSheet}
        isGenerating={isGenerating}
        loadingText={t('salaryCertificate.generating')}
      />
    </WrapperScreen>
  );
};
