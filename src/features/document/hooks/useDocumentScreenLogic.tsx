import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { goBack, navigate, popToScreen } from '@routes/navigation_handler';
import React, { FC, useCallback, useRef, useState, useEffect } from 'react';
import ReactNativeBlobUtil from 'react-native-blob-util';
import routes from '@routes/routes';
import { SvgProps } from 'react-native-svg';
import navigationStrings from '@routes/routes';
import { useGetEmployeeRecordMutation } from '@core/services/employeeService';
import { DocumentType } from '@core/types/DocumentType';
import {
  useDownloadDocumentMutation,
  usePreviewDocumentMutation,
} from '../service/document_controller';
import { showToast } from '@utils/toastService';
import { useSelector } from 'react-redux';
import { RootState } from '@core/state/root_reducer';
import { Platform } from 'react-native';
import { t } from 'i18next';
import { TFunction } from 'i18next';
import { getSections } from '../presentation/components/StaticData';
import { ThemedView } from '@component';
import { createDocumentStyles } from '../presentation/styles/DocumentScreenStyles';
import { useAppTheme } from '@core/hooks';

type FileType = 'pdf' | 'image' | 'document' | 'unsupported';

const getFileType = (extension: string): FileType => {
  const ext = extension.toLowerCase();
  if (ext === 'pdf') return 'pdf';
  if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp'].includes(ext))
    return 'image';
  if (['doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'txt', 'rtf'].includes(ext))
    return 'document';
  return 'unsupported';
};

export const useDocumentScreenLogic = () => {
  const { colors } = useAppTheme();
  const styles = createDocumentStyles(colors);

  const warningSheetRef = useRef<BottomSheetModal>(null);
  const submitSheetRef = useRef<BottomSheetModal>(null);
  const [form, setForm] = useState({
    passportNumber: '',
    country: '',
    placeOfBirth: '',
    issueDate: '',
    expirationDate: '',
  });
  // Document viewer state
  const [selectedDocument, setSelectedDocument] = useState<{
    path: string;
    type: FileType;
    fileName: string;
    recordId: string;
    attachmentId: string;
  } | null>(null);

  // Warning records state
  const [warningRecords, setWarningRecords] = useState<any[]>([]);

  const [isLoadingWarnings, setIsLoadingWarnings] = useState(false);
  const [isLoadingDocument, setIsLoadingDocument] = useState(false);
  const [isDownloadingDocument, setIsDownloadingDocument] = useState(false);
  // Get employee ID from Redux state with fallback
  const employeeIdFromState = useSelector(
    (state: RootState) => state.auth.employeeId,
  );
  const employeeId = employeeIdFromState || '90029520'; // Fallback to your employee ID

  // API hooks
  const [getEmployeeRecord] = useGetEmployeeRecordMutation();
  const [downloadDocumentMutation] = useDownloadDocumentMutation();
  const [previewDocumentMutation] = usePreviewDocumentMutation();

  const handleBackPress = () => {
    goBack();
  };

  // Handle warning file download to device storage
  const handleDownloadCurrentDocument = useCallback(
    async (currentDocumentDetails: any) => {
      if (!currentDocumentDetails) {
        showToast('error', t('myDocuments.documents.noDocumentToDownload'));
        return;
      }

      try {
        setIsDownloadingDocument(true);

        const result = await downloadDocumentMutation({
          employeeNumber: employeeId,
          documentId: currentDocumentDetails.recordId,
          attachmentId: currentDocumentDetails.attachmentId,
          isForPreview: false,
          documentType: 'DisciplinaryFinalWarningLetter',
        }).unwrap();

        if (result?.success && result?.data) {
          const fileName =
            result.fileName ||
            currentDocumentDetails.fileName ||
            'document.pdf';

          const reader = new FileReader();
          reader.onloadend = async () => {
            const base64 = (reader.result as string).split(',')[1];
            const { fs } = ReactNativeBlobUtil;
            const path =
              Platform.OS === 'android'
                ? `${fs.dirs.DownloadDir}/${fileName}`
                : `${fs.dirs.DocumentDir}/${fileName}`;

            await fs.writeFile(path, base64, 'base64');

            if (Platform.OS === 'android') {
              await ReactNativeBlobUtil.MediaCollection.copyToMediaStore(
                {
                  name: fileName,
                  parentFolder: '',
                  mimeType: result.contentType || 'application/octet-stream',
                },
                'Download',
                path,
              );
            }

            showToast(
              'success',
              t('myDocuments.documents.documentDownloadedSuccessfully'),
            );
            setIsDownloadingDocument(false);
          };

          reader.readAsDataURL(result.data);
        }
      } catch (error: any) {
        console.error('❌ Error:', error);
        showToast('error', t('myDocuments.documents.failedToDownloadDocument'));
        setIsDownloadingDocument(false);
      }
    },
    [downloadDocumentMutation, employeeId],
  );

  // Fetch warning records
  const fetchWarningRecords = useCallback(async () => {
    try {
      console.log('🔄 Fetching warning records for employee:', employeeId);
      setIsLoadingWarnings(true);
      const result = await getEmployeeRecord({
        employeeNumber: employeeId,
        recordType: DocumentType.DISCIPLINARY_FINAL_WARNING_LETTER,
      }).unwrap();

      console.log('✅ Warning records fetched successfully:', result);
      console.log('📊 Records found:', result?.Data?.Records?.length || 0);

      if (result?.Data?.Records) {
        const warnings = result.Data.Records.map(
          (record: any, recordIndex: number) => ({
            id: record.RecordId || recordIndex.toString(),
            fileName:
              record.Attachments?.[0]?.Name || `Warning ${recordIndex + 1}`,
            generatedDate: record.UpdatedDate
              ? new Date(record.UpdatedDate).toISOString().split('T')[0]
              : new Date().toISOString().split('T')[0],
            recordId: record.RecordId,
            attachments: record.Attachments || [],
          }),
        );
        setWarningRecords(warnings);
      } else {
        setWarningRecords([]);
      }
    } catch (error) {
      console.error('❌ Error fetching warning records:', error);
      setWarningRecords([]);
    } finally {
      setIsLoadingWarnings(false);
    }
  }, [employeeId, getEmployeeRecord]);

  // Load warning records on component mount
  useEffect(() => {
    let mounted = true;
    if (mounted) {
      fetchWarningRecords();
    }
    return () => {
      mounted = false;
    };
  }, [fetchWarningRecords]);

  const openWarningSheet = useCallback(() => {
    warningSheetRef.current?.present();
  }, []);

  const handleCloseWarningSheet = useCallback(() => {
    // Store the path in a local variable before state update
    const documentToDelete = selectedDocument;

    // Close the sheet first
    warningSheetRef.current?.close();

    // Clear the PDF data after animation completes
    setTimeout(() => {
      setSelectedDocument(null);
      setIsLoadingDocument(false);

      // Clean up temp file using the stored path
      if (
        documentToDelete?.path &&
        documentToDelete.path.includes('CacheDir')
      ) {
        ReactNativeBlobUtil.fs
          .unlink(documentToDelete.path)
          .then(() => console.log('✅ Temp file cleaned up'))
          .catch(err => console.log('❌ Error cleaning temp file:', err));
      }
    }, 300);
  }, [selectedDocument]);

  // Handle warning file press - download and show in bottom sheet
  const handleWarningFilePress = useCallback(
    async (recordId: string, attachmentId: string, fileName?: string) => {
      try {
        console.log('🔄 Loading document:', recordId, attachmentId);
        setIsLoadingDocument(true);

        // Open bottom sheet immediately with loading state
        // warningSheetRef.current?.present();
        warningSheetRef.current?.snapToIndex(0);

        const result = await previewDocumentMutation({
          employeeNumber: employeeId,
          documentId: recordId,
          attachmentId: attachmentId,
          documentType: 'DisciplinaryFinalWarningLetter',
        }).unwrap();

        if (result?.success && result?.data) {
          const dirs = ReactNativeBlobUtil.fs.dirs;
          const extension =
            result.extension || result.fileName.split('.').pop() || 'pdf';
          const fileType = getFileType(extension);
          const displayName =
            fileName || result.fileName || `document.${extension}`;

          console.log('📄 File details:', { extension, fileType, displayName });

          if (fileType === 'unsupported') {
            showToast(
              'error',
              `${extension.toUpperCase()} ${t(
                'myDocuments.warnings.unsupportedFile',
              )}`,
            );
            handleCloseWarningSheet();
            return;
          }

          const path = `${dirs.CacheDir}/temp_${Date.now()}.${extension}`;

          const reader = new FileReader();
          reader.onloadend = async () => {
            try {
              const base64 = (reader.result as string).split(',')[1];
              await ReactNativeBlobUtil.fs.writeFile(path, base64, 'base64');

              console.log('✅ File saved to:', path);

              // Set document data to display in bottom sheet
              setSelectedDocument({
                path,
                type: fileType,
                fileName: displayName,
                recordId,
                attachmentId,
              });

              setIsLoadingDocument(false);
            } catch (writeError) {
              console.error('❌ Error writing file:', writeError);
              showToast(
                'error',
                t('myDocuments.warnings.failedToSaveDocument'),
              );
              setIsLoadingDocument(false);
              handleCloseWarningSheet();
            }
          };

          reader.onerror = () => {
            console.error('❌ FileReader error');
            showToast('error', t('myDocuments.warnings.failedToReadDocument'));
            setIsLoadingDocument(false);
            handleCloseWarningSheet();
          };

          reader.readAsDataURL(result.data);
        } else {
          showToast('error', t('myDocuments.warnings.invalidDocumentData'));
          setIsLoadingDocument(false);
          handleCloseWarningSheet();
        }
      } catch (error: any) {
        console.error('❌ Error loading document:', error);
        showToast('error', t('myDocuments.warnings.failedToLoadDocument'));
        setIsLoadingDocument(false);
        handleCloseWarningSheet();
      }
    },
    [previewDocumentMutation, handleCloseWarningSheet, employeeId],
  );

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
    navigate(navigationStrings.UPLOAD_DOCUMENT, {
      documentType: DocumentType.EMIRATES_ID,
      documentAction: 'uploadDocument',
    });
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
    popToScreen(routes.DOCUMENT_SCREEN);
  };

  // Add this function for testing
  const handleTestPDF = useCallback(() => {
    // Sample PDF URL (publicly accessible test PDF)
    const testPdfUrl =
      'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';

    // Or use a local base64 PDF for offline testing
    const samplePdfBase64 =
      'JVBERi0xLjQKJeLjz9MKMyAwIG9iago8PC9UeXBlL1BhZ2UvUGFyZW50IDIgMCBSL1Jlc291cmNlczw8L0ZvbnQ8PC9GMSA1IDAgUj4+Pj4vTWVkaWFCb3hbMCAwIDYxMiA3OTJdL0NvbnRlbnRzIDQgMCBSPj4KZW5kb2JqCjQgMCBvYmoKPDwvTGVuZ3RoIDQ0Pj4Kc3RyZWFtCkJUCi9GMSAxMiBUZgoxMDAgNzAwIFRkCihIZWxsbyBXb3JsZCkgVGoKRVQKZW5kc3RyZWFtCmVuZG9iago1IDAgb2JqCjw8L1R5cGUvRm9udC9TdWJ0eXBlL1R5cGUxL0Jhc2VGb250L1RpbWVzLVJvbWFuPj4KZW5kb2JqCjIgMCBvYmoKPDwvVHlwZS9QYWdlcy9LaWRzWzMgMCBSXS9Db3VudCAxPj4KZW5kb2JqCjEgMCBvYmoKPDwvVHlwZS9DYXRhbG9nL1BhZ2VzIDIgMCBSPj4KZW5kb2JqCnhyZWYKMCA2CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDI3NCAwMDAwMCBuIAowMDAwMDAwMjIzIDAwMDAwIG4gCjAwMDAwMDAwMDkgMDAwMDAgbiAKMDAwMDAwMDEyNyAwMDAwMCBuIAowMDAwMDAwMTgxIDAwMDAwIG4gCnRyYWlsZXIKPDwvU2l6ZSA2L1Jvb3QgMSAwIFI+PgpzdGFydHhyZWYKMzIzCiUlRU9G';

    setIsLoadingDocument(true);
    warningSheetRef.current?.snapToIndex(0);

    // Create a test PDF file
    const dirs = ReactNativeBlobUtil.fs.dirs;
    const path = `${dirs.CacheDir}/test_sample.pdf`;

    ReactNativeBlobUtil.fs
      .writeFile(path, samplePdfBase64, 'base64')
      .then(() => {
        console.log('✅ Test PDF created');
        setSelectedDocument({
          path,
          type: 'pdf',
          fileName: 'Sample Test PDF',
          recordId: '1',
          attachmentId: '123123',
        });
        setIsLoadingDocument(false);
      })
      .catch(error => {
        console.error('❌ Error creating test PDF:', error);
        showToast('error', 'Failed to create test PDF');
        setIsLoadingDocument(false);
      });
  }, []);

  // Business logic functions moved from component
  const getSectionsData = useCallback((t: TFunction<'translation'>) => {
    return getSections(t);
  }, []);

  const createItemSeparator = useCallback(() => {
    const ItemSeparator = ({ styles }: { styles: any }) => (
      <ThemedView style={styles.separator} overrideTheme />
    );
    return () => <ItemSeparator styles={styles} />;
  }, [styles]);

  return {
    // Form state
    form,
    handleChange,
    isFormValid: isFormValid(),

    // Navigation handlers
    handleBackPress,
    handleDocumentPress,
    handleUploadDoc,
    handleForm,

    // Bottom sheet handlers
    handleCloseWarningSheet,
    openWarningSheet,
    warningSheetRef,
    submitSheetRef,

    // Document handlers
    handleDownload,
    handleDownloadCurrentDocument,
    handleWarningFilePress,
    handleTestPDF,

    // Form submission
    handleSubmit,
    handleCloseSubmitSheet,

    // Data and state
    warningRecords,
    selectedDocument,
    isLoadingWarnings,
    isLoadingDocument,
    isDownloadingDocument,
    fetchWarningRecords,

    // Business logic functions
    getSectionsData,
    createItemSeparator,
    styles,
    colors,
  };
};
