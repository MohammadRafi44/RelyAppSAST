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
import { TFunction } from 'i18next';
import { DocumentViewer } from '@component/DocumentViewer';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { createRequestScreenStyles } from '../styles/CreateRequestScreenStyles';
import { useCreateRequestScreenLogic } from '../../hooks/useCreateRequestScreenLogic';
import { SectionListBlock } from '../../../document/presentation/components/SectionListBlock';
import { getCategories } from '../components/CategoryData';
export const CreateRequestScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { t } = useAppLocalization();
  const styles = createRequestScreenStyles(colors);
  const sections = getCategories(t as TFunction<'translation'>);
  const {
    handleBackPress,
    // handleDocumentPress,
    isLoadingDocument,
    // handleTestPDF,
  } = useCreateRequestScreenLogic();

  return (
    <WrapperScreen>
      <ThemedView style={styles.container} overrideTheme>
        <ScreenHeader
          title={t('requestCenter.title')}
          onBackPress={handleBackPress}
        />
        {/* <FlatList
          data={sections}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <SectionListBlock
              // title={item.title}
              data={item.data}
              handleDocumentPress={()=>{}}
            />
          )}
          ItemSeparatorComponent={()=><ThemedView style={styles.separator} overrideTheme />}
          showsVerticalScrollIndicator={false}
          /> */}
      </ThemedView>
    
    </WrapperScreen>
  );
};

export default CreateRequestScreen