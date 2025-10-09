import {
  useAppTheme,
  useAppLocalization,
  useProfileImageSelection,
} from '@core/hooks';
import { goBack, navigate } from '@routes/navigation_handler';
import { createAdditionalDocumentPageStyles } from '../presentation/styles';
import { useCallback, useState, useRef } from 'react';
import { Alert } from 'react-native';
import routes from '@routes/routes';
import BottomSheet from '@gorhom/bottom-sheet';

interface AdditionalDocumentPageScreenLogicProps {
  route?: {
    params?: {
      capturedImages?: Array<{
        uri: string;
        name?: string;
        type?: string;
        size?: number;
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

  const [isProcessing, setIsProcessing] = useState(false);
  const [capturedImages, setCapturedImages] = useState<any[]>(
    route?.params?.capturedImages || [],
  );

  const documentUpdateBottomSheetRef = useRef<BottomSheet | null>(null);

  const documentType = route?.params?.documentType;
  const onFinishUpload = route?.params?.onFinishUpload;
  const onAddMorePages = route?.params?.onAddMorePages;

  const {
    selectedImage,
    isSelecting,
    selectFromCamera,
    selectFromGallery,
    selectFromFiles,
    clearSelectedImage,
  } = useProfileImageSelection();

  const handleBackPress = useCallback(() => {
    goBack();
  }, []);

  const handleUploadBackPagePress = useCallback(() => {
    console.log('---->>>> handleUploadBackPagePress called');
    console.log('Bottom sheet ref:', documentUpdateBottomSheetRef.current);
    if (documentUpdateBottomSheetRef.current) {
      console.log('Expanding bottom sheet...');
      documentUpdateBottomSheetRef.current.expand();
    } else {
      console.log('Bottom sheet ref is null!');
    }
  }, [documentUpdateBottomSheetRef]);

  const handleFinishUploadPress = useCallback(async () => {
    if (capturedImages.length === 0) {
      Alert.alert(
        t('additionalDocumentPage.errorTitle'),
        t('additionalDocumentPage.noImagesError'),
      );
      return;
    }

    setIsProcessing(true);

    try {
      if (onFinishUpload) {
        await onFinishUpload(capturedImages);
      }

      Alert.alert(
        t('additionalDocumentPage.successTitle'),
        t('additionalDocumentPage.successMessage'),
        [
          {
            text: 'OK',
            onPress: () => {
              goBack();
            },
          },
        ],
      );
    } catch (error) {
      console.error('Error finishing upload:', error);
      Alert.alert(
        t('additionalDocumentPage.errorTitle'),
        t('additionalDocumentPage.errorMessage'),
        [{ text: 'OK' }],
      );
    } finally {
      setIsProcessing(false);
    }
  }, [capturedImages, onFinishUpload, t]);

  const handleCameraPress = useCallback(async () => {
    documentUpdateBottomSheetRef.current?.close();
    try {
      await selectFromCamera();
      if (selectedImage) {
        // Add the new image to the captured images array
        const newImages = [...capturedImages, selectedImage];
        setCapturedImages(newImages);

        // Navigate to DocumentReviewScreen for the new image
        navigate(routes.DOCUMENT_REVIEW_SCREEN, {
          capturedImage: selectedImage,
          documentType: documentType || 'Document',
          isBackPicture: true, // Mark this as a back picture capture
          onConfirm: (image: any) => {
            console.log('Additional page confirmed:', image);
            // The image is already added to capturedImages state
          },
          onRetake: () => {
            // Re-open camera for retake
            selectFromCamera();
          },
        });
      }
    } catch (error) {
      console.error('Error selecting from camera:', error);
    }
  }, [
    selectFromCamera,
    selectedImage,
    capturedImages,
    documentType,
    documentUpdateBottomSheetRef,
  ]);

  const handleGalleryPress = useCallback(async () => {
    documentUpdateBottomSheetRef.current?.close();
    try {
      await selectFromGallery();
      if (selectedImage) {
        // Add the new image to the captured images array
        const newImages = [...capturedImages, selectedImage];
        setCapturedImages(newImages);

        // Navigate to DocumentReviewScreen for the new image
        navigate(routes.DOCUMENT_REVIEW_SCREEN, {
          capturedImage: selectedImage,
          documentType: documentType || 'Document',
          isBackPicture: true, // Mark this as a back picture capture
          onConfirm: (image: any) => {
            console.log('Additional page confirmed:', image);
            // The image is already added to capturedImages state
          },
          onRetake: () => {
            // Re-open gallery for retake
            selectFromGallery();
          },
        });
      }
    } catch (error) {
      console.error('Error selecting from gallery:', error);
    }
  }, [
    selectFromGallery,
    selectedImage,
    capturedImages,
    documentType,
    documentUpdateBottomSheetRef,
  ]);

  const handleFilesPress = useCallback(async () => {
    documentUpdateBottomSheetRef.current?.close();
    try {
      await selectFromFiles();
      if (selectedImage) {
        // Add the new image to the captured images array
        const newImages = [...capturedImages, selectedImage];
        setCapturedImages(newImages);

        // Navigate to DocumentReviewScreen for the new image
        navigate(routes.DOCUMENT_REVIEW_SCREEN, {
          capturedImage: selectedImage,
          documentType: documentType || 'Document',
          isBackPicture: true, // Mark this as a back picture capture
          onConfirm: (image: any) => {
            console.log('Additional page confirmed:', image);
            // The image is already added to capturedImages state
          },
          onRetake: () => {
            // Re-open files for retake
            selectFromFiles();
          },
        });
      }
    } catch (error) {
      console.error('Error selecting from files:', error);
    }
  }, [
    selectFromFiles,
    selectedImage,
    capturedImages,
    documentType,
    documentUpdateBottomSheetRef,
  ]);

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
