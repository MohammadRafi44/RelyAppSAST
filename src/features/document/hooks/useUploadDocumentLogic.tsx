import {
  useAppTheme,
  useAppLocalization,
  useImageSelection,
} from '@core/hooks';
import { goBack, navigate } from '@routes/navigation_handler';
import { useCallback, useState, useRef, useEffect } from 'react';
import routes from '@routes/routes';
import BottomSheet from '@gorhom/bottom-sheet';
import { useDocumentState } from './useDocumentState';
import { handleApiError } from '@core/utils/errorHandler';
import { isValidFileFormat } from '../utils/recordUtils';
import { createUploadDocumentStyles } from '../presentation/styles/UploadDocument';
import { useDispatch } from 'react-redux';
import { setDocumentType, setDocumentAction } from '../state/documentState';
import { types } from '@react-native-documents/picker';

interface UseUploadDocumentLogicProps {
  route?: {
    params?: {
      documentAction?: string;
      documentType?: string;
      capturedImages?: Array<{
        uri: string;
        name?: string;
        type?: string;
        size?: number;
        base64?: string;
        attachmentId?: number;
      }>;
    };
  };
}

interface UseUploadDocumentLogic {
  styles: ReturnType<typeof createUploadDocumentStyles>;
  colors: any;
  capturedImages: any[];
  documentType: string | undefined;
  documentAction: string | undefined;
  isProcessing: boolean;
  isSelecting: boolean;
  documentUploadBottomSheetRef: React.RefObject<BottomSheet | null>;
  handleBackPress: () => void;
  handleForm: () => void;
  handleCameraPress: () => void;
  handleGalleryPress: () => void;
  handleFilesPress: () => void;
  getCapturedImagesForPayload: () => any[];
}

export const useUploadDocumentLogic = ({
  route,
}: UseUploadDocumentLogicProps): UseUploadDocumentLogic => {
  const { colors } = useAppTheme();
  const { t } = useAppLocalization();
  const styles = createUploadDocumentStyles(colors);
  const { currentRecord: recordData } = useDocumentState();
  const dispatch = useDispatch();
  const [isProcessing] = useState(false);
  const [capturedImages, setCapturedImages] = useState<any[]>([]);

  const documentUploadBottomSheetRef = useRef<BottomSheet | null>(null);
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(
    null,
  );
  const [lastSelectionMethod, setLastSelectionMethod] = useState<string | null>(
    null,
  );

  const documentType = route?.params?.documentType;
  const documentAction = route?.params?.documentAction;
  const fileTypes: string[] = [types.images, types.pdf];
  const {
    selectedImage,
    isSelecting,
    selectFromCamera,
    selectFromGallery,
    selectFromFiles,
    clearSelectedImage,
  } = useImageSelection(fileTypes);

  useEffect(() => {
    if (documentType) {
      dispatch(setDocumentType(documentType));
    }
    if (documentAction) {
      dispatch(setDocumentAction(documentAction as string));
    }
  }, [documentType, documentAction, dispatch]);

  // Initialize captured images from route params
  useEffect(() => {
    if (route?.params?.capturedImages) {
      setCapturedImages(route.params.capturedImages);
    }
  }, [route?.params?.capturedImages]);

  // Handle navigation when image is selected
  useEffect(() => {
    if (selectedImage && pendingNavigation) {
      // Validate file format before processing
      const fileName = selectedImage.name || `document_${Date.now()}.jpg`;

      if (!isValidFileFormat(fileName)) {
        handleApiError(
          { message: 'Invalid file format' },
          'File must be JPG, PNG, PDF or Doc format. Please select a valid file.',
        );
        setPendingNavigation(null);
        return;
      }

      // Add the new image to the captured images state
      const newImage = {
        uri: selectedImage.uri,
        base64: selectedImage.base64,
        fileName: fileName.endsWith('.jpg') ? fileName : `${fileName}.jpg`,
        fileSize: selectedImage.size || 0,
        mimeType: selectedImage.type || 'image/jpeg',
      };

      setCapturedImages(prevImages => [...prevImages, newImage]);

      // Navigate to DocumentReviewScreen for the new image
      navigate(routes.DOCUMENT_REVIEW_SCREEN, {
        capturedImage: selectedImage,
        // documentType: documentType || 'Document',
        // recordType: recordType,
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
    documentType,
    documentAction,
    selectFromCamera,
    selectFromGallery,
    selectFromFiles,
    clearSelectedImage,
    recordData?.Attachments,
    t,
  ]);

  const handleBackPress = useCallback(() => {
    goBack();
  }, []);

  const handleForm = useCallback(() => {
    if (documentUploadBottomSheetRef.current) {
      documentUploadBottomSheetRef.current.expand();
    }
  }, []);

  const handleCameraPress = useCallback(async () => {
    documentUploadBottomSheetRef.current?.close();
    try {
      setPendingNavigation('camera');
      setLastSelectionMethod('camera');
      await selectFromCamera();
    } catch (error) {
      setPendingNavigation(null);
      setLastSelectionMethod(null);
    }
  }, [selectFromCamera, documentUploadBottomSheetRef]);

  const handleGalleryPress = useCallback(async () => {
    documentUploadBottomSheetRef.current?.close();
    try {
      setPendingNavigation('gallery');
      setLastSelectionMethod('gallery');
      await selectFromGallery();
    } catch (error) {
      setPendingNavigation(null);
      setLastSelectionMethod(null);
    }
  }, [selectFromGallery, documentUploadBottomSheetRef]);

  const handleFilesPress = useCallback(async () => {
    documentUploadBottomSheetRef.current?.close();
    try {
      setPendingNavigation('files');
      setLastSelectionMethod('files');
      await selectFromFiles();
    } catch (error) {
      setPendingNavigation(null);
      setLastSelectionMethod(null);
    }
  }, [selectFromFiles, documentUploadBottomSheetRef]);

  // Function to get captured images for payload
  const getCapturedImagesForPayload = useCallback(() => {
    return capturedImages.map(image => ({
      uri: image.uri,
      base64: image.base64,
      fileName: image.fileName,
      fileSize: image.fileSize,
      mimeType: image.mimeType,
    }));
  }, [capturedImages]);

  return {
    styles,
    colors,
    capturedImages,
    documentType,
    documentAction,
    isProcessing,
    isSelecting,
    documentUploadBottomSheetRef,
    handleBackPress,
    handleForm,
    handleCameraPress,
    handleGalleryPress,
    handleFilesPress,
    getCapturedImagesForPayload,
  };
};
