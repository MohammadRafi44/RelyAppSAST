import { useState, useCallback, useEffect } from 'react';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { goBack } from '@routes/navigation_handler';
import { createSalaryCertificateStyles } from '../presentation/styles';
import { useGetEmployeeRecordMutation } from '@core/services/employeeService';
import { useDownloadDocumentMutation } from '../service/document_controller';
import { DocumentType } from '@core/types/DocumentType';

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
        return result;
      } catch (error: any) {
        console.error('❌ Error downloading document:', error);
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
      // After successful generation, you might want to:
      // - Show success toast
      // - Navigate to document details screen
      // - Refresh the document list
    } catch (error) {
      console.error(t('salaryCertificate.generationFailed'), error);
      // Handle error:
      // - Show error toast
      // - Display error message
    } finally {
      setIsGenerating(false);
    }
  };

  // Auto-fetch employee record on component mount
  useEffect(() => {
    const autoFetchRecord = async () => {
      try {
        // Auto-fetch the salary certificate record with default employee number
        await fetchEmployeeRecord('90035700', DocumentType.SALARY_CERTIFICATE);
        console.log(
          '✅ Auto-fetch completed for Salary Certificate, Employee: 90035700',
        );
      } catch (error: any) {
        console.error('❌ Auto-fetch failed:', error);
      }
    };

    // Call the auto-fetch function
    autoFetchRecord();
  }, [fetchEmployeeRecord]);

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
