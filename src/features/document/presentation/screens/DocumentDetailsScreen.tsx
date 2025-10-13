import React from 'react';
import { ScrollView, ActivityIndicator } from 'react-native';
import { ScreenHeader } from '@core/components/ScreenHeader';
import {
  ThemedText,
  ThemedView,
  ThemedButton,
  PictureBottomSheet,
  FileItem,
} from '@core/components';
import WrapperScreen from '@core/components/WrapperScreen';
import { showToast } from '@utils/toastService';
import {
  DownloadIcon,
  DocPassportIcon,
  DocIdIcons,
  DocVisaIcon,
  DocLicenseIcon,
  DocWorkPermitIcon,
  HealthIcon,
} from '@assets/svgs';
import { useDocumentDetailsScreenLogic } from '../../hooks';
import { t } from 'i18next';
import { handleFileDownload } from '../../utils/fileDownloadUtils';

interface DocumentDetailsScreenProps {
  route?: {
    params?: {
      documentType?: string;
      icon?: React.ComponentType<any>;
    };
  };
}

// Helper function to get the appropriate icon
const getDocumentIcon = (
  documentType: string,
  icon?: React.ComponentType<any>,
): React.ComponentType<any> => {
  // If icon is passed as parameter, use it
  if (icon) {
    return icon;
  }

  // Otherwise, map document type to icon
  const iconMap: Record<string, React.ComponentType<any>> = {
    Passport: DocPassportIcon,
    'Emirates ID': DocIdIcons,
    Visa: DocVisaIcon,
    'Drivers License': DocLicenseIcon,
    'Work Permit': DocWorkPermitIcon,
    'Health Insurance': HealthIcon,
  };

  return iconMap[documentType] || DownloadIcon;
};
async function handleDownloadDocument(
  downloadDocument: (
    recordId: string,
    attachmentId: string,
    isForPreview: boolean,
  ) => Promise<any>,
  record: any,
  attachment: any,
) {
  try {
    const result = await downloadDocument(
      record.RecordId,
      attachment.UniqueAttchmentId,
      true,
    );

    console.log('📥 Download result:', result);

    if (result?.success && result?.data) {
      // For preview, we'll just download the file and show success message
      // The file will be saved and can be opened from the device's file manager
      // Determine file extension based on content type
      const fileExtension = result.contentType?.includes('image/')
        ? 'jpg'
        : 'pdf';
      const downloadSuccess = await handleFileDownload(
        result,
        `preview_${attachment.Name || 'document'}.${fileExtension}`,
      );
      if (downloadSuccess) {
        showToast(
          'success',
          t('myDocuments.documents.documentDownloadedSuccessfully'),
        );
      }
    } else {
      showToast('error', t('myDocuments.documents.failedToDownloadDocument'));
    }
  } catch (error) {
    console.error('Download error:', error);
    showToast('error', t('myDocuments.documents.failedToDownloadDocument'));
  }
}
export const DocumentDetailsScreen: React.FC<DocumentDetailsScreenProps> = ({
  route,
}) => {
  const {
    documentData,
    styles,
    colors,
    handleBackPress,
    isDocumentNotFound,
    employeeRecord,
    downloadDocument,
    isDownloading,
    isApiLoading,
    apiError,
    isSelecting,
    documentUpdateBottomSheetRef,
    handleUpdateDocumentPress,
    handleCameraPress,
    handleGalleryPress,
    handleFilesPress,
  } = useDocumentDetailsScreenLogic({ route });

  // Get the appropriate icon for this document type
  const DocumentIcon = getDocumentIcon(
    documentData?.title || 'Work Permit',
    route?.params?.icon,
  );

  // Handle loading state with activity loader
  if (isApiLoading) {
    return (
      <WrapperScreen style={styles.skeletonContainer}>
        <ScreenHeader
          onBackPress={handleBackPress}
          title={route?.params?.documentType}
        />
        <ThemedView style={styles.loadingContainer} overrideTheme>
          <ActivityIndicator
            size="large"
            color={colors.PRIMARY}
            style={styles.loadingIndicator}
          />
          <ThemedText variant="onSurface" style={styles.loadingTitle}>
            {t('myDocuments.documents.loadingDocumentDetails')}
          </ThemedText>
          <ThemedText variant="onSurfaceVariant" style={styles.loadingSubtitle}>
            {t('myDocuments.documents.pleaseWait')}
          </ThemedText>
        </ThemedView>
      </WrapperScreen>
    );
  }

  // Handle API error state
  if (apiError) {
    return (
      <WrapperScreen style={styles.skeletonContainer}>
        <ScreenHeader
          onBackPress={handleBackPress}
          title={route?.params?.documentType}
        />
        <ThemedView style={styles.loadingContainer} overrideTheme>
          <ThemedText variant="onSurface" style={styles.loadingTitle}>
            Failed to load document details
          </ThemedText>
          <ThemedText variant="onSurfaceVariant" style={styles.errorText}>
            Please try again later
          </ThemedText>
        </ThemedView>
      </WrapperScreen>
    );
  }

  // Handle document not found case
  if (isDocumentNotFound) {
    return (
      <WrapperScreen style={styles.skeletonContainer}>
        <ScreenHeader
          onBackPress={handleBackPress}
          title={route?.params?.documentType}
        />
        <ThemedView style={styles.loadingContainer} overrideTheme>
          <ThemedText variant="onSurface" style={styles.loadingTitle}>
            Document data not available
          </ThemedText>
        </ThemedView>
      </WrapperScreen>
    );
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
          title={route?.params?.documentType}
        />
        <ThemedView style={styles.loadingContainer} overrideTheme>
          <ThemedText variant="onSurface" style={styles.loadingTitle}>
            No documents found
          </ThemedText>
          <ThemedText variant="onSurfaceVariant" style={styles.emptyText}>
            No documents are available for this record type
          </ThemedText>
        </ThemedView>
      </WrapperScreen>
    );
  }

  return (
    <WrapperScreen>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ScreenHeader
          onBackPress={handleBackPress}
          title={documentData!.title}
        />

        {/* Document Files Section - Render real API data */}
        <ThemedView style={styles.filesSection} overrideTheme>
          {employeeRecord?.Data?.Records?.map(
            (record: any, recordIndex: number) => (
              <ThemedView
                key={recordIndex}
                style={styles.recordSection}
                overrideTheme
              >
                {record.Attachments?.map(
                  (attachment: any, attachmentIndex: number) => (
                    <FileItem
                      key={`${recordIndex}-${attachmentIndex}`}
                      fileName={
                        attachment.Name || `Document ${attachmentIndex + 1}`
                      }
                      icon={DocumentIcon}
                      onPress={async () => {
                        await handleDownloadDocument(
                          downloadDocument,
                          record,
                          attachment,
                        );
                      }}
                      onDownloadPress={async () => {
                        await handleDownloadDocument(
                          downloadDocument,
                          record,
                          attachment,
                        );
                      }}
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
                  ),
                )}
              </ThemedView>
            ),
          )}
        </ThemedView>

        {/* Collect Button Section - Only show if collectButton exists and is visible */}
        {/* {collectButton && collectButton.isVisible && (
          <ThemedView style={styles.collectButtonSection} overrideTheme>
            <ThemedOutlineButton
              text={collectButton.text}
              variant="primary"
              size="small"
              onPress={handleCollectButton}
            />
          </ThemedView>
        )} */}

        {/* Document Details Section - Render real API data */}
        <ThemedView style={styles.detailsSection} overrideTheme>
          <ThemedText variant="onSurface" style={styles.sectionTitle}>
            {documentData!.title} details
          </ThemedText>

          {employeeRecord?.Data?.Records?.map(
            (record: any, recordIndex: number) => (
              <ThemedView
                key={recordIndex}
                style={styles.detailsCard}
                overrideTheme
              >
                <ThemedView
                  style={[styles.detailRow, styles.lastDetailRow]}
                  overrideTheme
                >
                  <ThemedText
                    variant="onSurfaceVariant"
                    style={styles.detailLabel}
                  >
                    Full Name
                  </ThemedText>
                  <ThemedText variant="onSurface" style={styles.detailValue}>
                    {record.FullName}
                  </ThemedText>
                </ThemedView>

                <ThemedView
                  style={[styles.detailRow, styles.lastDetailRow]}
                  overrideTheme
                >
                  <ThemedText
                    variant="onSurfaceVariant"
                    style={styles.detailLabel}
                  >
                    Valid From
                  </ThemedText>
                  <ThemedText variant="onSurface" style={styles.detailValue}>
                    {record.ValidFrom}
                  </ThemedText>
                </ThemedView>

                <ThemedView
                  style={[styles.detailRow, styles.lastDetailRow]}
                  overrideTheme
                >
                  <ThemedText
                    variant="onSurfaceVariant"
                    style={styles.detailLabel}
                  >
                    Valid To
                  </ThemedText>
                  <ThemedText variant="onSurface" style={styles.detailValue}>
                    {record.ValidTo}
                  </ThemedText>
                </ThemedView>

                <ThemedView
                  style={[styles.detailRow, styles.lastDetailRow]}
                  overrideTheme
                >
                  <ThemedText
                    variant="onSurfaceVariant"
                    style={styles.detailLabel}
                  >
                    Issuing Country
                  </ThemedText>
                  <ThemedText variant="onSurface" style={styles.detailValue}>
                    {record.IssuingCountryName}
                  </ThemedText>
                </ThemedView>

                {record.PlaceOfBirth && (
                  <ThemedView
                    style={[styles.detailRow, styles.lastDetailRow]}
                    overrideTheme
                  >
                    <ThemedText
                      variant="onSurfaceVariant"
                      style={styles.detailLabel}
                    >
                      Place of Birth
                    </ThemedText>
                    <ThemedText variant="onSurface" style={styles.detailValue}>
                      {record.PlaceOfBirth}
                    </ThemedText>
                  </ThemedView>
                )}

                <ThemedView
                  style={[styles.detailRow, styles.lastDetailRow]}
                  overrideTheme
                >
                  <ThemedText
                    variant="onSurfaceVariant"
                    style={styles.detailLabel}
                  >
                    Updated Date
                  </ThemedText>
                  <ThemedText variant="onSurface" style={styles.detailValue}>
                    {new Date(record.UpdatedDate).toLocaleDateString()}
                  </ThemedText>
                </ThemedView>
              </ThemedView>
            ),
          )}
        </ThemedView>
        {/* Document Update Selection Bottom Sheet - Outside ScrollView */}
        <PictureBottomSheet
          bottomSheetRef={documentUpdateBottomSheetRef}
          onCameraPress={handleCameraPress}
          onGalleryPress={handleGalleryPress}
          onFilesPress={handleFilesPress}
          onDrivePress={() => null}
          isSelecting={isSelecting}
        />
        {/* Update Document Button - Fixed at Bottom */}
        <ThemedView style={styles.updateButtonContainer} overrideTheme>
          <ThemedButton
            text="Update Document"
            onPress={handleUpdateDocumentPress}
            style={styles.updateButton}
          />
        </ThemedView>
      </ScrollView>
    </WrapperScreen>
  );
};
