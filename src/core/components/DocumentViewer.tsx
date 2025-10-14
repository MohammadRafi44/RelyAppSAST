import React from 'react';
import { View, Image, StyleSheet, ActivityIndicator, Platform, Dimensions, TouchableOpacity } from 'react-native';
import Pdf from 'react-native-pdf';
// import { WebView } from 'react-native-webview';
import { ThemedText, ThemedView } from '@component';
import { useAppTheme } from '@core/hooks';
import Ionicons from 'react-native-vector-icons/Ionicons';

type FileType = 'pdf' | 'image' | 'document' | 'unsupported';

interface DocumentViewerProps {
  filePath: string;
  fileType: FileType;
  fileName: string;
  onError?: () => void;
  onLoadComplete?: () => void;
  onDownloadPress?: () => void; // download option for unsupported files
}

const { width, height } = Dimensions.get('window');

export const DocumentViewer: React.FC<DocumentViewerProps> = ({
  filePath,
  fileType,
  fileName,
  onError,
  onLoadComplete,
  onDownloadPress
}) => {
  const { colors } = useAppTheme();

  // PDF Viewer
  if (fileType === 'pdf') {
    return (
      <Pdf
        trustAllCerts={false}
        source={{
          uri: Platform.OS === 'android' ? `file://${filePath}` : filePath,
          cache: true,
        }}
        style={styles.viewer}
        onError={(error) => {
          console.log('❌ PDF error:', error);
          onError?.();
        }}
        onLoadComplete={(numberOfPages) => {
          console.log('✅ PDF loaded:', numberOfPages, 'pages');
          onLoadComplete?.();
        }}
        enablePaging={true}
        horizontal={false}
        fitPolicy={2}
        minScale={0.5}
        maxScale={3.0}
        scale={1.0}
        spacing={0}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
      />
    );
  }

  // Image Viewer
  if (fileType === 'image') {
    return (
      <View style={styles.imageContainer}>
        <Image
          source={{ 
            uri: Platform.OS === 'android' ? `file://${filePath}` : filePath 
          }}
          style={styles.image}
          resizeMode="contain"
          onError={(error) => {
            console.log('❌ Image error:', error);
            onError?.();
          }}
          onLoad={() => {
            console.log('✅ Image loaded');
            onLoadComplete?.();
          }}
        />
      </View>
    );
  }

   // Document Viewer (DOCX, DOC, XLS, XLSX, PPT, PPTX, TXT)
   if (fileType === 'document') {
    return (
      <ThemedView style={styles.documentContainer} overrideTheme>
        <Ionicons name="document-text" size={80} color={colors.ON_SURFACE_VARIANT} />
        
        <ThemedText style={styles.documentMessage}>
          📄 {fileName}
        </ThemedText>
        
        <ThemedText style={styles.documentSubMessage}>
          Preview not available for this file type
        </ThemedText>
        
        <ThemedText style={[styles.documentSubMessage, { marginTop: 10, marginBottom: 20 }]}>
          Word, Excel, and PowerPoint files cannot be previewed in-app.
        </ThemedText>

        {onDownloadPress && (
          <TouchableOpacity 
            style={styles.downloadButton} 
            onPress={onDownloadPress}
          >
            <Ionicons name="download-outline" size={20} color="#fff" />
            <ThemedText style={styles.downloadButtonText}>
              Download to View
            </ThemedText>
          </TouchableOpacity>
        )}
      </ThemedView>
    );
  }

  // Unsupported file type
  return (
    <ThemedView style={styles.unsupportedContainer} overrideTheme>
      <Ionicons name="alert-circle-outline" size={80} color={colors.ON_SURFACE_VARIANT} />
      <ThemedText style={styles.unsupportedText}>
        ⚠️ Unsupported file format
      </ThemedText>
      <ThemedText style={styles.fileName}>{fileName}</ThemedText>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  viewer: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  image: {
    width: width,
    height: height * 0.7,
  },
  documentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  documentMessage: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 10,
  },
  documentSubMessage: {
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.7,
  },
  unsupportedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  unsupportedText: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 10,
  },
  fileName: {
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.7,
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E91E8C',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  downloadButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});