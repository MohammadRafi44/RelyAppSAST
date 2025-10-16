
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

  const buildCMSUrl = (key: string): string => {
    return `${CMS_BASE_URL}?cmpntid=f6849d7c-da41-48fd-9619-b7c6feb0aafc&srv=cmpnt&source=library&WCM_Page.ResetAll=TRUE&CACHE=NONE&CONTENTCACHE=NONE&CONNECTORCACHE=NONE&subtype=json&CONTENTKEY=${key}`;
  };

  /**
   * Load content from local JSON file
   */
  const loadLocalContent = useCallback(() => {
    try {
      console.log('Loading content from local file for:', contentKey);

      const localData = TCPP_DATA as Record<string, CMSResponse>;
      const content = localData[contentKey];

      if (content && content.ContentValue) {
        setHtmlContent(content.ContentValue);
        setContentLoaded(true);
        console.log('Local content loaded successfully');
      } else {
        console.warn('Content key not found in local file:', contentKey);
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

      // Show error toast
      Toast.show({
        type: 'error',
        text1: t('common.networkError'),
        text2: t('common.loadingFromLocalFile'),
        position: 'top',
        visibilityTime: 3000,
      });

      // Fallback to local content
      loadLocalContent();
    } finally {
      setLoading(false);
    }
  }, [contentKey, loadLocalContent, t]);

  /**
   * Handle sheet open - fetch content only once
   */
  const handleSheetChanges = useCallback((index: number) => {
    if (index === 0 && !contentLoaded) {
      fetchContent();
    }
  }, [contentLoaded, fetchContent]);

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
                {t('common.loading')}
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
                {t('common.noContentAvailable')}
              </ThemedText>
            </ThemedView>
          )}
        </BottomSheetScrollView>
      </ThemedView>
    </BottomSheetModal>
  );
};

export default PolicyBottomSheet;




























// import { ThemedText } from '@component/ThemedText';
// import { ThemedView } from '@component/ThemedView';
// import { useAppLocalization, useAppTheme } from '@core/hooks';
// import {
//   BottomSheetModal,
//   BottomSheetBackdrop,
//   BottomSheetScrollView,
// } from '@gorhom/bottom-sheet';
// import React, { useState } from 'react';
// import { createPolicySheetStyles } from '../styles/policySheetStyles';
// import { ETextVariant } from '@visuals/app_fonts';
// import { CloseIcon } from '@assets/svgs';
// import RenderHtml from 'react-native-render-html';
// import { Dimensions } from 'react-native';
// import { APP_CONSTANT } from '@utils/app_constant';

// import { ActivityIndicator } from 'react-native';



// interface Props {
//   bottomSheetRef: React.RefObject<BottomSheetModal>;
//   title: string;
//   contentKey: string
// }

// const PolicyBottomSheet: React.FC<Props> = ({ bottomSheetRef, title, contentKey }) => {
//   const { colors } = useAppTheme();
//   const { t, isRTL } = useAppLocalization();
//   const styles = createPolicySheetStyles(colors, isRTL);
//   const [privacyPolicyAndTC, setPrivacyPolicyAndTC] = useState<string>()
//   const [isLoading, setLoading] = useState<boolean>()
//   const [showFallback, setShowFallback] = useState<boolean>()

//   // TODO: Add the url from the env file
//   const cmsUrl = 'https://a3a4a6a24849b41b19bd6848c132a9d2-1008302639.me-central-1.elb.amazonaws.com/wcm/connect/agfs/agfs_employeeapp/general?cmpntid=f6849d7c-da41-48fd-9619-b7c6feb0aafc&srv=cmpnt&source=library&WCM_Page.ResetAll=TRUE&CACHE=NONE&CONTENTCACHE=NONE&CONNECTORCACHE=NONEsubtype=json&CONTENTKEY=PrivacyPolicy';


//   const getPrivacyPolicy = async () => {
//     setLoading(true)
//     console.log('Getting Privacy Policy');
//     try {

//       const response = await fetch(cmsUrl);
//       const data = await response.text();
//       console.log('Privacy Policy', data);
//       setLoading(false)
//       setShowFallback(false)

//     } catch (error) {
//       console.log("Fetching Failed ", error);
//       setLoading(false)
//       setShowFallback(true)
//     }
//   };





//   const renderBackdrop = (props: any) => (
//     <BottomSheetBackdrop
//       {...props}
//       disappearsOnIndex={-1}
//       appearsOnIndex={0}
//       opacity={0.5}
//     />
//   );

//   const closeSheet = () => {
//     if (bottomSheetRef.current) {
//       bottomSheetRef.current.dismiss();
//     }
//   };





//   return (
//     <BottomSheetModal
//       ref={bottomSheetRef}
//       backdropComponent={renderBackdrop}
//       enablePanDownToClose
//       snapPoints={['100%']}
//       backgroundStyle={styles.bottomSheetBackgroundStyle}
//       handleIndicatorStyle={styles.handleIndicatorStyles}
//     >
//       <ThemedView style={styles.container} overrideTheme>
//         <ThemedView style={styles.header} overrideTheme>
//           <CloseIcon color={colors.ON_SURFACE} onPress={closeSheet} />
//           <ThemedText
//             style={styles.sheetTitle}
//             size={ETextVariant.Size_04_Weight_400}
//           >
//             {title}
//           </ThemedText>
//         </ThemedView>

//         <BottomSheetScrollView
//           showsVerticalScrollIndicator={false}
//           contentContainerStyle={styles.scrollContainer}
//         >
//           {isLoading ? <ThemedView style={styles.loadingContainer}>
//             <ActivityIndicator size="small" color={colors.PRIMARY} />
//             <ThemedText style={styles.loadingText}>
//               {t('common.loading')}
//             </ThemedText>
//           </ThemedView> :
//             <>
//               {showFallback == false ? <RenderHtml
//                 contentWidth={Dimensions.get('window').width}
//                 source={{ html: '' }} /> : <>
//                 {contentKey == APP_CONSTANT.PRIVACY_POLOICY ? <>
//                   <ThemedText
//                     style={styles.heading}
//                     size={ETextVariant.Size_05_Weight_500}
//                   >
//                     {title}
//                   </ThemedText>

//                   <ThemedText
//                     style={styles.paragraph}
//                     size={ETextVariant.Size_02_Weight_400}
//                   >
//                     Al Ghurair Investment LLC takes privacy seriously.  Al Ghurair Investment LLC’s business is organised around strategic sector themes such as mobility, infrastructure, foods, etc. This privacy notice applies to all the sector themes within Al Ghurair Investment LLC (“Al Ghurair).
//                   </ThemedText>

//                   <ThemedText
//                     style={styles.paragraph}
//                     size={ETextVariant.Size_02_Weight_400}
//                   >
//                     Al Ghurair ("we”, “our”, or “us”) are committed to respecting your Personal Data and complying with the relevant laws including, without limitation, the United Arab Emirates Federal Decree Law No. 45 of 2021 on Personal Data Protection (“UAE PDPL”), the Dubai International Financial Centre Law No. 5 of 2020 on Data Protection (“DIFC DPL”) and European Union General Data Protection Regulation 2016/679 (“GDPR”) (“applicable legislation”).  For the purposes of this Privacy Notice “Personal Data” means any information relating to an identified natural person, or a natural person who can be identified, directly or indirectly from the data.
//                   </ThemedText>
//                   <ThemedText
//                     style={styles.paragraph}
//                     size={ETextVariant.Size_02_Weight_400}
//                   >
//                     This Privacy Notice contains information on what Personal Data we collect, what we do with that information, and what rights you have. This Privacy Notice has been prepared with reference to applicable legislation considerations and will be augmented by jurisdictional specific addendums from time to time.
//                   </ThemedText>
//                   <ThemedText
//                     style={styles.paragraph}
//                     size={ETextVariant.Size_02_Weight_400}
//                   >
//                     We are committed to safeguarding the privacy of the Personal Data that we process in the course of our business, including the Personal Data we receive from you (“you” or “your”) and from third parties. This Privacy Notice describes how and why we collect, store and use Personal Data, and provides information about the rights of the individuals to whom such Personal Data relates.
//                   </ThemedText>


//                   <ThemedText
//                     style={styles.paragraph}
//                     size={ETextVariant.Size_02_Weight_400}
//                   >
//                     For the purposes of applicable legislation, Al Ghurair are typically the “Controller” of any Personal Data provided to us. Specifically, the data that you have provided and communicated to us will be controlled, collected and processed by Al Ghurair. Very occasionally, we will act on specific retainers as a “Processor” (meaning that we process Personal Data only in accordance with the directions of a Controller, or as otherwise permitted by law).

//                     Please read the following information carefully to understand our practices regarding how we handle your Personal Data. If you have any queries about our approach to data protection that are not already addressed in this Privacy Notice, please contact our Data Protection Officer, using the contact details set out at the end of this Privacy Notice.
//                   </ThemedText>

//                   <ThemedText
//                     style={styles.sectionTitle}
//                     size={ETextVariant.Size_04_Weight_500}
//                   >
//                     1. Information We Collect
//                   </ThemedText>

//                   <ThemedText
//                     style={styles.paragraph}
//                     size={ETextVariant.Size_04_Weight_500}
//                   >
//                     The App may collect the following categories of information:
//                   </ThemedText>

//                   <ThemedView style={styles.listContainer} overrideTheme>
//                     {[
//                       'Personal Identification Data: name, profile photo, Emirates ID, passport number, date of birth, nationality, employee ID, and contact details.',

//                       'Employment Information: job title, date of hire, work location, shift roster, tasks assigned, and performance data.',

//                       'Attendance Data: daily check-ins, work hours, absences, and leave records.',

//                       'Salary Information: payslips, earnings, overtime, deductions, and salary certificates.',

//                       'Document Data: uploaded documents such as passport, visa, education certificates, driver’s license, work permits, insurance documents.',

//                       'Health Insurance Data: insurance provider, policy category, and card number.',

//                       'Emergency Contact Information: UAE-based and international emergency contacts provided by the employee.',

//                       'Device & Usage Data: log-in activity, device information, and notifications interaction.',
//                     ].map((item, idx) => (
//                       <ThemedView key={idx} style={styles.bulletRow} overrideTheme>
//                         <ThemedText style={styles.bullet}>{'\u2022'}</ThemedText>

//                         <ThemedText
//                           style={styles.bulletText}
//                           variant="onSurfaceVariant"
//                           size={ETextVariant.Size_02_Weight_400}
//                         >
//                           {item}
//                         </ThemedText>
//                       </ThemedView>
//                     ))}
//                   </ThemedView>

//                 </> : <>
//                   <ThemedText
//                     style={styles.heading}
//                     size={ETextVariant.Size_05_Weight_500}
//                   >
//                     {title}
//                   </ThemedText>

//                   <ThemedText
//                     style={styles.paragraph}
//                     size={ETextVariant.Size_02_Weight_400}
//                   >
//                     We have an established Corporate Governance framework, ensuring the highest standards of accountability and integrity across all levels of Al Ghurair. Our structured approach enables us to maintain stakeholder trust and deliver sustainable growth for the company and its shareholders.
//                   </ThemedText>

//                   <ThemedText
//                     style={styles.paragraph}
//                     size={ETextVariant.Size_02_Weight_400}
//                   >
//                     Our governance structure is underpinned by a Board of Directors, which consists of an equal number of family members and independent members.
//                   </ThemedText>
//                   <ThemedText
//                     style={styles.paragraph}
//                     size={ETextVariant.Size_02_Weight_400}
//                   >
//                     The Board of Directors includes three permanent committees, including the Board Steering Committee, the Board Audit & Risk Committee and the Board People Committee.  The Committees advise on strategic business decisions, as well as play a critical role in governance and risk management
//                   </ThemedText>
//                   <ThemedText
//                     style={styles.paragraph}
//                     size={ETextVariant.Size_02_Weight_400}
//                   >
//                     We place a strong emphasis on risk management and transparency, with a Board Audit & Risk Committee that reinforces our commitment to effective oversight and risk mitigation. Our Compliance and Enterprise Risk Management functions ensure we manage business risks proactively, while adhering to applicable regulatory requirements. Further, our Internal Audit function provides independent assurance to shareholders and stakeholders on internal control processes across the company, in accordance with international auditing standards. Al Ghurair is the first private family group in UAE to achieve Conformance with international standards prescribed by the Institute of Internal Auditors (IIA).

//                   </ThemedText>


//                   <ThemedText
//                     style={styles.paragraph}
//                     size={ETextVariant.Size_02_Weight_400}
//                   >
//                     To maintain consistency and best practice across all domains, we have comprehensive policies and procedures, including a dedicated whistleblowing mechanism that provides a confidential platform for reporting of any suspected malpractices and/or unethical behaviour. Any such instances are thoroughly investigated for appropriate action, as necessary.

//                     Al Ghurair has also established a Corporate Alliance with ACFE (Association of Certified Fraud Examiners), which is the world’s largest Anti-Fraud organisation, and any such investigations are conducted in accordance with ACFE guidelines.

//                   </ThemedText>

//                 </>
//                 }
//               </>
//               }
//             </>}

//         </BottomSheetScrollView>

//       </ThemedView>
//     </BottomSheetModal>
//   );
// };

// export default PolicyBottomSheet;
