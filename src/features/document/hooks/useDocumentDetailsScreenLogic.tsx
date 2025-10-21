import {
  useAppTheme,
  useAppLocalization,
  useImageSelection,
} from '@core/hooks';
import { goBack, navigate } from '@routes/navigation_handler';
import { FC, useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@core/state/root_reducer';
import { setDocumentType, setDocumentAction } from '../state/documentState';
import {
  extractRecordFromApiResponse,
  isValidFileFormat,
  isValidFileSize,
  getFileSizeInMB,
} from '../utils/recordUtils';
import { handleApiError } from '@core/utils/errorHandler';
import { handleFileDownload } from '../utils/fileDownloadUtils';
import { showToast } from '@utils/toastService';
import {
  DocIdIcons,
  DocLicenseIcon,
  DocPassportIcon,
  DocVisaIcon,
  DocWorkPermitIcon,
  DownloadIcon,
  HealthIcon,
} from '@assets/svgs';
import { SvgProps } from 'react-native-svg';
import { types } from '@react-native-documents/picker';

interface DocumentDetailsScreenLogicProps {
  route?: {
    params?: {
      documentType?: string;
      icon?: FC<SvgProps>;
    };
  };
}

interface DocumentDetailsScreenLogic {
  // Data
  documentData: DocumentData | undefined;
  documentType: string | undefined;

  // Styles and theme
  styles: ReturnType<typeof createDocumentDetailsStyles>;
  colors: ReturnType<typeof useAppTheme>['colors'];
  isRTL: boolean;

  // Handlers
  handleBackPress: () => void;
  handleCollectButton: () => void;
  handleDocumentPress: ({ docAction }: { docAction: string }) => void;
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
  renderDocumentFields: (docType: DocumentType | string, record: any) => any;
  handleDownloadDocument: (record: any, attachment: any) => Promise<any>;
  DocumentIcon: React.ComponentType<any>;
  hasNoRecords: boolean;
  hasAttachments: boolean;
  // State
  isDocumentNotFound: boolean;
  collectButton?: CollectButton;
  downloadingAttachmentId: string | null;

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
  const { isRTL, t } = useAppLocalization();
  const styles = createDocumentDetailsStyles(colors, isRTL);
  const [downloadingAttachmentId, setDownloadingAttachmentId] = useState<
    string | null
  >(null);

  const {
    saveRecordData,
    setFrontPic,
    currentRecord: recordData,
  } = useDocumentState();
  const dispatch = useDispatch();

  // Get employee ID from Redux state with fallback
  const employeeId =
    useSelector(
      (state: RootState) => state.auth.employeeDetails?.EmployeeNumber,
    ) || '90029520'; // Fallback to your employee ID
  const fileTypes: string[] = [types.images, types.pdf];

  // Image selection hook
  const {
    selectedImage,
    selectFromCamera,
    selectFromGallery,
    selectFromFiles,
    isSelecting,
    clearSelectedImage,
  } = useImageSelection(fileTypes);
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
  const documentType = route?.params?.documentType;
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

        setFrontPic(capturedImageData);
      }

      dispatch(
        setDocumentType(
          documentType === 'Visa'
            ? DocumentType.RESIDENCE_VISA
            : (documentType as string),
        ),
      );

      navigate(routes.DOCUMENT_REVIEW_SCREEN, {
        capturedImage: selectedImage,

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
    documentType,
    dispatch,
    pendingNavigation,
    lastSelectionMethod,
    documentData?.title,
    selectFromCamera,
    selectFromGallery,
    selectFromFiles,
    clearSelectedImage,
    recordData?.Attachments,
    setFrontPic,
  ]);

  // Extract document IDs from API response
  const documentIds =
    employeeRecord && employeeRecord.documents
      ? employeeRecord.documents.map((doc: { id: string }) => doc.id)
      : [];

  // --- Get Document Icon
  const DocumentIcon = useMemo(() => {
    const iconMap: Record<string, React.ComponentType<any>> = {
      Passport: DocPassportIcon,
      'Emirates ID': DocIdIcons,
      Visa: DocVisaIcon,
      'Drivers License': DocLicenseIcon,
      'Work Permit': DocWorkPermitIcon,
      'Health Insurance': HealthIcon,
    };
    return (
      route?.params?.icon || iconMap[documentData?.title || ''] || DownloadIcon
    );
  }, [documentData?.title, route?.params?.icon]);

  // --- Derived states
  const hasNoRecords =
    !employeeRecord?.Data?.Records ||
    employeeRecord.Data.Records.length === 0 ||
    apiError;

  const hasAttachments =
    employeeRecord?.Data?.Records?.[0]?.Attachments?.length > 0;

  // --- Handle document download
  const handleDownloadDocument = async (record: any, attachment: any) => {
    try {
      setDownloadingAttachmentId(attachment.UniqueAttchmentId); // only this one is downloading
      const result = await downloadDocument(
        record.RecordId,
        attachment.UniqueAttchmentId,
        false,
      );

      if (result?.success && result?.data) {
        const fileExtension = result.contentType?.includes('image/')
          ? 'jpg'
          : 'pdf';
        const downloadSuccess = await handleFileDownload(
          result,
          `${attachment.Name || 'document'}.${fileExtension}`,
        );

        if (downloadSuccess) {
          showToast(
            'success',
            t('myDocuments.documents.documentDownloadedSuccessfully'),
          );
        }
      } else {
        showToast('error', t('myDocuments.documents.failedToDownloadDocument'));
      }
    } catch (error) {
      console.error('Download error:', error);
      showToast('error', t('myDocuments.documents.failedToDownloadDocument'));
    } finally {
      setDownloadingAttachmentId(null);
    }
  };

  // --- Render document fields
  const renderDocumentFields = (
    docType: DocumentType | string,
    record: any,
  ) => {
    const fields: { label: string; value: string | undefined }[] = [];

    switch (docType) {
      case 'Passport':
        fields.push(
          { label: 'Passport Number', value: record.RecordNumber },
          { label: 'Country', value: record.IssuingCountryName },
          { label: 'Place of birth', value: record.PlaceOfBirth },
          {
            label: 'Issue Date',
            value: record.ValidFrom
              ? new Date(record.ValidFrom).toLocaleDateString()
              : '-',
          },
          {
            label: 'Expiration date',
            value: record.ValidTo
              ? new Date(record.ValidTo).toLocaleDateString()
              : '-',
          },
        );
        break;

      case 'Emirates ID':
        fields.push(
          { label: 'Emirates ID No.', value: record.RecordNumber },
          {
            label: 'Issue date',
            value: record.ValidFrom
              ? new Date(record.ValidFrom).toLocaleDateString()
              : '-',
          },
          {
            label: 'Expiry date',
            value: record.ValidTo
              ? new Date(record.ValidTo).toLocaleDateString()
              : '-',
          },
          { label: 'Issuing Emirate', value: record.IssuingEmirates },
        );
        break;

      case 'Residence Visa':
      case 'Visa':
        fields.push(
          { label: 'Emirates ID No.', value: record.RecordNumber },
          { label: 'File No.', value: record.FileNumber },
          {
            label: 'Issue date',
            value: record.ValidFrom
              ? new Date(record.ValidFrom).toLocaleDateString()
              : '-',
          },
          {
            label: 'Expiration date',
            value: record.ValidTo
              ? new Date(record.ValidTo).toLocaleDateString()
              : '-',
          },
          { label: 'Issuing Emirate', value: record.IssuingEmirates },
        );
        break;

      case 'Drivers License':
        fields.push(
          { label: 'Driver License No.', value: record.RecordNumber },
          {
            label: 'From date',
            value: record.ValidFrom
              ? new Date(record.ValidFrom).toLocaleDateString()
              : '-',
          },
          {
            label: 'To date',
            value: record.ValidTo
              ? new Date(record.ValidTo).toLocaleDateString()
              : '-',
          },
          { label: 'Type', value: record.DlType },
        );
        break;

      case 'Health Insurance':
        fields.push(
          { label: 'Insurance No.', value: record.RecordNumber },
          {
            label: 'Valid From',
            value: record.ValidFrom
              ? new Date(record.ValidFrom).toLocaleDateString()
              : '-',
          },
          {
            label: 'Valid To',
            value: record.ValidTo
              ? new Date(record.ValidTo).toLocaleDateString()
              : '-',
          },
        );
        break;

      case 'Work Permit':
        fields.push(
          { label: 'Name & Surname', value: record.FullName },
          {
            label: 'To date',
            value: record.ValidFrom
              ? new Date(record.ValidFrom).toLocaleDateString()
              : '-',
          },
          {
            label: 'Expiration date',
            value: record.ValidTo
              ? new Date(record.ValidTo).toLocaleDateString()
              : '-',
          },
          {
            label: 'Updated',
            value: record.UpdatedDate
              ? new Date(record.UpdatedDate).toLocaleDateString()
              : '-',
          },
          { label: 'Nationality', value: record.IssuingCountryName },
        );
        break;

      default:
        fields.push(
          { label: 'Record Number', value: record.RecordNumber },
          {
            label: 'Valid From',
            value: record.ValidFrom
              ? new Date(record.ValidFrom).toLocaleDateString()
              : '-',
          },
          {
            label: 'Valid To',
            value: record.ValidTo
              ? new Date(record.ValidTo).toLocaleDateString()
              : '-',
          },
        );
    }

    return fields;
  };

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
  const handleDocumentPress = ({ docAction }: { docAction: string }) => {
    dispatch(setDocumentAction(docAction));
    if (documentUpdateBottomSheetRef.current) {
      documentUpdateBottomSheetRef.current.snapToIndex(0);
    }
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
        const extractedRecordData = extractRecordFromApiResponse(
          result?.Data?.Records[0],
        );
        if (extractedRecordData) {
          saveRecordData(extractedRecordData, employeeNumber);
        } else {
          console.warn('⚠️ No record data found in API response');
        }

        return result;
      } catch (error: any) {
        saveRecordData(null as any, employeeNumber);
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
        const documentTypeMap: Record<string, string> = {
          'Drivers License': 'DriversLicense',
          Passport: 'Passport',
          ILOE: 'HealthInsurance',
          'Emirates ID': 'EmiratesID',
          Visa: 'ResidenceVisa',
          'Work Permit': 'WorkPermit',
        };

        // ✅ Get the mapped document type (fallback to the original if not found)
        const mappedType =
          documentTypeMap[documentType as string] || (documentType as string);

        const result = await downloadDocumentMutation({
          employeeNumber: employeeId,
          documentId: recordId,
          attachmentId: attachmentId,
          isForPreview: isForPreview,
          documentType: mappedType,
        }).unwrap();

        return result;
      } catch (error: any) {
        console.error('❌ Error downloading document:', error);
        throw error;
      }
    },
    [downloadDocumentMutation, documentType, employeeId],
  );

  // Auto-fetch employee record on component mount
  useEffect(() => {
    const autoFetchRecord = async () => {
      try {
        // Convert document type to DocumentType enum
        let recordType: DocumentType;
        switch (documentType?.toLowerCase()) {
          case 'passport':
            recordType = DocumentType.PASSPORT;
            break;
          case 'emirates id':
            recordType = DocumentType.EMIRATES_ID;
            break;
          case 'visa':
            recordType = DocumentType.RESIDENCE_VISA;
            break;
          case 'salary certificate':
            recordType = DocumentType.SALARY_CERTIFICATE;
            break;
          case 'drivers license':
            recordType = DocumentType.DRIVERS_LICENSE;
            break;
          case 'iloe':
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
  }, [
    route?.params?.documentType,
    fetchEmployeeRecord,
    employeeId,
    documentType,
  ]);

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
    handleDocumentPress,
    handleCameraPress,
    handleGalleryPress,
    handleFilesPress,
    fetchEmployeeRecord,
    downloadDocument,
    renderDocumentFields,
    downloadingAttachmentId,
    handleDownloadDocument,
    DocumentIcon,
    hasNoRecords,
    hasAttachments,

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
