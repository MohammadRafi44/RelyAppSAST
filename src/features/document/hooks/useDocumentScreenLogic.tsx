import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useRoute } from '@react-navigation/native';
import { goBack } from '@routes/navigation_handler';
import { useCallback, useRef, useState } from 'react';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { navigate } from '@routes/navigation_handler';
import { Screen } from 'react-native-screens';
import navigationStrings from '@routes/routes';

export const useDocumentScreenLogic = () => {
  const route = useRoute<any>();
  const warningSheetRef = useRef<BottomSheetModal>(null);
  const [form, setForm] = useState({
    passportNumber: '',
    country: '',
    placeOfBirth: '',
    issueDate: '',
    expirationDate: '',
  });

  const handleBackPress = () => {
    console.log('Back pressed');
    goBack();
  };

  const handleHelpPress = () => {
    console.log('Help pressed');
  };

  const openWarningSheet = useCallback(() => {
    warningSheetRef.current?.expand();
  }, []);

  const handleCloseWarningSheet = useCallback(() => {
    warningSheetRef.current?.close();
  }, []);

  const handleDocumentPress = (documentTitle: string) => {
    // console.log(`Navigate to ${documentTitle}`);
    // // Special handling for salary certificate
    // if (documentTitle === 'Salary certificate') {
    //   navigate('salaryCertificateScreen', {
    //     documentType: documentTitle,
    //   });
    //   return;
    // }
    // navigate('documentDetailsScreen', {
    //   documentType: documentTitle,
    // });
  };
  const handleDownload = async (pdfUrl: string) => {
    try {
      const path = `/storage/emulated/0/Download/Warning.pdf`;

      const res = await ReactNativeBlobUtil.config({
        fileCache: true,
        addAndroidDownloads: {
          useDownloadManager: true,
          notification: true,
          path,
          description: 'Downloading PDF file',
          mime: 'application/pdf',
        },
      }).fetch('GET', pdfUrl);
    } catch (err) {
      console.log('Download error:', err);
    }
  };

  const handleUploadDoc = () => {
    navigate(navigationStrings.UPLOAD_DOCUMENT);
  };

  const handleForm = () => {
    navigate(navigationStrings.DOCUMENT_FORM);
  };

  const handleChange = (name: string, value: string) => {
    setForm(prev => ({ ...prev, [name]: value }));
  };
  return {
    form,
    handleHelpPress,
    handleBackPress,
    handleCloseWarningSheet,
    openWarningSheet,
    warningSheetRef,
    handleDocumentPress,
    handleDownload,
    handleUploadDoc,
    handleForm,
    handleChange,
  };
};
