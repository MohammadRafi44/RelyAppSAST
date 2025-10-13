import { useCallback, useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { goBack, navigate } from '@routes/navigation_handler';
import routes from '@routes/routes';
import { createDocumentReviewStyles } from '../presentation/styles';
import { ColorScheme } from '@visuals/colors';
import { useDocumentState } from './useDocumentState';
import {
  CapturedImage,
  getAttachmentIdForPosition,
} from '../utils/recordUtils';
import { handleApiError, handleApiSuccess } from '@core/utils/errorHandler';

interface DocumentReviewScreenLogicProps {
  route?: {
    params?: {
      capturedImage?: {
        uri: string;
        name?: string;
        type?: string;
        size?: number;
        base64?: string;
      };
      documentType?: string;
      onConfirm?: (image: any) => void;
      onRetake?: () => void;
      isBackPicture?: boolean; // New parameter to distinguish back picture capture
    };
  };
}

interface DocumentReviewScreenLogic {
  styles: ReturnType<typeof createDocumentReviewStyles>;
  colors: ColorScheme;
  capturedImage?: {
    uri: string;
    name?: string;
    type?: string;
    size?: number;
  };
  documentType?: string;
  isProcessing: boolean;

  // Handlers
  handleBackPress: () => void;
  handleConfirmPress: () => void;
  handleRetakePress: () => void;
}

export const useDocumentReviewScreenLogic = ({
  route,
}: DocumentReviewScreenLogicProps): DocumentReviewScreenLogic => {
  const { colors } = useAppTheme();
  const { isRTL, t } = useAppLocalization();
  const styles = createDocumentReviewStyles(colors, isRTL);

  const [isProcessing, setIsProcessing] = useState(false);

  // Get document state
  const { currentRecord: recordData, addImage } = useDocumentState();

  const capturedImage = route?.params?.capturedImage;
  const documentType = route?.params?.documentType;
  const onConfirm = route?.params?.onConfirm;
  const onRetake = route?.params?.onRetake;
  const isBackPicture = route?.params?.isBackPicture;

  // Get attachmentId from Redux state using utility function
  const getAttachmentId = useCallback(() => {
    if (!recordData) return null;

    const position = isBackPicture ? 'back' : 'front';
    return getAttachmentIdForPosition(recordData, position);
  }, [recordData, isBackPicture]);

  // Process and save captured image to state when component mounts
  useEffect(() => {
    if (capturedImage) {
      try {
        // Ensure proper file extension and MIME type
        const fileName = capturedImage.name || `document_${Date.now()}.jpg`;
        const mimeType = capturedImage.type || 'image/jpeg';

        const capturedImageData: CapturedImage = {
          uri: capturedImage.uri,
          base64: (capturedImage as any).base64 || '', // Type assertion for base64
          fileName: fileName.endsWith('.jpg') ? fileName : `${fileName}.jpg`,
          fileSize: capturedImage.size || 0,
          mimeType: mimeType.includes('image/') ? mimeType : 'image/jpeg',
        };

        addImage(capturedImageData);
      } catch (error: any) {
        handleApiError(error, 'Failed to process captured image');
      }
    }
  }, [capturedImage, addImage, getAttachmentId]);

  const handleBackPress = useCallback(() => {
    goBack();
  }, []);

  const handleConfirmPress = useCallback(async () => {
    if (!capturedImage) {
      Alert.alert(
        t('documentReview.errorTitle'),
        t('documentReview.noImageError'),
      );
      return;
    }

    setIsProcessing(true);

    try {
      // Call the onConfirm callback if provided
      if (onConfirm) {
        await onConfirm(capturedImage);
      }

      // Navigate based on context
      if (isBackPicture) {
        // If this is a back picture from AdditionalDocumentPageScreen, go to DOCUMENT_FORM
        navigate(routes.DOCUMENT_FORM, {
          capturedImages: [capturedImage],
          documentType: documentType,
        });
        handleApiSuccess('Back page captured successfully');
      } else {
        // If this is initial document capture, go to AdditionalDocumentPageScreen
        navigate(routes.ADDITIONAL_DOCUMENT_PAGE_SCREEN, {
          capturedImages: [capturedImage],
          documentType: documentType,
          onFinishUpload: (images: any[]) => {
            console.log('All document pages uploaded:', images);
            handleApiSuccess('All document pages uploaded successfully');
          },
          onAddMorePages: () => {
            console.log('Add more pages requested');
            // Handle adding more pages logic here
          },
        });
        handleApiSuccess('Front page captured successfully');
      }
    } catch (error: any) {
      console.error('Error confirming document:', error);
      handleApiError(error, 'Failed to confirm document. Please try again.');
      Alert.alert(
        t('documentReview.errorTitle'),
        t('documentReview.errorMessage'),
        [{ text: 'OK' }],
      );
    } finally {
      setIsProcessing(false);
    }
  }, [capturedImage, onConfirm, t, isBackPicture, documentType]);

  const handleRetakePress = useCallback(() => {
    if (onRetake) {
      onRetake();
    } else {
      // Default behavior - go back to previous screen
      goBack();
    }
  }, [onRetake]);

  return {
    styles,
    colors,
    capturedImage,
    documentType,
    isProcessing,

    // Handlers
    handleBackPress,
    handleConfirmPress,
    handleRetakePress,
  };
};
