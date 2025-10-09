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
import { FlatList, TouchableOpacity } from 'react-native';
import Pdf from 'react-native-pdf';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useDocumentScreenLogic } from '../../hooks/useDocumentScreenLogic';
import { SectionListBlock } from '../components';
import { getSections } from '../components/StaticData';
import { createDocumentStyles } from '../styles/DocumentScreenStyles';
import { TFunction } from 'i18next';
import { navigate } from '@routes/navigation_handler';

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
    openWarningSheet,
    handleDownload,
    handleBackPress,
    handleDocumentPress,
    handleCloseWarningSheet,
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
          //     onPress={handleUploadDoc}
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
            <TouchableOpacity onPress={openWarningSheet}>
              <ThemedText
                size={ETextVariant.Size_04_Weight_500}
                style={styles.sectionTitle}
              >
                {t('profile.sections.warnings', 'Warnings')}
              </ThemedText>
              <ThemedView style={styles.warningBox2}>
                <ThemedView style={styles.iconConatiner}>
                  <ThemedView style={styles.iconBg} overrideTheme>
                    <Ionicons name="warning-outline" size={24} />
                  </ThemedView>
                  <ThemedView>
                    <ThemedText size={ETextVariant.Size_01_Weight_400}>
                      19/08/2025
                    </ThemedText>
                    <ThemedText size={ETextVariant.Size_04_Weight_500}>
                      Warning.pdf
                    </ThemedText>
                  </ThemedView>
                </ThemedView>
                <Ionicons name="chevron-forward" size={24} />
              </ThemedView>
              {/* <View style={styles.warningBox}>
                <ThemedText style={styles.warningText}>
                  {t(
                    'profile.warnings.none',
                    'You don’t have any warning letter',
                  )}
                </ThemedText>
              </View> */}
            </TouchableOpacity>
          }
        />
        <BottomSheetModal bottomSheetRef={warningSheetRef as any}>
          <ThemedView style={styles.warningHeader} overrideTheme>
            <Fontisto
              name={'close'}
              onPress={handleCloseWarningSheet}
              size={24}
            />
            <ThemedText size={ETextVariant.Size_04_Weight_400}>
              Warning.pdf
            </ThemedText>

            <AntDesign
              name={'download'}
              size={24}
              onPress={() => handleDownload(pdfUrl)}
            />
          </ThemedView>
          <ThemedView style={styles.pdfStyle} overrideTheme>
            <Pdf
              trustAllCerts={false}
              source={{
                uri: pdfUrl,
                cache: true,
              }}
              style={styles.pdf}
              onError={err => console.log('PDF error:', err)}
            />
          </ThemedView>
        </BottomSheetModal>
      </ThemedView>
    </WrapperScreen>
  );
};
