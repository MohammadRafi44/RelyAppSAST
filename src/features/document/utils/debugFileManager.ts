import { Platform, Alert } from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { listDownloadedFiles, getDownloadDirectory } from './fileDownloadUtils';

/**
 * Debug utility to help find and manage downloaded files
 */
export const debugFileManager = {
  /**
   * Shows an alert with all downloaded files and their locations
   */
  showDownloadedFiles: async () => {
    try {
      const files = await listDownloadedFiles();
      const downloadDir = getDownloadDirectory();
      
      const fileList = files.length > 0 
        ? files.map((file, index) => `${index + 1}. ${file}`).join('\n')
        : 'No files found';
      
      Alert.alert(
        'Downloaded Files',
        `Directory: ${downloadDir}\n\nFiles:\n${fileList}`,
        [
          { text: 'OK' },
          { 
            text: 'Open Directory', 
            onPress: () => {
              if (Platform.OS === 'ios') {
                // For iOS, try to open the directory in Files app
                ReactNativeBlobUtil.ios.openDocument(downloadDir);
              }
            }
          }
        ]
      );
    } catch (error) {
      console.error('Error showing downloaded files:', error);
      Alert.alert('Error', 'Failed to list downloaded files');
    }
  },

  /**
   * Opens a specific file
   */
  openFile: async (fileName: string) => {
    try {
      const downloadDir = getDownloadDirectory();
      const filePath = `${downloadDir}/${fileName}`;
      
      // Check if file exists
      const exists = await ReactNativeBlobUtil.fs.exists(filePath);
      if (!exists) {
        Alert.alert('Error', `File not found: ${fileName}`);
        return;
      }

      // Open the file
      if (Platform.OS === 'ios') {
        await ReactNativeBlobUtil.ios.openDocument(filePath);
      } else {
        // For Android, you might want to use a different approach
        Alert.alert('Info', `File location: ${filePath}`);
      }
    } catch (error) {
      console.error('Error opening file:', error);
      Alert.alert('Error', 'Failed to open file');
    }
  },

  /**
   * Gets file info
   */
  getFileInfo: async (fileName: string) => {
    try {
      const downloadDir = getDownloadDirectory();
      const filePath = `${downloadDir}/${fileName}`;
      
      const stat = await ReactNativeBlobUtil.fs.stat(filePath);
      return {
        path: filePath,
        size: stat.size,
        lastModified: stat.lastModified,
        isFile: stat.type === 'file',
        isDirectory: stat.type === 'directory',
      };
    } catch (error) {
      console.error('Error getting file info:', error);
      return null;
    }
  }
};
