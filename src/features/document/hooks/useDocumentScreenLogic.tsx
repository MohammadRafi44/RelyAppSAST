import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { goBack, navigate } from '@routes/navigation_handler';
import { FC, useCallback, useRef } from 'react';
import ReactNativeBlobUtil from 'react-native-blob-util';
import routes from '@routes/routes';
import { SvgProps } from 'react-native-svg';

export const useDocumentScreenLogic = () => {
  const warningSheetRef = useRef<BottomSheetModal>(null);

  const handleBackPress = () => {
    goBack();
  };

  const openWarningSheet = useCallback(() => {
    warningSheetRef.current?.expand();
  }, []);

  const handleCloseWarningSheet = useCallback(() => {
    warningSheetRef.current?.close();
  }, []);

  // ✅ Using the utility function from DocumentType enum

  const handleDocumentPress = (documentTitle: string, icon: FC<SvgProps>) => {
    // Special handling for salary certificate
    if (documentTitle === 'Salary Certificate') {
      navigate(routes.SALARY_CERTIFICATE_SCREEN, {
        documentType: documentTitle,
        icon: icon,
      });
      return;
    }

    // Navigate to DocumentDetailsScreen with document type
    navigate(routes.DOCUMENT_DETAILS_SCREEN, {
      documentType: documentTitle,
      icon: icon,
    });
  };

  const handleDownload = async (pdfUrl: string) => {
    try {
      const path = `/storage/emulated/0/Download/Warning.pdf`;

      await ReactNativeBlobUtil.config({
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
  return {
    handleBackPress,
    handleCloseWarningSheet,
    openWarningSheet,
    warningSheetRef,
    handleDocumentPress,
    handleDownload,
  };
};
