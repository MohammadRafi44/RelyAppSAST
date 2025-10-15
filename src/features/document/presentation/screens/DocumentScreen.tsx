import { useAppLocalization, useAppTheme } from '@core/hooks';
import React from 'react';

import {
  ThemedText,
  ThemedView,
  ScreenHeader,
  BottomSheetModal,
  WrapperScreen,
  FileItem,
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
import { getSections } from '../components/StaticData';
import { createDocumentStyles } from '../styles/DocumentScreenStyles';
import { TFunction } from 'i18next';
import { DocumentViewer } from '@component/DocumentViewer';
import AntDesign from 'react-native-vector-icons/AntDesign';

const ItemSeparator = ({ styles }: { styles: any }) => (
  <ThemedView style={styles.separator} overrideTheme />
);

const createItemSeparator = (styles: any) => () =>
  <ItemSeparator styles={styles} />;

export const DocumentScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { t } = useAppLocalization();
  const styles = createDocumentStyles(colors);
  const sections = getSections(t as TFunction<'translation'>);
  const {
    warningSheetRef,
    handleBackPress,
    handleDocumentPress,
    handleCloseWarningSheet,
    warningRecords,
    selectedDocument,
    isLoadingWarnings,
    isLoadingDocument,
    handleWarningFilePress,
    // handleTestPDF,
    handleDownloadCurrentDocument,
    isDownloadingDocument,
  } = useDocumentScreenLogic();

  return (
    <WrapperScreen>
      <ThemedView style={styles.container} overrideTheme>
        <ScreenHeader
          title={t('myDocuments.title')}
          onBackPress={handleBackPress}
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
          ItemSeparatorComponent={createItemSeparator(styles)}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <TouchableOpacity
              onPress={() => {}}
              style={[styles.warningBox2, styles.warningBox3]}
            >
              <ThemedView style={styles.iconConatiner} overrideTheme>
                <Ionicons
                  name="warning-outline"
                  size={24}
                  style={styles.iconStyle}
                />
                <ThemedView overrideTheme>
                  <ThemedText size={ETextVariant.Size_04_Weight_500}>
                    {t('myDocuments.warnings.passport.title')}
                  </ThemedText>
                  <ThemedText
                    style={styles.description}
                    size={ETextVariant.Size_02_Weight_400}
                  >
                    {t('myDocuments.warnings.passport.subtitle')}
                  </ThemedText>
                </ThemedView>
              </ThemedView>
              <Ionicons name="chevron-forward" size={24} />
            </TouchableOpacity>
          }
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

                  {/* <TouchableOpacity
                    onPress={handleTestPDF}
                    style={{
                      position: 'absolute',
                      bottom: 20,
                      right: 20,
                      backgroundColor: colors.PRIMARY,
                      width: 60,
                      height: 60,
                      borderRadius: 30,
                      justifyContent: 'center',
                      alignItems: 'center',
                      elevation: 5,
                      shadowColor: '#000',
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.25,
                      shadowRadius: 3.84,
                    }}
                  >
                    <Ionicons name="document-text" size={24} color="#fff" />
                  </TouchableOpacity> */}
                </ThemedView>
              ) : (
                // No warnings found
                <View style={styles.warningBox}>
                  <ThemedText style={styles.warningText}>
                    {t('myDocuments.warnings.noWarning')}
                  </ThemedText>
                </View>
              )}
              <View style={{ height: 24 }} />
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
              <ThemedText style={{ marginTop: 10 }}>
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

{/*  sample test comment*/}
        </ThemedView>
      </BottomSheetModal>
    </WrapperScreen>
  );
};
