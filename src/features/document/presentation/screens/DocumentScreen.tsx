import { useAppLocalization, useAppTheme } from '@core/hooks';
import React from 'react';

import {
  ThemedText,
  ThemedView,
  ScreenHeader,
  BottomSheetModal,
  WrapperScreen,
} from '@component';
import { ETextVariant } from '@visuals/app_fonts';
import {
  FlatList,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import Pdf from 'react-native-pdf';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { WarningIcon } from '@assets/svgs';
import { useDocumentScreenLogic } from '../../hooks/useDocumentScreenLogic';
import { SectionListBlock } from '../components';
import { getSections } from '../components/StaticData';
import { createDocumentStyles } from '../styles/DocumentScreenStyles';
import { TFunction } from 'i18next';

// Custom FileItem component with simple right arrow
const WarningFileItem: React.FC<{
  fileName: string;
  date: string;
  onPress: () => void;
  styles: any;
}> = ({ fileName, date, onPress, styles }) => {
  const { colors } = useAppTheme();

  return (
    <TouchableOpacity
      style={[styles.warningFileItem, { backgroundColor: colors.WHITE }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.warningFileInfo}>
        <View style={styles.warningFileIcon}>
          <WarningIcon color={colors.ON_SURFACE_VARIANT} />
        </View>
        <View style={styles.warningTextColumn}>
          <ThemedText variant="onSurfaceVariant" style={styles.warningFileDate}>
            {date}
          </ThemedText>
          <ThemedText variant="onSurface" style={styles.warningFileName}>
            {fileName}
          </ThemedText>
        </View>
      </View>
      <View style={styles.warningDownloadButton}>
        <Ionicons
          name="chevron-forward"
          size={20}
          color={colors.ON_SURFACE_VARIANT}
        />
      </View>
    </TouchableOpacity>
  );
};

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
    handleDownload,
    handleBackPress,
    handleDocumentPress,
    handleCloseWarningSheet,
    warningRecords,
    selectedWarningPdf,
    isLoadingWarnings,
    handleWarningFilePress,
  } = useDocumentScreenLogic();

  const pdfUrl = 'http://www.orimi.com/pdf-test.pdf';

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
          // ListHeaderComponent={
          //   <TouchableOpacity
          //     onPress={()=>{}}
          //     style={[styles.warningBox2, styles.warningBox3]}
          //   >
          //     <ThemedView style={styles.iconConatiner} overrideTheme>
          //       <Ionicons
          //         name="warning-outline"
          //         size={24}
          //         style={styles.iconStyle}
          //       />
          //       <ThemedView overrideTheme>
          //         <ThemedText size={ETextVariant.Size_04_Weight_500}>
          //           {t('myDocuments.warnings.passport.title')}
          //         </ThemedText>
          //         <ThemedText
          //           style={styles.description}
          //           size={ETextVariant.Size_02_Weight_400}
          //         >
          //           {t('myDocuments.warnings.passport.subtitle')}
          //         </ThemedText>
          //       </ThemedView>
          //     </ThemedView>
          //     <Ionicons name="chevron-forward" size={24} />
          //   </TouchableOpacity>
          // }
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
                // Show warning files using custom WarningFileItem components
                <ThemedView style={styles.warningsSection} overrideTheme>
                  {warningRecords.map((warning: any) => (
                    <WarningFileItem
                      key={warning.id}
                      fileName={warning.fileName}
                      date={warning.generatedDate}
                      onPress={() =>
                        handleWarningFilePress(
                          warning.recordId,
                          warning.attachments?.[0]?.UniqueAttchmentId,
                        )
                      }
                      styles={styles}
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
            </View>
          }
        />
        <BottomSheetModal bottomSheetRef={warningSheetRef as any}>
          <ThemedView style={styles.warningHeader} overrideTheme>
            <TouchableOpacity onPress={handleCloseWarningSheet}>
              <Fontisto name={'close'} size={24} color={colors.ON_SURFACE} />
            </TouchableOpacity>
            <ThemedText size={ETextVariant.Size_04_Weight_400}>
              {selectedWarningPdf ? 'Warning Document' : 'Warning.pdf'}
            </ThemedText>
            <TouchableOpacity
              onPress={() => handleDownload(selectedWarningPdf || pdfUrl)}
            >
              <AntDesign
                name={'download'}
                size={24}
                color={colors.ON_SURFACE}
              />
            </TouchableOpacity>
          </ThemedView>
          <ThemedView style={styles.pdfStyle} overrideTheme>
            {selectedWarningPdf ? (
              <>
                <ThemedText
                  style={{ padding: 10, backgroundColor: colors.SURFACE }}
                >
                  PDF Data Type: {typeof selectedWarningPdf}
                </ThemedText>
                <Pdf
                  trustAllCerts={false}
                  source={
                    typeof selectedWarningPdf === 'string'
                      ? { uri: selectedWarningPdf, cache: true }
                      : selectedWarningPdf
                  }
                  style={styles.pdf}
                  onError={err => {
                    console.log('❌ PDF error:', err);
                  }}
                  onLoadComplete={(numberOfPages, filePath) => {
                    console.log(
                      '✅ PDF loaded successfully:',
                      numberOfPages,
                      filePath,
                    );
                  }}
                  onPageChanged={(page, numberOfPages) => {
                    console.log('📄 PDF page changed:', page, numberOfPages);
                  }}
                  onLoadProgress={percent => {
                    console.log('📊 PDF load progress:', percent);
                  }}
                />
              </>
            ) : (
              <ThemedView style={styles.pdfPlaceholder} overrideTheme>
                <ThemedText>No document selected</ThemedText>
              </ThemedView>
            )}
          </ThemedView>
        </BottomSheetModal>
      </ThemedView>
    </WrapperScreen>
  );
};
