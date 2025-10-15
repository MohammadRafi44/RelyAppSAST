import {
  useAppTheme,
  useAppLocalization,
  useImageSelection,
} from '@core/hooks';
import { goBack, navigate } from '@routes/navigation_handler';
import { useCallback, useEffect, useRef, useState } from 'react';
import BottomSheet from '@gorhom/bottom-sheet';
import routes from '@routes/routes';
import {
  documentDetailsData,
  getDocumentKey,
  DocumentData,
  CollectButton,
} from '../data/documentData';
import { createDocumentDetailsStyles } from '../presentation/styles';
import { DocumentType } from '@core/types/DocumentType';
import { useGetEmployeeRecordMutation } from '@core/services/employeeService';
import { useDownloadDocumentMutation } from '../service/document_controller';
import { useDocumentState } from './useDocumentState';
import { useSelector } from 'react-redux';
import { RootState } from '@core/state/root_reducer';
import {
  extractRecordFromApiResponse,
  isValidFileFormat,
  isValidFileSize,
  getFileSizeInMB,
} from '../utils/recordUtils';
import { handleApiError } from '@core/utils/errorHandler';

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
  handleUpdateDocumentPress: () => void;
  handleEditDocument: () => void;
  handleCameraPress: () => void;
  handleGalleryPress: () => void;
  handleFilesPress: () => void;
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

  // Image Selection State
  documentUpdateBottomSheetRef: React.RefObject<BottomSheet | null>;
  isSelecting: boolean;
}

export const useDocumentDetailsScreenLogic = ({
  route,
}: DocumentDetailsScreenLogicProps): DocumentDetailsScreenLogic => {
  const { colors } = useAppTheme();
  const { isRTL } = useAppLocalization();
  const styles = createDocumentDetailsStyles(colors, isRTL);
  const {
    saveRecordData,
    addImage,
    currentRecord: recordData,
  } = useDocumentState();

  // Get employee ID from Redux state with fallback
  const employeeId =
    useSelector(
      (state: RootState) => state.auth.employeeDetails?.EmployeeNumber,
    ) || '90029520'; // Fallback to your employee ID

  // Image selection hook
  const {
    selectedImage,
    selectFromCamera,
    selectFromGallery,
    selectFromFiles,
    isSelecting,
    clearSelectedImage,
  } = useImageSelection();

  // Bottom sheet ref for document update
  const documentUpdateBottomSheetRef = useRef<BottomSheet | null>(null);
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(
    null,
  );
  const [lastSelectionMethod, setLastSelectionMethod] = useState<string | null>(
    null,
  );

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

  // Handle navigation when image is selected
  useEffect(() => {
    if (selectedImage && pendingNavigation) {
      // Validate file format
      const fileName = selectedImage.name || `document_${Date.now()}.jpg`;
      if (!isValidFileFormat(fileName)) {
        handleApiError(
          { message: 'Invalid file format' },
          'Supported file format(s): PNG, JPG/JPEG, GIF image or DOC/DOCX or PDF. Please select a valid file.',
        );
        return;
      }

      // Validate file size (2MB limit)
      const fileSize = selectedImage.size || 0;
      if (!isValidFileSize(fileSize)) {
        handleApiError(
          { message: 'File size too large' },
          `File size must be maximum 2MB. Current file size: ${getFileSizeInMB(
            fileSize,
          ).toFixed(2)}MB`,
        );
        return;
      }

      // Save captured image to state immediately
      if (selectedImage.base64) {
        // Ensure proper file extension and MIME type
        const mimeType = selectedImage.type || 'image/jpeg';

        const capturedImageData = {
          uri: selectedImage.uri,
          base64: selectedImage.base64,
          fileName: fileName.endsWith('.jpg') ? fileName : `${fileName}.jpg`,
          fileSize: fileSize,
          mimeType: mimeType.includes('image/') ? mimeType : 'image/jpeg',
        };

        addImage(capturedImageData);
      }

      navigate(routes.DOCUMENT_REVIEW_SCREEN, {
        capturedImage: selectedImage,
        documentType: documentData?.title || 'Document',

        onRetake: () => {
          // Clear the current selected image first
          clearSelectedImage();
          // Set pending navigation to the last selection method
          setPendingNavigation(lastSelectionMethod);
          // Re-open the same selection method
          if (lastSelectionMethod === 'camera') {
            selectFromCamera();
          } else if (lastSelectionMethod === 'gallery') {
            selectFromGallery();
          } else if (lastSelectionMethod === 'files') {
            selectFromFiles();
          }
        },
      });
      setPendingNavigation(null);
    }
  }, [
    selectedImage,
    pendingNavigation,
    lastSelectionMethod,
    documentData?.title,
    selectFromCamera,
    selectFromGallery,
    selectFromFiles,
    clearSelectedImage,
    addImage,
    recordData?.Attachments,
  ]);

  // Extract document IDs from API response
  const documentIds =
    employeeRecord && employeeRecord.documents
      ? employeeRecord.documents.map((doc: { id: string }) => doc.id)
      : [];

  // Navigation handlers
  const handleBackPress = () => {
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

  // Update document handler - now opens bottom sheet
  const handleUpdateDocumentPress = () => {
    if (documentUpdateBottomSheetRef.current) {
      documentUpdateBottomSheetRef.current.snapToIndex(0);
    }
  };

  // Edit document handler - navigates to DocumentForm
  const handleEditDocument = () => {
    navigate(routes.DOCUMENT_FORM);
  };

  // Document update selection handlers
  const handleCameraPress = async () => {
    documentUpdateBottomSheetRef.current?.close();
    try {
      setPendingNavigation('camera');
      setLastSelectionMethod('camera');
      await selectFromCamera();
    } catch (error) {
      console.error('Error selecting from camera:', error);
      setPendingNavigation(null);
      setLastSelectionMethod(null);
    }
  };

  const handleGalleryPress = async () => {
    documentUpdateBottomSheetRef.current?.close();
    try {
      setPendingNavigation('gallery');
      setLastSelectionMethod('gallery');
      await selectFromGallery();
    } catch (error) {
      console.error('Error selecting from gallery:', error);
      setPendingNavigation(null);
      setLastSelectionMethod(null);
    }
  };

  const handleFilesPress = async () => {
    documentUpdateBottomSheetRef.current?.close();
    try {
      setPendingNavigation('files');
      setLastSelectionMethod('files');
      await selectFromFiles();
    } catch (error) {
      console.error('Error selecting from files:', error);
      setPendingNavigation(null);
      setLastSelectionMethod(null);
    }
  };

  // API functions
  const fetchEmployeeRecord = useCallback(
    async (employeeNumber: string, recordType: string) => {
      try {
        const result = await getEmployeeRecord({
          employeeNumber: employeeNumber,
          recordType: recordType as DocumentType,
        }).unwrap();

        // Extract record data and save to Redux state
        const extractedRecordData = extractRecordFromApiResponse(result);
        if (extractedRecordData) {
          saveRecordData(extractedRecordData, employeeNumber);
        } else {
          console.warn('⚠️ No record data found in API response');
        }

        return result;
      } catch (error: any) {
        console.error('❌ Error fetching employee record:', error);
        throw error;
      }
    },
    [getEmployeeRecord, saveRecordData],
  );

  const downloadDocument = useCallback(
    async (
      recordId: string,
      attachmentId: string,
      isForPreview: boolean = false,
    ) => {
      try {
        const result = await downloadDocumentMutation({
          documentId: recordId,
          attachmentId: attachmentId,
          isForPreview: isForPreview,
        }).unwrap();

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

        // Auto-fetch the record with employee ID from Redux state
        if (!employeeId) {
          console.error('❌ No employee ID found in Redux state');
          return;
        }
        await fetchEmployeeRecord(employeeId, recordType);
      } catch (error: any) {
        console.error('❌ Auto-fetch failed:', error);
      }
    };

    // Call the auto-fetch function
    autoFetchRecord();
  }, [route?.params?.documentType, fetchEmployeeRecord, employeeId]);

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
    handleUpdateDocumentPress,
    handleEditDocument,
    handleCameraPress,
    handleGalleryPress,
    handleFilesPress,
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

    // Image Selection State
    documentUpdateBottomSheetRef,
    isSelecting,
  };
};
