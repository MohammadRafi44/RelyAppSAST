import { ThemedText } from '@component/ThemedText';
import { ThemedView } from '@component/ThemedView';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import {
  BottomSheetModal,
  BottomSheetBackdrop,
} from '@gorhom/bottom-sheet';
import { ScrollView } from 'react-native';
import React, { useState, useCallback } from 'react';
import { createPolicySheetStyles } from '../styles/policySheetStyles';
import { ETextVariant } from '@visuals/app_fonts';
import { CloseIcon } from '@assets/svgs';
import RenderHtml from 'react-native-render-html';
import { Dimensions } from 'react-native';
import { ActivityIndicator } from 'react-native';
// import { fetch } from 'react-native-ssl-pinning';

interface Props {
  bottomSheetRef: React.RefObject<BottomSheetModal>;
  title: string;
  contentKey: string;
}

const PolicyBottomSheet: React.FC<Props> = ({ 
  bottomSheetRef, 
  title, 
  contentKey 
}) => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createPolicySheetStyles(colors, isRTL);
  
  // Local state
  const [htmlContent, setHtmlContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [contentLoaded, setContentLoaded] = useState<boolean>(false);
  
  const handleLoadContent = useCallback(async () => {
    if (contentLoaded) return;
    
    setIsLoading(true);
    setContentLoaded(false);
    
    try {
      // Try CMS first with regular fetch (SSL pinning disabled for now)
      const cmsUrl = `https://a3a4a6a24849b41b19bd6848c132a9d2-1008302639.me-central-1.elb.amazonaws.com/wcm/connect/agfs/agfs_employeeapp/general?cmpntid=f6849d7c-da41-48fd-9619-b7c6feb0aafc&srv=cmpnt&source=library&WCM_Page.ResetAll=TRUE&CACHE=NONE&CONTENTCACHE=NONE&CONNECTORCACHE=NONE&subtype=json&CONTENTKEY=${contentKey}`;
      
      console.log('Attempting regular fetch from CMS...');
      const response = await fetch(cmsUrl, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      });
      const data = await response.json();
      console.log('Regular fetch successful');
      
      // Extract content from CMS response
      if (data && data.ContentValue) {
        setHtmlContent(data.ContentValue);
        console.log('data loaded from cms', data.ContentValue);
      } else {
        // Fallback to showing raw JSON if structure is different
        const jsonHtml = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
        setHtmlContent(jsonHtml);
        console.log('data loaded from cms', jsonHtml);
      }
      setContentLoaded(true);
      
    } catch (error) {
      console.log('Regular fetch failed, falling back to local file:', error);
      
      // Fallback to local file
      try {
        const localData = require('@core/assets/tcpp.json');
        const content = localData[contentKey];
        if (content && content.ContentValue) {
          setHtmlContent(content.ContentValue);
          console.log('data loaded from local file', content.ContentValue);
        } else {
          setHtmlContent('<p>No content available</p>');
          console.log('No content available');
        }
        setContentLoaded(true);
      } catch (localError) {
        setHtmlContent('<p>No content available</p>');
        setContentLoaded(true);
        console.log('data not loaded from local file', '<p>No content available</p>');
      }
    } finally {
      setIsLoading(false);
    }
  }, [contentLoaded, contentKey]);

  const handleSheetChanges = useCallback((index: number) => {
    if (index === 0 && !contentLoaded) {
      handleLoadContent();
    }
  }, [contentLoaded, handleLoadContent]);

  const renderBackdrop = useCallback((props: any) => (
    <BottomSheetBackdrop
      {...props}
      disappearsOnIndex={-1}
      appearsOnIndex={0}
      opacity={0.5}
    />
  ), []);

  const closeSheet = useCallback(() => {
    bottomSheetRef.current?.dismiss();
  }, [bottomSheetRef]);


  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      backdropComponent={renderBackdrop}
      enablePanDownToClose
      snapPoints={['80%']}
      enableDynamicSizing={false}
      backgroundStyle={styles.bottomSheetBackgroundStyle}
      handleIndicatorStyle={styles.handleIndicatorStyles}
      onChange={handleSheetChanges}
      enableContentPanningGesture={false}
      enableHandlePanningGesture={true}
    >
      <ThemedView style={styles.container} overrideTheme>
        {/* Header */}
        <ThemedView style={styles.header} overrideTheme>
          <CloseIcon color={colors.ON_SURFACE} onPress={closeSheet} />
          <ThemedText
            style={styles.sheetTitle}
            size={ETextVariant.Size_04_Weight_400}
          >
            {title}
          </ThemedText>
        </ThemedView>

        {/* Content */}
        <ScrollView
          showsVerticalScrollIndicator={true}
          contentContainerStyle={styles.scrollContainer}
          style={styles.scrollViewStyle}
          nestedScrollEnabled={true}
          bounces={true}
          keyboardShouldPersistTaps="handled"
        >
          {isLoading ? (
            <ThemedView style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.PRIMARY} />
              <ThemedText style={styles.loadingText}>
                {t('login.common.loading')}
              </ThemedText>
            </ThemedView>
          ) : contentLoaded && htmlContent ? (
            <>
              <RenderHtml
                contentWidth={Dimensions.get('window').width - 32}
                source={{ html: htmlContent }}
                tagsStyles={{
                  h1: { color: colors.ON_SURFACE, fontSize: 24, fontWeight: '700', marginVertical: 12 },
                  h2: { color: colors.ON_SURFACE, fontSize: 20, fontWeight: '600', marginVertical: 10 },
                  h3: { color: colors.ON_SURFACE, fontSize: 18, fontWeight: '600', marginVertical: 8 },
                  p: { color: colors.ON_SURFACE_VARIANT, fontSize: 14, lineHeight: 22, marginVertical: 8 },
                  li: { color: colors.ON_SURFACE_VARIANT, fontSize: 14, lineHeight: 22, marginVertical: 4 },
                  ul: { marginVertical: 8, paddingLeft: 16 },
                  a: { color: colors.PRIMARY, textDecorationLine: 'underline' },
                  strong: { fontWeight: '600', color: colors.ON_SURFACE },
                }}
                renderersProps={{
                  img: {
                    enableExperimentalPercentWidth: true,
                  },
                }}
              />
              {/* Spacer to ensure content is fully scrollable */}
              <ThemedView style={styles.spacerStyle} />
            </>
          ) : (
            <ThemedView style={styles.errorContainer}>
              {/* <ThemedText style={styles.errorText}>
                Content not available
              </ThemedText>
              <ThemedText style={styles.errorSubtext}>
                Please check your internet connection and try again
              </ThemedText> */}
            </ThemedView>
          )}
        </ScrollView>
      </ThemedView>
    </BottomSheetModal>
  );
};

export default PolicyBottomSheet;