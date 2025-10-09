import { handleFileDownload, handleFilePreview } from '../fileDownloadUtils';

// Mock ReactNativeBlobUtil
jest.mock('react-native-blob-util', () => ({
  fs: {
    dirs: {
      DocumentDir: '/mock/document/dir',
      CacheDir: '/mock/cache/dir',
    },
    writeFile: jest.fn().mockResolvedValue(undefined),
  },
  MediaCollection: {
    copyToMediaStore: jest.fn().mockResolvedValue(undefined),
  },
  ios: {
    openDocument: jest.fn().mockResolvedValue(undefined),
  },
}));

// Mock Platform
jest.mock('react-native', () => ({
  Platform: {
    OS: 'android',
  },
}));

describe('fileDownloadUtils', () => {
  // Provide the required 'lastModified' property for BlobOptions to fix the type error
  const mockBlob = new Blob(['test content'], { type: 'application/pdf', lastModified: Date.now() });
  const mockDownloadResult = {
    success: true,
    data: mockBlob,
    contentType: 'application/pdf',
    fileName: 'test.pdf',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('handleFileDownload', () => {
    it('should handle file download successfully', async () => {
      const result = await handleFileDownload(mockDownloadResult, 'custom_name.pdf');
      
      expect(result).toBe(true);
    });

    it('should handle file download with default filename', async () => {
      const result = await handleFileDownload(mockDownloadResult);
      
      expect(result).toBe(true);
    });
  });

  describe('handleFilePreview', () => {
    it('should handle file preview successfully', async () => {
      const result = await handleFilePreview(mockDownloadResult, 'preview.pdf');
      
      expect(result).toBe(true);
    });
  });
});
