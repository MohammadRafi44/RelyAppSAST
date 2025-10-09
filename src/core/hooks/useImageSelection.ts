import { useState, useCallback } from 'react';
import { Alert, Platform, Linking } from 'react-native';
import { useAppLocalization } from '@core/hooks';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import {
  launchCamera,
  launchImageLibrary,
  ImagePickerResponse,
  MediaType,
  PhotoQuality,
} from 'react-native-image-picker';
import { pick, types } from '@react-native-documents/picker';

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
}

export const useImageSelection = (): UseImageSelectionReturn => {
  const { t } = useAppLocalization();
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
        Alert.alert(
          t('permissions.camera.title', 'Camera Permission Required'),
          t(
            'permissions.camera.message',
            'Please enable camera permission in settings to take photos.',
          ),
          [
            { text: t('common.cancel', 'Cancel'), style: 'cancel' },
            {
              text: t('permissions.openSettings', 'Open Settings'),
              onPress: () => Linking.openSettings(),
            },
          ],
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
        console.log('iOS - Checking permission:', permission);
        const result = await check(permission);
        console.log('iOS - Permission check result:', result);

        if (result === RESULTS.GRANTED) {
          return true;
        }

        if (result === RESULTS.DENIED) {
          console.log('iOS - Requesting permission:', permission);
          const requestResult = await request(permission);
          console.log('iOS - Permission request result:', requestResult);
          return requestResult === RESULTS.GRANTED;
        }

        if (result === RESULTS.BLOCKED || result === RESULTS.UNAVAILABLE) {
          Alert.alert(
            t(
              'permissions.photoLibrary.title',
              'Photo Library Permission Required',
            ),
            t(
              'permissions.photoLibrary.message',
              'Please enable photo library permission in settings to select images.',
            ),
            [
              { text: t('common.cancel', 'Cancel'), style: 'cancel' },
              {
                text: t('permissions.openSettings', 'Open Settings'),
                onPress: () => Linking.openSettings(),
              },
            ],
          );
          return false;
        }

        return false;
      } else {
        // Android - Try READ_MEDIA_IMAGES first (Android 13+), then fallback to READ_EXTERNAL_STORAGE
        const permissions = [
          PERMISSIONS.ANDROID.READ_MEDIA_IMAGES,
          PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE,
        ];

        for (const permission of permissions) {
          try {
            console.log('Android - Checking permission:', permission);
            const result = await check(permission);
            console.log('Android - Permission check result:', result);

            if (result === RESULTS.GRANTED) {
              return true;
            }

            if (result === RESULTS.DENIED) {
              console.log('Android - Requesting permission:', permission);
              const requestResult = await request(permission);
              console.log(
                'Android - Permission request result:',
                requestResult,
              );
              if (requestResult === RESULTS.GRANTED) {
                return true;
              }
            }
          } catch (error) {
            console.log('Permission not available:', permission, error);
            continue; // Try next permission
          }
        }

        // If all permissions failed, show settings dialog
        Alert.alert(
          t(
            'permissions.photoLibrary.title',
            'Photo Library Permission Required',
          ),
          t(
            'permissions.photoLibrary.message',
            'Please enable photo library permission in settings to select images.',
          ),
          [
            { text: t('common.cancel', 'Cancel'), style: 'cancel' },
            {
              text: t('permissions.openSettings', 'Open Settings'),
              onPress: () => Linking.openSettings(),
            },
          ],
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
          console.log('User cancelled camera');
          return;
        }

        if (response.errorMessage) {
          console.error('Camera error:', response.errorMessage);
          Alert.alert(
            t('common.error', 'Error'),
            t(
              'profilePicture.cameraError',
              'Failed to take photo. Please try again.',
            ),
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
      console.error('Error selecting from camera:', error);
      setIsSelecting(false);
      Alert.alert(
        t('common.error', 'Error'),
        t(
          'profilePicture.cameraError',
          'Failed to take photo. Please try again.',
        ),
      );
    }
  }, [t]);

  const selectFromGallery = useCallback(async () => {
    try {
      setIsSelecting(true);
      console.log('selectFromGallery - Starting gallery selection');

      const hasPermission = await requestPhotoLibraryPermission();
      console.log('Gallery permission result:', hasPermission);

      if (!hasPermission) {
        console.log('Gallery permission denied');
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

      console.log('Launching image library with options:', options);

      // Add a small delay to ensure UI is ready
      setTimeout(() => {
        launchImageLibrary(options, (response: ImagePickerResponse) => {
          console.log('Gallery response:', response);
          setIsSelecting(false);

          if (response.didCancel) {
            console.log('User cancelled gallery selection');
            return;
          }

          if (response.errorMessage) {
            console.error('Gallery error:', response.errorMessage);
            Alert.alert(
              t('common.error', 'Error'),
              t(
                'profilePicture.galleryError',
                'Failed to select image from gallery. Please try again.',
              ),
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
      Alert.alert(
        t('common.error', 'Error'),
        t(
          'profilePicture.galleryError',
          'Failed to select image from gallery. Please try again.',
        ),
      );
    }
  }, [t]);

  const selectFromFiles = useCallback(async () => {
    try {
      setIsSelecting(true);
      console.log('selectFromFiles - Starting file selection');

      const options = {
        type: [types.images], // Only allow image files
        allowMultiSelection: false,
        copyTo: 'cachesDirectory', // Copy file to app's cache directory
      };

      console.log('Launching document picker with options:', options);

      const result = await pick(options);
      console.log('Document picker result:', result);

      if (result && result.length > 0) {
        const file = result[0];
        console.log('Selected file:', file);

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
        console.log('User cancelled file selection');
        return;
      }

      Alert.alert(
        t('common.error', 'Error'),
        t(
          'profilePicture.filesError',
          'Failed to select file. Please try again.',
        ),
      );
    }
  }, [t]);

  const selectFromDrive = useCallback(async () => {
    try {
      setIsSelecting(true);

      // For now, we'll simulate drive selection
      // In a real implementation, you would integrate with Google Drive API or similar
      Alert.alert(
        t('profilePicture.drive', 'Drive'),
        t(
          'profilePicture.driveNotImplemented',
          'Cloud storage functionality will be implemented with Google Drive API integration',
        ),
        [{ text: t('common.ok', 'OK') }],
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
      Alert.alert(
        t('common.error', 'Error'),
        t(
          'profilePicture.driveError',
          'Failed to select image from cloud storage. Please try again.',
        ),
      );
    }
  }, [t]);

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
