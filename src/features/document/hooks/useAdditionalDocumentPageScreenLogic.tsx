import {
  useAppTheme,
  useAppLocalization,
  useImageSelection,
} from '@core/hooks';
import { goBack, navigate } from '@routes/navigation_handler';
import { createAdditionalDocumentPageStyles } from '../presentation/styles';
import { useCallback, useState, useRef, useEffect } from 'react';
import routes from '@routes/routes';
import BottomSheet from '@gorhom/bottom-sheet';
import { useDocumentState } from './useDocumentState';
import { handleApiError, handleApiSuccess } from '@core/utils/errorHandler';
import {
  isValidFileFormat,
  isValidFileSize,
  isValidFileCount,
  getFileSizeInMB,
  CapturedImage,
} from '../utils/recordUtils';
interface AdditionalDocumentPageScreenLogicProps {
  route?: {
    params?: {
      capturedImages?: Array<{
        uri: string;
        name?: string;
        type?: string;
        size?: number;
        base64?: string;
        attachmentId?: number;
      }>;
      documentType?: string;
      onFinishUpload?: (images: any[]) => void;
      onAddMorePages?: () => void;
    };
  };
}

interface AdditionalDocumentPageScreenLogic {
  styles: ReturnType<typeof createAdditionalDocumentPageStyles>;
  colors: any;
  capturedImages: any[];
  documentType: string | undefined;
  isProcessing: boolean;
  isSelecting: boolean;
  documentUpdateBottomSheetRef: React.RefObject<BottomSheet | null>;
  handleBackPress: () => void;
  handleUploadBackPagePress: () => void;
  handleFinishUploadPress: () => void;
  handleCameraPress: () => void;
  handleGalleryPress: () => void;
  handleFilesPress: () => void;
}

export const useAdditionalDocumentPageScreenLogic = ({
  route,
}: AdditionalDocumentPageScreenLogicProps): AdditionalDocumentPageScreenLogic => {
  const { colors } = useAppTheme();
  const { isRTL, t } = useAppLocalization();
  const styles = createAdditionalDocumentPageStyles(colors, isRTL);
  const { addImage, currentRecord: recordData } = useDocumentState();

  const [isProcessing, setIsProcessing] = useState(false);
  const [capturedImages, setCapturedImages] = useState<any[]>(
    route?.params?.capturedImages || [],
  );

  const documentUpdateBottomSheetRef = useRef<BottomSheet | null>(null);
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(
    null,
  );
  const [lastSelectionMethod, setLastSelectionMethod] = useState<string | null>(
    null,
  );

  const documentType = route?.params?.documentType;
  const onFinishUpload = route?.params?.onFinishUpload;

  const {
    selectedImage,
    isSelecting,
    selectFromCamera,
    selectFromGallery,
    selectFromFiles,
    clearSelectedImage,
  } = useImageSelection();

  // Save captured images from route params to state
  useEffect(() => {
    if (route?.params?.capturedImages) {
      route.params.capturedImages.forEach((image, index) => {
        // Ensure proper file extension and MIME type
        const fileName = image.name || `back_page_${index}_${Date.now()}.jpg`;
        const mimeType = image.type || 'image/jpeg';

        const capturedImageData: CapturedImage = {
          uri: image.uri,
          base64: (image as any).base64 || '', // Type assertion for base64
          fileName: fileName.endsWith('.jpg') ? fileName : `${fileName}.jpg`,
          fileSize: image.size || 0,
          mimeType: mimeType.includes('image/') ? mimeType : 'image/jpeg',
          attachmentId: (image as any).attachmentId, // Type assertion for attachmentId
        };

        addImage(capturedImageData);
      });
    }
  }, [route?.params?.capturedImages, addImage]);

  // Handle navigation when image is selected
  useEffect(() => {
    if (selectedImage && pendingNavigation) {
      // Validate file format before processing
      const fileName = selectedImage.name || `back_page_${Date.now()}.jpg`;

      if (!isValidFileFormat(fileName)) {
        handleApiError(
          { message: 'Invalid file format' },
          'File must be JPG, PNG, PDF or Doc format. Please select a valid file.',
        );
        setPendingNavigation(null);
        return;
      }

      // Save captured image to Redux state immediately
      if (selectedImage.base64) {
        // Ensure proper file extension and MIME type
        const mimeType = selectedImage.type || 'image/jpeg';

        const capturedImageData = {
          uri: selectedImage.uri,
          base64: selectedImage.base64,
          fileName: fileName.endsWith('.jpg') ? fileName : `${fileName}.jpg`,
          fileSize: selectedImage.size || 0,
          mimeType: mimeType.includes('image/') ? mimeType : 'image/jpeg',
        };

        addImage(capturedImageData);
      }

      // Add the new image to the captured images array
      const newImages = [...capturedImages, selectedImage];
      setCapturedImages(newImages);

      // Get second attachment ID from recordData if available (for back page)
      // Navigate to DocumentReviewScreen for the new image
      navigate(routes.DOCUMENT_REVIEW_SCREEN, {
        capturedImage: selectedImage,
        documentType: documentType || 'Document',
        isBackPicture: true, // Mark this as a back picture capture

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
    capturedImages,
    documentType,
    selectFromCamera,
    selectFromGallery,
    selectFromFiles,
    clearSelectedImage,
    addImage,
    recordData?.Attachments,
    t,
  ]);

  const handleBackPress = useCallback(() => {
    goBack();
  }, []);

  const handleUploadBackPagePress = useCallback(() => {
    if (documentUpdateBottomSheetRef.current) {
      documentUpdateBottomSheetRef.current.expand();
    }
  }, [documentUpdateBottomSheetRef]);

  const handleFinishUploadPress = useCallback(async () => {
    // Check if user has uploaded any images
    if (capturedImages.length === 0) {
      handleApiError(
        { message: 'No files uploaded' },
        'Please upload at least one file. Maximum 2 files allowed.',
      );
      return;
    }

    // Validate maximum file count (2 files max)
    if (!isValidFileCount(capturedImages.length)) {
      handleApiError(
        { message: 'Too many files' },
        'Maximum up to 2 files could be uploaded. Please remove some files.',
      );
      return;
    }

    // Validate file formats and sizes for all captured images
    const invalidFormatFiles = capturedImages.filter(image => {
      const fileName = image.fileName || `file_${Date.now()}.jpg`;
      return !isValidFileFormat(fileName);
    });

    if (invalidFormatFiles.length > 0) {
      handleApiError(
        { message: 'Invalid file format' },
        'Supported file format(s): PNG, JPG/JPEG, GIF image or DOC/DOCX or PDF. Please check your uploaded files.',
      );
      return;
    }

    // Validate file sizes (2MB limit)
    const oversizedFiles = capturedImages.filter(image => {
      return !isValidFileSize(image.fileSize || 0);
    });

    if (oversizedFiles.length > 0) {
      const fileSizes = oversizedFiles
        .map(
          file =>
            `${file.fileName || 'Unknown file'}: ${getFileSizeInMB(
              file.fileSize || 0,
            ).toFixed(2)}MB`,
        )
        .join(', ');

      handleApiError(
        { message: 'File size too large' },
        `Each file must be maximum 2MB. Oversized files: ${fileSizes}`,
      );
      return;
    }

    setIsProcessing(true);

    try {
      if (onFinishUpload) {
        await onFinishUpload(capturedImages);
        handleApiSuccess('Back page uploaded successfully');
      }

      // Navigate to document form with all captured images
      navigate(routes.DOCUMENT_FORM, {
        capturedImages: capturedImages,
        documentType: documentType,
      });
    } catch (error: any) {
      handleApiError(error, 'Failed to upload back page. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  }, [capturedImages, onFinishUpload, documentType]);

  const handleCameraPress = useCallback(async () => {
    documentUpdateBottomSheetRef.current?.close();
    try {
      setPendingNavigation('camera');
      setLastSelectionMethod('camera');
      await selectFromCamera();
    } catch (error) {
      setPendingNavigation(null);
      setLastSelectionMethod(null);
    }
  }, [selectFromCamera, documentUpdateBottomSheetRef]);

  const handleGalleryPress = useCallback(async () => {
    documentUpdateBottomSheetRef.current?.close();
    try {
      setPendingNavigation('gallery');
      setLastSelectionMethod('gallery');
      await selectFromGallery();
    } catch (error) {
      setPendingNavigation(null);
      setLastSelectionMethod(null);
    }
  }, [selectFromGallery, documentUpdateBottomSheetRef]);

  const handleFilesPress = useCallback(async () => {
    documentUpdateBottomSheetRef.current?.close();
    try {
      setPendingNavigation('files');
      setLastSelectionMethod('files');
      await selectFromFiles();
    } catch (error) {
      setPendingNavigation(null);
      setLastSelectionMethod(null);
    }
  }, [selectFromFiles, documentUpdateBottomSheetRef]);

  return {
    styles,
    colors,
    capturedImages,
    documentType,
    isProcessing,
    isSelecting,
    documentUpdateBottomSheetRef,
    handleBackPress,
    handleUploadBackPagePress,
    handleFinishUploadPress,
    handleCameraPress,
    handleGalleryPress,
    handleFilesPress,
  };
};
