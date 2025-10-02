import React from 'react';
import { ScrollView, View, TouchableOpacity } from 'react-native';
import { ScreenHeader } from '@core/components/ScreenHeader';
import { ThemedText, ThemedOutlineButton, ThemedView } from '@core/components';
import WrapperScreen from '@core/components/WrapperScreen';
import { DownloadIcon, VisaIconDocument } from '@assets/svgs';
import { useDocumentDetailsScreenLogic } from '../../hooks';
import { DocumentFile, DocumentDetail } from '../../data/documentData';

interface DocumentDetailsScreenProps {
  route?: {
    params?: {
      documentType?: string;
    };
  };
}

export const DocumentDetailsScreen: React.FC<DocumentDetailsScreenProps> = ({
  route,
}) => {
  const {
    documentData,
    styles,
    colors,
    handleBackPress,
    handleHelpPress,
    handleDownload,
    handleCollectButton,
    isDocumentNotFound,
    collectButton,
  } = useDocumentDetailsScreenLogic({ route });

  // Handle document not found case
  if (isDocumentNotFound) {
    return (
      <WrapperScreen>
        <ScreenHeader
          onBackPress={handleBackPress}
          onHelpPress={handleHelpPress}
          title="Document not found"
        />
        <View style={styles.container}>
          <ThemedText variant="onSurface" style={styles.sectionTitle}>
            Document data not available
          </ThemedText>
        </View>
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
          onHelpPress={handleHelpPress}
          title={documentData!.title}
        />

        {/* Document Files Section */}
        <View style={styles.filesSection}>
          {documentData!.files.map((file: DocumentFile, index: number) => (
            <TouchableOpacity
              key={index}
              style={styles.fileItem}
              onPress={() => handleDownload(file.name)}
              activeOpacity={0.7}
            >
              <ThemedView style={styles.fileInfo}>
                <ThemedView style={styles.fileIcon}>
                  <VisaIconDocument color={colors.ON_SURFACE_VARIANT} />
                </ThemedView>
                <ThemedText variant="onSurface" style={styles.fileName}>
                  {file.name}
                </ThemedText>
              </ThemedView>
              <TouchableOpacity
                style={styles.downloadButton}
                onPress={() => handleDownload(file.name)}
                activeOpacity={0.7}
              >
                <DownloadIcon color={colors.PRIMARY} />
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>

        {/* Collect Button Section - Only show if collectButton exists and is visible */}
        {collectButton && collectButton.isVisible && (
          <View style={styles.collectButtonSection}>
            <ThemedOutlineButton
              text={collectButton.text}
              variant="primary"
              size="small"
              onPress={handleCollectButton}
            />
          </View>
        )}

        {/* Document Details Section */}
        <View style={styles.detailsSection}>
          <ThemedText variant="onSurface" style={styles.sectionTitle}>
            {documentData!.title} details
          </ThemedText>

          <View style={styles.detailsCard}>
            {documentData!.details.map(
              (detail: DocumentDetail, index: number) => (
                <View
                  key={index}
                  style={[
                    styles.detailRow,
                    index === documentData!.details.length - 1 &&
                      styles.lastDetailRow,
                  ]}
                >
                  <ThemedText
                    variant="onSurfaceVariant"
                    style={styles.detailLabel}
                  >
                    {detail.label}
                  </ThemedText>
                  <ThemedText variant="onSurface" style={styles.detailValue}>
                    {detail.value}
                  </ThemedText>
                </View>
              ),
            )}
          </View>
        </View>
      </ScrollView>
    </WrapperScreen>
  );
};
