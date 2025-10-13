import { useState, useCallback, useEffect } from 'react';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { goBack } from '@routes/navigation_handler';
import { createSalaryCertificateStyles } from '../presentation/styles';
import { useGetEmployeeRecordMutation } from '@core/services/employeeService';
import { useDownloadDocumentMutation } from '../service/document_controller';
import { DocumentType } from '@core/types/DocumentType';
import { handleApiError, handleApiSuccess } from '@core/utils/errorHandler';
import { useSelector } from 'react-redux';
import { RootState } from '@core/state/root_reducer';

interface SalaryCertificateScreenLogicProps {
  route?: {
    params?: {
      documentType?: string;
    };
  };
}

interface SalaryCertificateScreenLogic {
  // Styles and theme
  styles: ReturnType<typeof createSalaryCertificateStyles>;
  colors: ReturnType<typeof useAppTheme>['colors'];
  isRTL: boolean;

  // Localization
  t: ReturnType<typeof useAppLocalization>['t'];

  // Handlers
  handleBackPress: () => void;
  handleGenerateDocument: () => void;
  fetchEmployeeRecord: (
    employeeNumber: string,
    recordType: DocumentType,
  ) => Promise<any>;
  downloadDocument: (
    recordId: string,
    attachmentId: string,
    isForPreview: boolean,
  ) => Promise<any>;

  // State
  isGenerating: boolean;

  // API State
  employeeRecord: any;
  isApiLoading: boolean;
  apiError: any;

  // Download State
  isDownloading: boolean;
  downloadError: any;
}

export const useSalaryCertificateScreenLogic = ({
  route: _route,
}: SalaryCertificateScreenLogicProps): SalaryCertificateScreenLogic => {
  const { colors } = useAppTheme();
  const { isRTL, t } = useAppLocalization();
  const styles = createSalaryCertificateStyles(colors);

  // Get employee ID from Redux state with fallback
  const employeeId = useSelector(
    (state: RootState) => state.auth.employeeDetails?.EmployeeNumber,
  );

  // State for document generation
  const [isGenerating, setIsGenerating] = useState(false);

  // API hooks
  const [
    getEmployeeRecord,
    { data: employeeRecord, isLoading: isApiLoading, error: apiError },
  ] = useGetEmployeeRecordMutation();
  const [
    downloadDocumentMutation,
    { isLoading: isDownloading, error: downloadError },
  ] = useDownloadDocumentMutation();

  // Navigation handlers
  const handleBackPress = () => {
    console.log('Back pressed');
    goBack();
  };

  // API functions
  const fetchEmployeeRecord = useCallback(
    async (employeeNumber: string, recordType: string) => {
      try {
        const result = await getEmployeeRecord({
          employeeNumber,
          recordType: recordType as DocumentType,
        }).unwrap();

        console.log('✅ Employee record fetched successfully:', result);
        return result;
      } catch (error: any) {
        console.error('❌ Error fetching employee record:', error);
        // Skip handling if error was already handled globally
        if (!error?.handledGlobally) {
          handleApiError(
            error,
            'Failed to fetch employee record. Please try again.',
          );
        }
        throw error;
      }
    },
    [getEmployeeRecord],
  );

  const downloadDocument = useCallback(
    async (
      recordId: string,
      attachmentId: string,
      isForPreview: boolean = false,
    ) => {
      console.log('📥 Downloading document:', {
        recordId,
        attachmentId,
        isForPreview,
      });

      try {
        const result = await downloadDocumentMutation({
          documentId: recordId,
          attachmentId: attachmentId,
          isForPreview: isForPreview,
        }).unwrap();

        console.log('✅ Document downloaded successfully:', result);
        handleApiSuccess('Document downloaded successfully');
        return result;
      } catch (error: any) {
        console.error('❌ Error downloading document:', error);
        // Skip handling if error was already handled globally
        if (!error?.handledGlobally) {
          handleApiError(
            error,
            'Failed to download document. Please try again.',
          );
        }
        throw error;
      }
    },
    [downloadDocumentMutation],
  );

  // Document generation handler
  const handleGenerateDocument = async () => {
    console.log(t('salaryCertificate.generating'));
    setIsGenerating(true);

    try {
      // TODO: Implement actual document generation
      // This could include:
      // - API call to generate salary certificate
      // - Show success message
      // - Navigate to generated document view
      // - Download the generated document

      // Simulate API call
      await new Promise<void>(resolve => setTimeout(() => resolve(), 2000));

      console.log(t('salaryCertificate.generatedSuccessfully'));
      handleApiSuccess(t('salaryCertificate.generatedSuccessfully'));
      // After successful generation, you might want to:
      // - Navigate to document details screen
      // - Refresh the document list
    } catch (error: any) {
      console.error(t('salaryCertificate.generationFailed'), error);
      handleApiError(error, t('salaryCertificate.generationFailed'));
    } finally {
      setIsGenerating(false);
    }
  };

  // Auto-fetch employee record on component mount
  useEffect(() => {
    const autoFetchRecord = async () => {
      try {
        // Auto-fetch the salary certificate record with employee ID from Redux state
        if (!employeeId) {
          console.error('❌ No employee ID found in Redux state');
          return;
        }
        await fetchEmployeeRecord(employeeId, DocumentType.SALARY_CERTIFICATE);
      } catch (error: any) {
        console.error('❌ Auto-fetch failed:', error);
      }
    };

    // Call the auto-fetch function
    autoFetchRecord();
  }, [fetchEmployeeRecord, employeeId]);

  return {
    // Styles and theme
    styles,
    colors,
    isRTL,

    // Localization
    t,

    // Handlers
    handleBackPress,
    handleGenerateDocument,
    fetchEmployeeRecord,
    downloadDocument,

    // State
    isGenerating,

    // API State
    employeeRecord,
    isApiLoading,
    apiError,

    // Download State
    isDownloading,
    downloadError,
  };
};
