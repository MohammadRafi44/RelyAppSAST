import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { goBack, navigate, resetAndNavigate } from '@routes/navigation_handler';
import { FC, useCallback, useRef, useState } from 'react';
import ReactNativeBlobUtil from 'react-native-blob-util';
import routes from '@routes/routes';
import { SvgProps } from 'react-native-svg';
import navigationStrings from '@routes/routes';

export const useDocumentScreenLogic = () => {
  const warningSheetRef = useRef<BottomSheetModal>(null);
  const submitSheetRef = useRef<BottomSheetModal>(null);
  const [form, setForm] = useState({
    passportNumber: '',
    country: '',
    placeOfBirth: '',
    issueDate: '',
    expirationDate: '',
  });

  const handleBackPress = () => {
    goBack();
  };

  const openWarningSheet = useCallback(() => {
    warningSheetRef.current?.present();
  }, []);

  const handleCloseWarningSheet = useCallback(() => {
    warningSheetRef.current?.dismiss();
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

  const handleUploadDoc = () => {
    navigate(navigationStrings.UPLOAD_DOCUMENT);
  };

  const handleForm = () => {
    navigate(navigationStrings.DOCUMENT_FORM);
  };

  const handleChange = (name: string, value: string) => {
    setForm(prev => ({ ...prev, [name]: value }));
  };

  // Check if all form fields are filled
  const isFormValid = () => {
    return Object.values(form).every(value => value.trim() !== '');
  };

  const handleSubmit = () => {
    if (isFormValid()) {
      console.log('Form submitted:', form);
      // Open the submission confirmation bottom sheet
      submitSheetRef.current?.present();
    }
  };

  const handleCloseSubmitSheet = () => {
    submitSheetRef.current?.dismiss();
    // Navigate to document screen and replace current screen in stack
    resetAndNavigate(routes.DOCUMENT_SCREEN);
  };

  return {
    form,
    handleBackPress,
    handleCloseWarningSheet,
    openWarningSheet,
    warningSheetRef,
    submitSheetRef,
    handleDocumentPress,
    handleDownload,
    handleUploadDoc,
    handleForm,
    handleChange,
    isFormValid: isFormValid(),
    handleSubmit,
    handleCloseSubmitSheet,
  };
};
