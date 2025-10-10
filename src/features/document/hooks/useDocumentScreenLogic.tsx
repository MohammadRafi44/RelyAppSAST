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
  const [selectedWarningPdf, setSelectedWarningPdf] = useState<string | null>(null);
  const [isLoadingWarnings, setIsLoadingWarnings] = useState(false);

  // Get employee ID from Redux state with fallback
  const employeeIdFromState = useSelector((state: RootState) => state.auth.employeeId);
  const employeeId = employeeIdFromState || '90018700'; // Fallback to your employee ID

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

      console.log('✅ Warning records fetched successfully:', result);
      console.log('📊 Records found:', result?.Data?.Records?.length || 0);

      if (result?.Data?.Records) {
        const warnings = result.Data.Records.map((record: any, recordIndex: number) => ({
          id: record.RecordId || recordIndex.toString(),
          fileName: record.Attachments?.[0]?.Name || `Warning ${recordIndex + 1}`,
          generatedDate: record.UpdatedDate ? new Date(record.UpdatedDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
          recordId: record.RecordId,
          attachments: record.Attachments || [],
        }));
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
    warningSheetRef.current?.present();
  }, []);

  const handleCloseWarningSheet = useCallback(() => {
    warningSheetRef.current?.dismiss();
    setSelectedWarningPdf(null);
  }, []);

  // Handle warning file press - download and show in bottom sheet
  const handleWarningFilePress = useCallback(async (recordId: string, attachmentId: string) => {
    try {
      const result = await downloadDocumentMutation({
        documentId: recordId,
        attachmentId: attachmentId,
        isForPreview: true,
      }).unwrap();

      if (result?.success && result?.data) {
        // For now, we'll use the file URL directly for PDF viewing
        // In a real implementation, you might want to save the file first
        setSelectedWarningPdf(result.data);
        warningSheetRef.current?.expand();
      } else {
        showToast('error', t('myDocuments.warnings.failedToLoadWarning'));
      }
    } catch (error) {
      console.error('Warning download error:', error);
      showToast('error', t('myDocuments.warnings.failedToLoadWarning'));
    }
  }, [downloadDocumentMutation]);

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
