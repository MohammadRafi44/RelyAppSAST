import { useAppTheme, useAppLocalization } from '@core/hooks';
import { goBack } from '@routes/navigation_handler';
import { useCallback, useEffect } from 'react';
import {
  documentDetailsData,
  getDocumentKey,
  DocumentData,
  CollectButton,
} from '../data/documentData';
import { createDocumentDetailsStyles } from '../presentation/styles';
import { DocumentType } from '../enums';
import {
  useGetEmployeeRecordMutation,
  useDownloadDocumentMutation,
} from '../presentation/service/document_controller';
import { extractDocumentIds } from '../utils/documentUtils';

interface DocumentDetailsScreenLogicProps {
  route?: {
    params?: {
      documentType?: string;
    };
  };
}

interface DocumentDetailsScreenLogic {
  // Data
  documentData: DocumentData | undefined;
  documentType: string;

  // Styles and theme
  styles: ReturnType<typeof createDocumentDetailsStyles>;
  colors: ReturnType<typeof useAppTheme>['colors'];
  isRTL: boolean;

  // Handlers
  handleBackPress: () => void;
  handleCollectButton: () => void;
  handleUpdateDocument: () => void;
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
  isDocumentNotFound: boolean;
  collectButton?: CollectButton;

  // API State
  employeeRecord: any;
  isApiLoading: boolean;
  apiError: any;
  documentIds: Array<{
    recordId: string;
    attachmentId: number;
    recordNumber: string;
    fullName: string;
    validFrom: string;
    validTo: string;
    issuingCountry: string;
    placeOfBirth: string;
  }>;

  // Download State
  isDownloading: boolean;
  downloadError: any;
}

export const useDocumentDetailsScreenLogic = ({
  route,
}: DocumentDetailsScreenLogicProps): DocumentDetailsScreenLogic => {
  const { colors } = useAppTheme();
  const { isRTL } = useAppLocalization();
  const styles = createDocumentDetailsStyles(colors, isRTL);

  // API hooks
  const [
    getEmployeeRecord,
    { data: employeeRecord, isLoading: isApiLoading, error: apiError },
  ] = useGetEmployeeRecordMutation();
  const [
    downloadDocumentMutation,
    { isLoading: isDownloading, error: downloadError },
  ] = useDownloadDocumentMutation();

  // Get document type from route params or default to work permit
  const documentType = route?.params?.documentType || 'Work permit';
  const documentKey = getDocumentKey(documentType as DocumentType);
  const documentData = documentDetailsData[documentKey];

  // Check if document data is not found
  const isDocumentNotFound = !documentData;

  // Extract document IDs from API response
  const documentIds = employeeRecord ? extractDocumentIds(employeeRecord) : [];

  // Navigation handlers
  const handleBackPress = () => {
    console.log('Back pressed');
    goBack();
  };

  // Collect button handler
  const handleCollectButton = () => {
    console.log(`Collect button pressed for ${documentType}`);

    if (documentData?.collectButton) {
      switch (documentData.collectButton.action) {
        case 'collect':
          console.log('Navigate to collection instructions');
          break;
        case 'request':
          console.log('Navigate to document request form');
          break;
        case 'renew':
          console.log('Navigate to renewal process');
          break;
        case 'update':
          console.log('Navigate to update form');
          break;
        default:
          console.log('Unknown action type');
      }
    }
  };

  // Update document handler
  const handleUpdateDocument = () => {
    console.log(`Update document pressed for ${documentType}`);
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

  // Auto-fetch employee record on component mount
  useEffect(() => {
    const autoFetchRecord = async () => {
      try {
        // Get document type from route params
        const routeDocumentType = route?.params?.documentType || 'Work permit';

        // Convert document type to DocumentType enum
        let recordType: DocumentType;
        switch (routeDocumentType.toLowerCase()) {
          case 'passport':
            recordType = DocumentType.PASSPORT;
            break;
          case 'emirates id':
            recordType = DocumentType.EMIRATES_ID;
            break;
          case 'residence visa':
            recordType = DocumentType.RESIDENCE_VISA;
            break;
          case 'salary certificate':
            recordType = DocumentType.SALARY_CERTIFICATE;
            break;
          case 'drivers license':
            recordType = DocumentType.DRIVERS_LICENSE;
            break;
          case 'health insurance':
            recordType = DocumentType.HEALTH_INSURANCE;
            break;
          case 'work permit':
            recordType = DocumentType.WORK_PERMIT;
            break;
          case 'disciplinary - final warning letter':
            recordType = DocumentType.DISCIPLINARY_FINAL_WARNING_LETTER;
            break;
          default:
            recordType = DocumentType.WORK_PERMIT;
        }

        // Auto-fetch the record with default employee number
        await fetchEmployeeRecord('90007690', recordType);
        console.log(
          '✅ Auto-fetch completed for:',
          recordType,
          'Employee:',
          '90007690',
        );
      } catch (error: any) {
        console.error('❌ Auto-fetch failed:', error);
      }
    };

    // Call the auto-fetch function
    autoFetchRecord();
  }, [route?.params?.documentType, fetchEmployeeRecord]);

  return {
    // Data
    documentData,
    documentType,

    // Styles and theme
    styles,
    colors,
    isRTL,

    // Handlers
    handleBackPress,
    handleCollectButton,
    handleUpdateDocument,
    fetchEmployeeRecord,
    downloadDocument,

    // State
    isDocumentNotFound,
    collectButton: documentData?.collectButton,

    // API State
    employeeRecord,
    isApiLoading,
    apiError,
    documentIds,

    // Download State
    isDownloading,
    downloadError,
  };
};
