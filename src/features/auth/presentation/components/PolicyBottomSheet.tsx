import { ThemedText } from '@component/ThemedText';
import { ThemedView } from '@component/ThemedView';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import {
  BottomSheetModal,
  BottomSheetBackdrop,
  BottomSheetScrollView,
} from '@gorhom/bottom-sheet';
import React, { useState, useCallback } from 'react';
import { createPolicySheetStyles } from '../styles/policySheetStyles';
import { ETextVariant } from '@visuals/app_fonts';
import { CloseIcon } from '@assets/svgs';
import RenderHtml from 'react-native-render-html';
import { Dimensions, Platform } from 'react-native';
import { APP_CONSTANT } from '@utils/app_constant';
import { ActivityIndicator } from 'react-native';
import Toast from 'react-native-toast-message';

// Import local fallback data
import TCPP_DATA from '@assets/tcpp.json';

interface Props {
  bottomSheetRef: React.RefObject<BottomSheetModal>;
  title: string;
  contentKey: string;
}

interface CMSResponse {
  ContentKey: string;
  ContentCategory?: string;
  ContentValue: string;
}

const PolicyBottomSheet: React.FC<Props> = ({ 
  bottomSheetRef, 
  title, 
  contentKey 
}) => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createPolicySheetStyles(colors, isRTL);
  
  const [htmlContent, setHtmlContent] = useState<string>('');
  const [isLoading, setLoading] = useState<boolean>(false);
  const [contentLoaded, setContentLoaded] = useState<boolean>(false);

  // Base CMS URL - Move to environment config later
  const CMS_BASE_URL = 'https://a3a4a6a24849b41b19bd6848c132a9d2-1008302639.me-central-1.elb.amazonaws.com/wcm/connect/agfs/agfs_employeeapp/general';
  
  /**
   * Map display keys to actual JSON keys
   * This handles cases where the key might have spaces or different formats
   */
  const normalizeContentKey = (key: string): string => {
    // Remove spaces and special characters for matching
    const normalized = key.replace(/\s+/g, '').toLowerCase();
    
    // Map to actual JSON keys
    const keyMap: Record<string, string> = {
      'privacypolicy': 'PrivacyPolicy',
      'termsandconditions': 'TermsandConditions',
      'terms&conditions': 'TermsandConditions',
      'termsconditions': 'TermsandConditions',
    };
    
    return keyMap[normalized] || key;
  };

  const buildCMSUrl = (key: string): string => {
    const normalizedKey = normalizeContentKey(key);
    return `${CMS_BASE_URL}?cmpntid=f6849d7c-da41-48fd-9619-b7c6feb0aafc&srv=cmpnt&source=library&WCM_Page.ResetAll=TRUE&CACHE=NONE&CONTENTCACHE=NONE&CONNECTORCACHE=NONE&subtype=json&CONTENTKEY=${normalizedKey}`;
  };

  /**
   * Load content from local JSON file
   */
  const loadLocalContent = useCallback(() => {
    try {
      const normalizedKey = normalizeContentKey(contentKey);
      console.log('Loading content from local file. Original key:', contentKey, 'Normalized:', normalizedKey);
      
      const localData = TCPP_DATA as Record<string, CMSResponse>;
      const content = localData[normalizedKey];
      
      if (content && content.ContentValue) {
        setHtmlContent(content.ContentValue);
        setContentLoaded(true);
        console.log('Local content loaded successfully');
      } else {
        console.warn('Content key not found in local file. Available keys:', Object.keys(localData));
        setHtmlContent('');
        setContentLoaded(true);
      }
    } catch (error) {
      console.error('Error loading local content:', error);
      setHtmlContent('');
      setContentLoaded(true);
    }
  }, [contentKey]);

  /**
   * Fetch content from CMS with fallback to local
   */
  const fetchContent = useCallback(async () => {
    setLoading(true);
    setContentLoaded(false);
    
    const cmsUrl = buildCMSUrl(contentKey);
    console.log('Fetching from CMS:', cmsUrl);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout

      const response = await fetch(cmsUrl, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data: CMSResponse = await response.json();
      
      if (data && data.ContentValue) {
        setHtmlContent(data.ContentValue);
        setContentLoaded(true);
        console.log('CMS content loaded successfully');
      } else {
        throw new Error('Invalid response format from CMS');
      }

    } catch (error) {
      console.error('CMS fetch failed:', error);
      
      // Show error toast with fallback message
      Toast.show({
        type: 'error',
        text1: 'Network Error',
        text2: 'Loading from local storage',
        position: 'top',
        visibilityTime: 3000,
      });

      // Fallback to local content
      loadLocalContent();
    } finally {
      setLoading(false);
    }
  }, [contentKey, loadLocalContent]);

  /**
   * Handle sheet open - fetch content only once
   */
  const handleSheetChanges = useCallback((index: number) => {
    if (index === 0 && !contentLoaded) {
      // First try local, then CMS (faster UX)
      loadLocalContent();
      // Optionally fetch from CMS in background to update content
      // fetchContent();
    }
  }, [contentLoaded, loadLocalContent]);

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
      snapPoints={['100%']}
      backgroundStyle={styles.bottomSheetBackgroundStyle}
      handleIndicatorStyle={styles.handleIndicatorStyles}
      onChange={handleSheetChanges}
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
        <BottomSheetScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContainer}
        >
          {isLoading ? (
            <ThemedView style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.PRIMARY} />
              <ThemedText style={styles.loadingText}>
                Loading...
              </ThemedText>
            </ThemedView>
          ) : contentLoaded && htmlContent ? (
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
            />
          ) : (
            <ThemedView style={styles.errorContainer}>
              <ThemedText style={styles.errorText}>
                Content not available
              </ThemedText>
            </ThemedView>
          )}
        </BottomSheetScrollView>
      </ThemedView>
    </BottomSheetModal>
  );
};

export default PolicyBottomSheet;