import { useState, useCallback } from 'react';
import { Platform } from 'react-native';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import {
  launchCamera,
  launchImageLibrary,
  ImagePickerResponse,
  MediaType,
  PhotoQuality,
} from 'react-native-image-picker';
import { pick, types } from '@react-native-documents/picker';
import { handleApiError } from '@core/utils/errorHandler';

interface ImageSelectionResult {
  uri: string;
  type: string;
  name: string;
  size?: number;
  base64?: string; // Base64 encoded image data
}

interface UseImageSelectionReturn {
  selectedImage: ImageSelectionResult | null;
  isSelecting: boolean;
  selectFromCamera: () => Promise<void>;
  selectFromGallery: () => Promise<void>;
  selectFromFiles: () => Promise<void>;
  selectFromDrive: () => Promise<void>;
  clearSelectedImage: () => void;
  fileTypes?: string[];
}

export const useImageSelection = (
  fileTypes: string[] = [types.images],
): UseImageSelectionReturn => {
  const [selectedImage, setSelectedImage] =
    useState<ImageSelectionResult | null>(null);
  const [isSelecting, setIsSelecting] = useState(false);

  const clearSelectedImage = useCallback(() => {
    setSelectedImage(null);
  }, []);

  const requestCameraPermission = async (): Promise<boolean> => {
    try {
      const permission =
        Platform.OS === 'ios'
          ? PERMISSIONS.IOS.CAMERA
          : PERMISSIONS.ANDROID.CAMERA;

      const result = await check(permission);

      if (result === RESULTS.GRANTED) {
        return true;
      }

      if (result === RESULTS.DENIED) {
        const requestResult = await request(permission);
        return requestResult === RESULTS.GRANTED;
      }

      if (result === RESULTS.BLOCKED || result === RESULTS.UNAVAILABLE) {
        handleApiError(
          { message: 'Camera permission blocked' },
          'Camera permission is required. Please enable it in settings to take photos.',
        );
        return false;
      }

      return false;
    } catch (error) {
      console.error('Error requesting camera permission:', error);
      return false;
    }
  };

  const requestPhotoLibraryPermission = async (): Promise<boolean> => {
    try {
      if (Platform.OS === 'ios') {
        const permission = PERMISSIONS.IOS.PHOTO_LIBRARY;
        const result = await check(permission);

        if (result === RESULTS.GRANTED) {
          return true;
        }

        if (result === RESULTS.DENIED) {
          const requestResult = await request(permission);
          return requestResult === RESULTS.GRANTED;
        }

        if (result === RESULTS.BLOCKED || result === RESULTS.UNAVAILABLE) {
          handleApiError(
            { message: 'Photo library permission blocked' },
            'Photo library permission is required. Please enable it in settings to select images.',
          );
          return false;
        }

        return false;
      } else {
        // Android - Try READ_MEDIA_IMAGES first (Android 13+), then fallback to READ_EXTERNAL_STORAGE
        const permissions = [
          PERMISSIONS.ANDROID.READ_MEDIA_IMAGES,
          PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE,
          PERMISSIONS.ANDROID.WRITE_EXTERNAL_STORAGE,
        ];

        for (const permission of permissions) {
          try {
            const result = await check(permission);

            if (result === RESULTS.GRANTED) {
              return true;
            }

            if (result === RESULTS.DENIED) {
              const requestResult = await request(permission);

              if (requestResult === RESULTS.GRANTED) {
                return true;
              }
            }
          } catch (error) {
            continue; // Try next permission
          }
        }

        // If all permissions failed, show error
        handleApiError(
          { message: 'Photo library permission blocked' },
          'Photo library permission is required. Please enable it in settings to select images.',
        );
        return false;
      }
    } catch (error) {
      console.error('Error requesting photo library permission:', error);
      return false;
    }
  };

  const selectFromCamera = useCallback(async () => {
    try {
      setIsSelecting(true);

      const hasPermission = await requestCameraPermission();
      if (!hasPermission) {
        setIsSelecting(false);
        return;
      }

      const options = {
        mediaType: 'photo' as MediaType,
        quality: 0.8 as PhotoQuality,
        maxWidth: 800,
        maxHeight: 800,
        includeBase64: true,
        saveToPhotos: true,
      };

      launchCamera(options, (response: ImagePickerResponse) => {
        setIsSelecting(false);

        if (response.didCancel) {
          return;
        }

        if (response.errorMessage) {
          handleApiError(
            { message: 'Camera error' },
            'Failed to take photo. Please try again.',
          );
          return;
        }

        if (response.assets && response.assets.length > 0) {
          const asset = response.assets[0];
          if (asset.uri) {
            setSelectedImage({
              uri: asset.uri,
              type: asset.type || 'image/jpeg',
              name: asset.fileName || 'camera_photo.jpg',
              size: asset.fileSize,
              base64: asset.base64,
            });
          }
        }
      });
    } catch (error) {
      setIsSelecting(false);
      handleApiError(
        { message: 'Camera error' },
        'Failed to take photo. Please try again.',
      );
    }
  }, []);

  const selectFromGallery = useCallback(async () => {
    try {
      setIsSelecting(true);

      const hasPermission = await requestPhotoLibraryPermission();

      if (!hasPermission) {
        setIsSelecting(false);
        return;
      }

      const options = {
        mediaType: 'photo' as MediaType,
        quality: 0.8 as PhotoQuality,
        maxWidth: 800,
        maxHeight: 800,
        includeBase64: true,
        selectionLimit: 1,
      };

      // Add a small delay to ensure UI is ready
      setTimeout(() => {
        launchImageLibrary(options, (response: ImagePickerResponse) => {
          setIsSelecting(false);

          if (response.didCancel) {
            return;
          }

          if (response.errorMessage) {
            handleApiError(
              { message: 'Gallery error' },
              'Failed to select image from gallery. Please try again.',
            );
            return;
          }

          if (response.assets && response.assets.length > 0) {
            const asset = response.assets[0];
            if (asset.uri) {
              setSelectedImage({
                uri: asset.uri,
                type: asset.type || 'image/jpeg',
                name: asset.fileName || 'gallery_image.jpg',
                size: asset.fileSize,
                base64: asset.base64,
              });
            }
          }
        });
      }, 100);
    } catch (error) {
      console.error('Error selecting from gallery:', error);
      setIsSelecting(false);
    }
  }, []);

  const selectFromFiles = useCallback(async () => {
    try {
      setIsSelecting(true);

      const options = {
        type: fileTypes,
        allowMultiSelection: false,
        copyTo: 'cachesDirectory', // Copy file to app's cache directory
      };

      const result = await pick(options);

      if (result && result.length > 0) {
        const file = result[0];
        const isImage = file.type?.startsWith('image/');
        const isPDF = file.type === 'application/pdf';

        if (!isImage && !isPDF) {
          handleApiError(
            { message: 'Unsupported file type' },
            'Only images (JPG, PNG) and PDF files are allowed.',
          );
          setIsSelecting(false);
          return;
        }
        // Convert file to base64
        try {
          const response = await fetch(file.uri);
          const blob = await response.blob();
          const reader = new FileReader();

          reader.onloadend = () => {
            const base64Data = reader.result as string;
            const base64Content = base64Data.split(',')[1]; // Remove data:image/jpeg;base64, prefix

            setSelectedImage({
              uri: file.uri,
              type: file.type || 'image/jpeg',
              name: file.name || 'selected_file.jpg',
              size: file.size || undefined,
              base64: base64Content,
            });
            setIsSelecting(false);
          };

          reader.readAsDataURL(blob);
        } catch (error) {
          console.error('Error converting file to base64:', error);
          setIsSelecting(false);
        }
      } else {
        setIsSelecting(false);
      }
    } catch (error: any) {
      console.error('Error selecting from files:', error);
      setIsSelecting(false);

      // Check if user cancelled
      if (error && error.message === 'user canceled the document picker') {
        return;
      }

      handleApiError(
        { message: 'File selection error' },
        'Failed to select file. Please try again.',
      );
    }
  }, []);

  const selectFromDrive = useCallback(async () => {
    try {
      setIsSelecting(true);

      // For now, we'll simulate drive selection
      // In a real implementation, you would integrate with Google Drive API or similar
      handleApiError(
        { message: 'Drive not implemented' },
        'Cloud storage functionality will be implemented with Google Drive API integration',
      );

      // Simulate drive selection for demo
      setTimeout(() => {
        setSelectedImage({
          uri: 'https://via.placeholder.com/200x200/FC9505/FFFFFF?text=Drive',
          type: 'image/jpeg',
          name: 'drive_image.jpg',
          size: 3072,
        });
        setIsSelecting(false);
      }, 1000);
    } catch (error) {
      console.error('Error selecting from drive:', error);
      setIsSelecting(false);
      handleApiError(
        { message: 'Drive error' },
        'Failed to select image from cloud storage. Please try again.',
      );
    }
  }, []);

  return {
    selectedImage,
    isSelecting,
    selectFromCamera,
    selectFromGallery,
    selectFromFiles,
    selectFromDrive,
    clearSelectedImage,
  };
};
