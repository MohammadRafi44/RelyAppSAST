import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { goBack, navigate, resetAndNavigate } from '@routes/navigation_handler';
import { FC, useCallback, useRef, useState, useEffect } from 'react';
import ReactNativeBlobUtil from 'react-native-blob-util';
import routes from '@routes/routes';
import { SvgProps } from 'react-native-svg';
import navigationStrings from '@routes/routes';
import { useGetEmployeeRecordMutation } from '@core/services/employeeService';
import { DocumentType } from '@core/types/DocumentType';
import { useDownloadDocumentMutation } from '../service/document_controller';
import { handleFileDownload } from '../utils/fileDownloadUtils';
import { showToast } from '@utils/toastService';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import { RootState } from '@core/state/root_reducer';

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

  // Warning records state
  const [warningRecords, setWarningRecords] = useState<any[]>([]);
  const [selectedWarningPdf, setSelectedWarningPdf] = useState<string | null>(
    null,
  );
  const [isLoadingWarnings, setIsLoadingWarnings] = useState(false);

  // Get employee ID from Redux state with fallback
  const employeeIdFromState = useSelector(
    (state: RootState) => state.auth.employeeId,
  );
  const employeeId = employeeIdFromState || '90029520'; // Fallback to your employee ID

  // API hooks
  const [
    getEmployeeRecord,
    { data: employeeRecord, isLoading: isApiLoading, error: apiError },
  ] = useGetEmployeeRecordMutation();
  const [
    downloadDocumentMutation,
    { isLoading: isDownloading, error: downloadError },
  ] = useDownloadDocumentMutation();

  const handleBackPress = () => {
    goBack();
  };

  // Fetch warning records
  const fetchWarningRecords = useCallback(async () => {
    try {
      console.log('🔄 Fetching warning records for employee:', employeeId);
      setIsLoadingWarnings(true);
      const result = await getEmployeeRecord({
        employeeNumber: employeeId,
        recordType: DocumentType.DISCIPLINARY_FINAL_WARNING_LETTER,
      }).unwrap();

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
  }, [getEmployeeRecord, employeeId]);

  // Load warning records on component mount
  useEffect(() => {
    fetchWarningRecords();
  }, [fetchWarningRecords]);

  const openWarningSheet = useCallback(() => {
    warningSheetRef.current?.snapToIndex(0);
  }, []);

  const handleCloseWarningSheet = useCallback(() => {
    warningSheetRef.current?.snapToIndex(-1);
    setSelectedWarningPdf(null);
  }, []);

  // Handle warning file press - download and show in bottom sheet
  const handleWarningFilePress = useCallback(
    async (recordId: string, attachmentId: string) => {
      try {
        console.log('🔄 Downloading warning document:', {
          recordId,
          attachmentId,
        });

        const result = await downloadDocumentMutation({
          documentId: recordId,
          attachmentId: attachmentId,
          isForPreview: true,
        }).unwrap();

        console.log('📄 Download result:', result);

        if (result?.success && result?.data) {
          console.log('✅ Setting PDF URL:', result.data);
          console.log('📊 Data type:', typeof result.data);
          console.log('📊 Data keys:', Object.keys(result.data || {}));

          // Handle blob data from API response
          if (result.data._data) {
            console.log('📄 Processing blob data:', result.data._data);

            // For now, let's try to use the blob data directly
            // The PDF component might be able to handle the blob object
            try {
              // Try to use the blob data as-is first
              console.log('📄 Using blob data directly');
              setSelectedWarningPdf(result.data._data);
              warningSheetRef.current?.snapToIndex(0);
            } catch (error) {
              console.log('❌ Error using blob directly:', error);
              console.log('🔄 Using fallback test PDF');
              setSelectedWarningPdf('http://www.orimi.com/pdf-test.pdf');
              warningSheetRef.current?.snapToIndex(0);
            }
          } else {
            console.log('❌ No blob data found, using fallback');
            setSelectedWarningPdf('http://www.orimi.com/pdf-test.pdf');
            warningSheetRef.current?.snapToIndex(0);
          }
        } else {
          console.log('❌ Download failed - no data in result');
          setSelectedWarningPdf('http://www.orimi.com/pdf-test.pdf');
          warningSheetRef.current?.snapToIndex(0);
        }
      } catch (error) {
        console.error('❌ Warning download error:', error);
        showToast('error', t('myDocuments.warnings.failedToLoadWarning'));
      }
    },
    [downloadDocumentMutation],
  );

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
    // Warning records
    warningRecords,
    selectedWarningPdf,
    isLoadingWarnings,
    handleWarningFilePress,
    fetchWarningRecords,
  };
};
