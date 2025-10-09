import { useCallback, useState } from 'react';
import { Alert } from 'react-native';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { goBack, navigate } from '@routes/navigation_handler';
import routes from '@routes/routes';
import { createDocumentReviewStyles } from '../presentation/styles';
import { ColorScheme } from '@visuals/colors';

interface DocumentReviewScreenLogicProps {
  route?: {
    params?: {
      capturedImage?: {
        uri: string;
        name?: string;
        type?: string;
        size?: number;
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

  const capturedImage = route?.params?.capturedImage;
  const documentType = route?.params?.documentType;
  const onConfirm = route?.params?.onConfirm;
  const onRetake = route?.params?.onRetake;
  const isBackPicture = route?.params?.isBackPicture;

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
      } else {
        // If this is initial document capture, go to AdditionalDocumentPageScreen
        navigate(routes.ADDITIONAL_DOCUMENT_PAGE_SCREEN, {
          capturedImages: [capturedImage],
          documentType: documentType,
          onFinishUpload: (images: any[]) => {
            console.log('All document pages uploaded:', images);
            // Handle the final upload logic here
          },
          onAddMorePages: () => {
            console.log('Add more pages requested');
            // Handle adding more pages logic here
          },
        });
      }
    } catch (error) {
      console.error('Error confirming document:', error);
      Alert.alert(
        t('documentReview.errorTitle'),
        t('documentReview.errorMessage'),
        [{ text: 'OK' }],
      );
    } finally {
      setIsProcessing(false);
    }
  }, [capturedImage, onConfirm, t]);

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
