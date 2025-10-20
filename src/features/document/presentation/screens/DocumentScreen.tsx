import React from 'react';
import { useAppLocalization } from '@core/hooks';
import {
  ThemedText,
  ThemedView,
  ScreenHeader,
  BottomSheetModal,
  WrapperScreen,
  FileItem,
  StatusBanner,
} from '@component';
import { ETextVariant } from '@visuals/app_fonts';
import {
  FlatList,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { WarningIcon } from '@assets/svgs';
import { useDocumentScreenLogic } from '../../hooks/useDocumentScreenLogic';
import { SectionListBlock } from '../components';
import { DocumentViewer } from '@component/DocumentViewer';
import AntDesign from 'react-native-vector-icons/AntDesign';
import routes from '@routes/routes';
import { navigate } from '@routes/navigation_handler';
import { DocumentType } from '@core/types/DocumentType';

export const DocumentScreen: React.FC = () => {
  const { t } = useAppLocalization();
  const {
    styles,
    colors,
    getSectionsData,
    createItemSeparator,
    warningSheetRef,
    handleBackPress,
    handleDocumentPress,
    handleCloseWarningSheet,
    warningRecords,
    selectedDocument,
    isLoadingWarnings,
    isLoadingDocument,
    handleWarningFilePress,
    handleDownloadCurrentDocument,
    isDownloadingDocument,
  } = useDocumentScreenLogic();

  const sections = getSectionsData(t as any);

  return (
    <WrapperScreen>
      <ThemedView style={styles.container} overrideTheme>
        <ThemedView style={styles.headerContainer} overrideTheme>
          <ScreenHeader
            title={t('myDocuments.title')}
            onBackPress={handleBackPress}
          />
        </ThemedView>

        <StatusBanner
          title={t('myDocuments.warnings.passport.title')}
          subtitle={t('myDocuments.warnings.passport.subtitle')}
          backgroundColor={colors.WARNING_BG}
          borderColor={colors.WARNING_BORDER}
          rightIcon={
            <Ionicons name="chevron-forward" size={24} color={colors.GRAY} />
          }
          icon={
            <Ionicons
              name="warning-outline"
              size={24}
              color={colors.GOLDEN_AMBER}
            />
          }
          onPress={() =>
            navigate(routes.UPLOAD_DOCUMENT, {
              documentType: DocumentType.PASSPORT, //hardcoded for now in future we will handle this with API
              documentAction: 'uploadDocument',
            })
          }
        />
        <FlatList
          data={sections}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <SectionListBlock
              title={item.title}
              data={item.data}
              handleDocumentPress={handleDocumentPress}
            />
          )}
          ItemSeparatorComponent={createItemSeparator()}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={
            <View>
              <ThemedText
                size={ETextVariant.Size_04_Weight_500}
                style={styles.sectionTitle}
              >
                {t('profile.sections.warnings', 'Warnings')}
              </ThemedText>

              {/* Loading state for warnings */}
              {isLoadingWarnings ? (
                <ThemedView style={styles.warningLoadingContainer}>
                  <ActivityIndicator size="small" color={colors.PRIMARY} />
                  <ThemedText style={styles.warningLoadingText}>
                    {t('myDocuments.warnings.loadingWarnings')}
                  </ThemedText>
                </ThemedView>
              ) : warningRecords.length > 0 ? (
                // Show warning files using FileItem components
                <ThemedView style={styles.warningsSection} overrideTheme>
                  {warningRecords.map((warning: any) => (
                    <FileItem
                      key={warning.id}
                      fileName={warning.fileName}
                      date={warning.generatedDate}
                      icon={WarningIcon}
                      onPress={() =>
                        handleWarningFilePress(
                          warning.recordId,
                          warning.attachments?.[0]?.UniqueAttchmentId,
                        )
                      }
                      onDownloadPress={() =>
                        handleWarningFilePress(
                          warning.recordId,
                          warning.attachments?.[0]?.UniqueAttchmentId,
                        )
                      }
                      isDownloading={false}
                      disabled={false}
                      styles={{
                        fileItem: styles.warningFileItem,
                        fileInfo: styles.warningFileInfo,
                        fileIcon: styles.warningFileIcon,
                        textColumn: styles.warningTextColumn,
                        fileName: styles.warningFileName,
                        fileDate: styles.warningFileDate,
                        downloadButton: styles.warningDownloadButton,
                      }}
                      downloadIcon={
                        <Ionicons
                          name="chevron-forward"
                          size={20}
                          color={colors.ON_SURFACE_VARIANT}
                        />
                      }
                    />
                  ))}
                </ThemedView>
              ) : (
                // No warnings found
                <View style={styles.warningBox}>
                  <ThemedText style={styles.warningText}>
                    {t('myDocuments.warnings.noWarning')}
                  </ThemedText>
                </View>
              )}
              <ThemedView style={styles.separator} overrideTheme />
            </View>
          }
        />
      </ThemedView>
      {/* Multi-format Document Viewer in BottomSheet */}
      <BottomSheetModal bottomSheetRef={warningSheetRef as any}>
        <ThemedView style={styles.warningHeader} overrideTheme>
          <TouchableOpacity onPress={handleCloseWarningSheet}>
            <Fontisto name={'close'} size={24} color={colors.ON_SURFACE} />
          </TouchableOpacity>
          <ThemedText size={ETextVariant.Size_04_Weight_400} numberOfLines={1}>
            {selectedDocument?.fileName || 'Document'}
          </ThemedText>
          {isDownloadingDocument ? (
            <ActivityIndicator size="small" color={colors.PRIMARY} />
          ) : (
            <TouchableOpacity
              onPress={() => handleDownloadCurrentDocument(selectedDocument)}
            >
              <AntDesign
                name={'download'}
                size={24}
                color={colors.ON_SURFACE}
              />
            </TouchableOpacity>
          )}
        </ThemedView>

        <ThemedView style={styles.pdfStyle} overrideTheme>
          {isLoadingDocument ? (
            <ThemedView style={styles.pdfPlaceholder} overrideTheme>
              <ActivityIndicator size="large" color={colors.PRIMARY} />
              <ThemedText style={styles.pdfLoadingText}>
                {t('myDocuments.warnings.loadingDocument')}
              </ThemedText>
            </ThemedView>
          ) : selectedDocument ? (
            <DocumentViewer
              filePath={selectedDocument.path}
              fileType={selectedDocument.type}
              fileName={selectedDocument.fileName}
              onError={() => {
                handleCloseWarningSheet();
              }}
              onLoadComplete={() => {
                console.log('✅ Document loaded in viewer');
              }}
            />
          ) : (
            <ThemedView style={styles.pdfPlaceholder} overrideTheme>
              <ThemedText>
                {t('myDocuments.warnings.noDocumentSelected')}
              </ThemedText>
            </ThemedView>
          )}
        </ThemedView>
      </BottomSheetModal>
    </WrapperScreen>
  );
};
