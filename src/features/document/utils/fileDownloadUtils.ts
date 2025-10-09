import ReactNativeBlobUtil from 'react-native-blob-util';
import { Platform, Alert, Linking } from 'react-native';

interface DownloadResult {
  success: boolean;
  data: Blob;
  contentType: string;
  fileName: string;
}

/**
 * Handles downloading a file from a blob response
 * @param downloadResult - The result from the download API call
 * @param customFileName - Optional custom file name
 * @returns Promise<boolean> - Success status
 */
export const handleFileDownload = async (
  downloadResult: DownloadResult,
  customFileName?: string,
): Promise<boolean> => {
  try {
    console.log('📁 Starting file download:', {
      fileName: downloadResult.fileName,
      contentType: downloadResult.contentType,
      blobSize: downloadResult.data.size,
    });

    // Generate file name
    const fileName = customFileName || downloadResult.fileName || 'document.pdf';
    
    // Create file path based on platform
    let filePath: string;
    let downloadsPath: string;

    if (Platform.OS === 'android') {
      // For Android, try external storage Downloads folder first, fallback to app directory
      try {
        downloadsPath = '/storage/emulated/0/Download';
        filePath = `${downloadsPath}/${fileName}`;
        
        // Check if external storage is available
        const externalStorageAvailable = await ReactNativeBlobUtil.fs.exists('/storage/emulated/0');
        if (!externalStorageAvailable) {
          throw new Error('External storage not available');
        }
      } catch (error) {
        console.log('⚠️ External storage not available, using app directory:', error);
        // Fallback to app's external files directory
        downloadsPath = ReactNativeBlobUtil.fs.dirs.DocumentDir;
        filePath = `${downloadsPath}/${fileName}`;
      }
    } else {
      // For iOS, use Documents directory for better accessibility
      downloadsPath = ReactNativeBlobUtil.fs.dirs.DocumentDir;
      filePath = `${downloadsPath}/${fileName}`;
    }

    // Convert blob to base64 for React Native Blob Util
    const base64Data = await blobToBase64(downloadResult.data);
    
    // Write file to device
    await ReactNativeBlobUtil.fs.writeFile(filePath, base64Data, 'base64');

    console.log('✅ File saved successfully:', filePath);

    // Platform-specific handling
    if (Platform.OS === 'android') {
      // For Android, try to add to download manager for better file management
      try {
        // First, ensure the file exists
        const fileExists = await ReactNativeBlobUtil.fs.exists(filePath);
        if (fileExists) {
          await ReactNativeBlobUtil.MediaCollection.copyToMediaStore({
            name: fileName,
            parentFolder: 'Download',
            mimeType: downloadResult.contentType || 'application/pdf',
          }, 'file' as any, filePath);
          console.log('✅ File added to Android download manager');
        } else {
          console.log('⚠️ File does not exist at expected path:', filePath);
        }
      } catch (error) {
        console.log('⚠️ Could not add to download manager, but file is saved:', error);
        // File is still saved, just not in download manager
      }
    } else {
      // For iOS, file is saved to Documents directory
      console.log('✅ File saved to iOS Documents directory');
    }

    return true;
  } catch (error) {
    console.error('❌ File download error:', error);
    return false;
  }
};

/**
 * Converts a Blob to base64 string
 * @param blob - The blob to convert
 * @returns Promise<string> - Base64 string
 */
const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      // Remove data URL prefix to get just the base64 string
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

/**
 * Opens a file for preview (for PDFs and other viewable documents)
 * @param downloadResult - The result from the download API call
 * @param customFileName - Optional custom file name
 * @returns Promise<boolean> - Success status
 */
export const handleFilePreview = async (
  downloadResult: DownloadResult,
  customFileName?: string,
): Promise<boolean> => {
  try {
    console.log('👁️ Starting file preview:', {
      fileName: downloadResult.fileName,
      contentType: downloadResult.contentType,
    });

    // Generate file name
    const fileName = customFileName || downloadResult.fileName || 'document.pdf';
    
    // Create temporary file path for preview
    const tempPath = `${ReactNativeBlobUtil.fs.dirs.CacheDir}/${fileName}`;

    // Convert blob to base64 for React Native Blob Util
    const base64Data = await blobToBase64(downloadResult.data);
    
    // Write file to cache
    await ReactNativeBlobUtil.fs.writeFile(tempPath, base64Data, 'base64');

    console.log('✅ Preview file saved:', tempPath);

    // Open file with default app
    await ReactNativeBlobUtil.ios.openDocument(tempPath);

    return true;
  } catch (error) {
    console.error('❌ File preview error:', error);
    return false;
  }
};

/**
 * Lists all downloaded files in the documents directory (iOS) or downloads directory (Android)
 * @returns Promise<string[]> - Array of file paths
 */
export const listDownloadedFiles = async (): Promise<string[]> => {
  try {
    const directory = Platform.OS === 'android' 
      ? '/storage/emulated/0/Download'
      : ReactNativeBlobUtil.fs.dirs.DocumentDir;
    
    const files = await ReactNativeBlobUtil.fs.ls(directory);
    console.log('📁 Downloaded files:', files);
    return files;
  } catch (error) {
    console.error('❌ Error listing files:', error);
    return [];
  }
};

/**
 * Gets the file path for downloaded files based on platform
 * @returns string - The directory path where files are stored
 */
export const getDownloadDirectory = (): string => {
  if (Platform.OS === 'android') {
    // For Android, prefer external storage, but fallback to app directory
    try {
      // This is a synchronous check, so we'll return the preferred path
      // The actual fallback logic is handled in handleFileDownload
      return '/storage/emulated/0/Download';
    } catch {
      return ReactNativeBlobUtil.fs.dirs.DocumentDir;
    }
  } else {
    // For iOS, use Documents directory
    return ReactNativeBlobUtil.fs.dirs.DocumentDir;
  }
};
