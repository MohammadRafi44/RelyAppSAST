import React from 'react';
import { ScrollView, ActivityIndicator } from 'react-native';
import {
  ScreenHeader,
  ThemedText,
  ThemedView,
  ThemedButton,
  FileItem,
  PictureBottomSheet,
} from '@core/components';
import WrapperScreen from '@core/components/WrapperScreen';
import { useDocumentDetailsScreenLogic } from '../../hooks/useDocumentDetailsScreenLogic';
import { t } from 'i18next';
import { DocumentType } from '@core/types/DocumentType';

interface DocumentDetailsScreenProps {
  route?: {
    params?: {
      documentType?: string;
      icon?: React.ComponentType<any>;
    };
  };
}

export const DocumentDetailsScreen: React.FC<DocumentDetailsScreenProps> = ({
  route,
}) => {
  const {
    documentData,
    styles,
    documentType,
    colors,
    DocumentIcon,
    isApiLoading,
    isSelecting,
    handleBackPress,
    handleDocumentPress,
    handleCameraPress,
    handleGalleryPress,
    handleFilesPress,
    handleDownloadDocument,
    renderDocumentFields,
    documentUpdateBottomSheetRef,
    hasNoRecords,
    employeeRecord,
    hasAttachments,
    downloadingAttachmentId,
  } = useDocumentDetailsScreenLogic({ route: route as any });

  const empRecord = employeeRecord?.Data?.Records?.[0];

  if (isApiLoading) {
    return (
      <WrapperScreen style={styles.skeletonContainer}>
        <ScreenHeader
          onBackPress={handleBackPress}
          title={route?.params?.documentType}
        />
        <ThemedView style={styles.loadingContainer} overrideTheme>
          <ActivityIndicator size="large" color={colors.PRIMARY} />
          <ThemedText variant="onSurface" style={styles.loadingTitle}>
            {t('myDocuments.documents.loadingDocumentDetails')}
          </ThemedText>
        </ThemedView>
      </WrapperScreen>
    );
  }

  if (hasNoRecords) {
    return (
      <WrapperScreen style={styles.skeletonContainer}>
        <ScreenHeader
          onBackPress={handleBackPress}
          title={route?.params?.documentType || 'Document'}
        />
        <ThemedView style={styles.errorContainer} overrideTheme>
          <ThemedText variant="onSurface">
            {t('myDocuments.documents.recordDetailsNotAvailable')}
          </ThemedText>
        </ThemedView>
        <ThemedView style={styles.updateButtonContainer} overrideTheme>
          <ThemedButton
            text="Upload Document"
            onPress={() => handleDocumentPress({ docAction: 'uploadDocument' })}
          />
        </ThemedView>
        <PictureBottomSheet
          bottomSheetRef={documentUpdateBottomSheetRef}
          onCameraPress={handleCameraPress}
          onGalleryPress={handleGalleryPress}
          onFilesPress={handleFilesPress}
          onDrivePress={() => null}
          isSelecting={isSelecting}
        />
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
          title={documentData?.title}
        />

        {/* Attachments */}
        <ThemedView style={styles.filesSection} overrideTheme>
          {empRecord?.Attachments?.map((attachment: any, index: number) => {
            const isThisDownloading =
              downloadingAttachmentId === attachment.UniqueAttchmentId;

            return (
              <FileItem
                key={index}
                fileName={attachment.Name || `Document ${index + 1}`}
                icon={DocumentIcon}
                onPress={() => handleDownloadDocument(empRecord, attachment)}
                onDownloadPress={() =>
                  handleDownloadDocument(empRecord, attachment)
                }
                isDownloading={isThisDownloading}
                disabled={!!downloadingAttachmentId} // disable all while one downloads
              />
            );
          })}
        </ThemedView>

        {/* Document Details */}
        <ThemedView style={styles.detailsSection} overrideTheme>
          <ThemedText variant="onSurface" style={styles.sectionTitle}>
            {documentData?.title} details
          </ThemedText>
          <ThemedView style={styles.detailsCard} overrideTheme>
            {renderDocumentFields(documentType as DocumentType, empRecord).map(
              (field: { label: string; value: string }, index: number) => (
                <ThemedView key={index} style={styles.detailRow} overrideTheme>
                  <ThemedText
                    variant="onSurfaceVariant"
                    style={styles.detailLabel}
                  >
                    {field.label}
                  </ThemedText>
                  <ThemedText variant="onSurface" style={styles.detailValue}>
                    {field.value}
                  </ThemedText>
                </ThemedView>
              ),
            )}
          </ThemedView>
        </ThemedView>
        {/* Upload / Update Button */}
        {documentType !== DocumentType.WORK_PERMIT && (
          <ThemedView style={styles.updateButtonContainer} overrideTheme>
            <ThemedButton
              text={hasAttachments ? 'Update Document' : 'Upload Document'}
              onPress={() =>
                handleDocumentPress({
                  docAction: hasAttachments
                    ? 'updateDocument'
                    : 'uploadDocument',
                })
              }
              style={styles.updateButton}
            />
          </ThemedView>
        )}
      </ScrollView>

      <PictureBottomSheet
        bottomSheetRef={documentUpdateBottomSheetRef}
        onCameraPress={handleCameraPress}
        onGalleryPress={handleGalleryPress}
        onFilesPress={handleFilesPress}
        onDrivePress={() => null}
        isSelecting={isSelecting}
      />
    </WrapperScreen>
  );
};
