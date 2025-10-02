import { useAppTheme, useAppLocalization } from '@core/hooks';
import { goBack } from '@routes/navigation_handler';
import {
  documentDetailsData,
  getDocumentKey,
  DocumentData,
  CollectButton,
} from '../data/documentData';
import { createDocumentDetailsStyles } from '../presentation/styles';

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
  handleHelpPress: () => void;
  handleDownload: (fileName: string) => void;
  handleCollectButton: () => void;

  // State
  isDocumentNotFound: boolean;
  collectButton?: CollectButton;
}

export const useDocumentDetailsScreenLogic = ({
  route,
}: DocumentDetailsScreenLogicProps): DocumentDetailsScreenLogic => {
  const { colors } = useAppTheme();
  const { isRTL } = useAppLocalization();
  const styles = createDocumentDetailsStyles(colors, isRTL);

  // Get document type from route params or default to work permit
  const documentType = route?.params?.documentType || 'Work permit';
  const documentKey = getDocumentKey(documentType);
  const documentData = documentDetailsData[documentKey];

  // Check if document data is not found
  const isDocumentNotFound = !documentData;

  // Navigation handlers
  const handleBackPress = () => {
    console.log('Back pressed');
    goBack();
  };

  const handleHelpPress = () => {
    console.log('Help pressed');
    // TODO: Implement help functionality
  };

  // File download handler
  const handleDownload = (fileName: string) => {
    console.log(`Download ${fileName}`);
    // TODO: Implement actual download functionality
    // This could include:
    // - Opening file viewer
    // - Downloading to device storage
    // - Sharing the file
    // - Analytics tracking
  };

  // Collect button handler
  const handleCollectButton = () => {
    console.log(`Collect button pressed for ${documentType}`);
    // TODO: Implement collect functionality based on action type
    // This could include:
    // - Navigate to collection center
    // - Show collection instructions
    // - Schedule appointment
    // - Request document renewal
    // - Update document status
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
    handleHelpPress,
    handleDownload,
    handleCollectButton,

    // State
    isDocumentNotFound,
    collectButton: documentData?.collectButton,
  };
};
