/**
 * Document Download Example
 *
 * This component demonstrates how to extract RecordId and AttachmentId
 * from the API response and download document attachments.
 */

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useDocumentDetailsScreenLogic } from '../hooks/useDocumentDetailsScreenLogic';
import { DocumentType } from '../enums';

export const DocumentDownloadExample: React.FC = () => {
  const [downloadResults, setDownloadResults] = useState<any[]>([]);
  const [isDownloading, setIsDownloading] = useState(false);

  const {
    fetchEmployeeRecord,
    downloadDocument,
    employeeRecord,
    documentIds,
    isApiLoading,
    apiError,
    isDownloading: isDownloadingFromHook,
    downloadError,
  } = useDocumentDetailsScreenLogic({
    autoFetch: false, // ✅ Disable auto-fetch for manual testing
  });

  const addDownloadResult = (result: any) => {
    setDownloadResults(prev => [
      ...prev,
      {
        ...result,
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
  };

  const testFetchAndDownload = async () => {
    setIsDownloading(true);

    try {
      // Step 1: Fetch employee record
      console.log('🔄 Step 1: Fetching employee record...');
      addDownloadResult({
        step: 'fetch',
        status: 'loading',
        message: 'Fetching employee record...',
      });

      const recordResult = await fetchEmployeeRecord(
        '90007690',
        DocumentType.PASSPORT,
      );

      addDownloadResult({
        step: 'fetch',
        status: 'success',
        message: '✅ Employee record fetched successfully',
        data: recordResult,
      });

      // Step 2: Extract document IDs
      console.log('🔄 Step 2: Extracting document IDs...');
      addDownloadResult({
        step: 'extract',
        status: 'loading',
        message: 'Extracting document IDs...',
      });

      if (documentIds.length === 0) {
        throw new Error('No document IDs found in the response');
      }

      addDownloadResult({
        step: 'extract',
        status: 'success',
        message: `✅ Found ${documentIds.length} document(s)`,
        data: documentIds,
      });

      // Step 3: Download first document
      const firstDocument = documentIds[0];
      console.log('🔄 Step 3: Downloading document...', firstDocument);

      addDownloadResult({
        step: 'download',
        status: 'loading',
        message: `Downloading document: ${firstDocument.recordNumber}`,
        data: firstDocument,
      });

      const downloadResult = await downloadDocument(
        firstDocument.recordId,
        firstDocument.attachmentId,
      );

      addDownloadResult({
        step: 'download',
        status: 'success',
        message: '✅ Document downloaded successfully',
        data: downloadResult,
      });

      Alert.alert('Success', 'Document downloaded successfully!');
    } catch (error: any) {
      console.error('❌ Download process failed:', error);

      addDownloadResult({
        step: 'error',
        status: 'error',
        message: `❌ ${error.message}`,
        error: error,
      });

      Alert.alert('Error', `Download failed: ${error.message}`);
    } finally {
      setIsDownloading(false);
    }
  };

  const downloadSpecificDocument = async (documentId: any) => {
    try {
      console.log('📥 Downloading specific document:', documentId);

      const result = await downloadDocument(
        documentId.recordId,
        documentId.attachmentId,
      );

      addDownloadResult({
        step: 'download',
        status: 'success',
        message: `✅ Downloaded: ${documentId.recordNumber}`,
        data: result,
      });

      Alert.alert('Success', `Document ${documentId.recordNumber} downloaded!`);
    } catch (error: any) {
      console.error('❌ Download failed:', error);

      addDownloadResult({
        step: 'download',
        status: 'error',
        message: `❌ Failed to download ${documentId.recordNumber}`,
        error: error.message,
      });

      Alert.alert('Error', `Download failed: ${error.message}`);
    }
  };

  const clearResults = () => {
    setDownloadResults([]);
  };

  return (
    <View style={{ padding: 20, gap: 15 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
        Document Download Test
      </Text>

      {/* Test Buttons */}
      <View style={{ gap: 10 }}>
        <TouchableOpacity
          style={{
            backgroundColor: '#007AFF',
            padding: 15,
            borderRadius: 8,
            alignItems: 'center',
          }}
          onPress={testFetchAndDownload}
          disabled={isDownloading || isApiLoading}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>
            {isDownloading || isApiLoading
              ? 'Processing...'
              : 'Test Complete Flow'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            backgroundColor: '#FF3B30',
            padding: 15,
            borderRadius: 8,
            alignItems: 'center',
          }}
          onPress={clearResults}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>
            Clear Results
          </Text>
        </TouchableOpacity>
      </View>

      {/* Current Status */}
      <View
        style={{ backgroundColor: '#f0f0f0', padding: 15, borderRadius: 8 }}
      >
        <Text style={{ fontWeight: 'bold', marginBottom: 5 }}>
          Current Status:
        </Text>
        <Text>API Loading: {isApiLoading ? 'Yes' : 'No'}</Text>
        <Text>Download Loading: {isDownloadingFromHook ? 'Yes' : 'No'}</Text>
        <Text>API Error: {apiError ? 'Yes' : 'No'}</Text>
        <Text>Download Error: {downloadError ? 'Yes' : 'No'}</Text>
        <Text>Document IDs Found: {documentIds.length}</Text>
      </View>

      {/* Document IDs */}
      {documentIds.length > 0 && (
        <View
          style={{ backgroundColor: '#e8f5e8', padding: 15, borderRadius: 8 }}
        >
          <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>
            Available Documents ({documentIds.length}):
          </Text>
          {documentIds.map((doc, index) => (
            <View
              key={index}
              style={{
                marginBottom: 10,
                padding: 10,
                backgroundColor: '#f9f9f9',
                borderRadius: 5,
              }}
            >
              <Text style={{ fontWeight: 'bold' }}>{doc.recordNumber}</Text>
              <Text style={{ fontSize: 12, color: 'gray' }}>
                Name: {doc.fullName}
              </Text>
              <Text style={{ fontSize: 12, color: 'gray' }}>
                Valid: {doc.validFrom} - {doc.validTo}
              </Text>
              <Text style={{ fontSize: 12, color: 'gray' }}>
                Country: {doc.issuingCountry}
              </Text>
              <Text style={{ fontSize: 12, color: 'blue' }}>
                Record ID: {doc.recordId}
              </Text>
              <Text style={{ fontSize: 12, color: 'blue' }}>
                Attachment ID: {doc.attachmentId}
              </Text>

              <TouchableOpacity
                style={{
                  backgroundColor: '#34C759',
                  padding: 8,
                  borderRadius: 5,
                  marginTop: 5,
                  alignItems: 'center',
                }}
                onPress={() => downloadSpecificDocument(doc)}
                disabled={isDownloadingFromHook}
              >
                <Text
                  style={{ color: 'white', fontSize: 12, fontWeight: 'bold' }}
                >
                  {isDownloadingFromHook
                    ? 'Downloading...'
                    : 'Download This Document'}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      {/* Download Results */}
      <View>
        <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>
          Process Results ({downloadResults.length}):
        </Text>
        <ScrollView style={{ maxHeight: 300, backgroundColor: '#f9f9f9' }}>
          {downloadResults.map((result, index) => (
            <View
              key={index}
              style={{
                padding: 10,
                marginBottom: 5,
                backgroundColor:
                  result.status === 'success'
                    ? '#e8f5e8'
                    : result.status === 'error'
                    ? '#ffebee'
                    : '#f0f0f0',
                borderRadius: 5,
              }}
            >
              <Text style={{ fontWeight: 'bold' }}>
                {result.status === 'success'
                  ? '✅'
                  : result.status === 'error'
                  ? '❌'
                  : '🔄'}{' '}
                {result.message}
              </Text>
              <Text style={{ fontSize: 12, color: 'gray' }}>
                {result.timestamp} - Step: {result.step}
              </Text>
              {result.data && (
                <Text style={{ fontSize: 10, color: 'blue', marginTop: 5 }}>
                  Data: {JSON.stringify(result.data, null, 2).substring(0, 100)}
                  ...
                </Text>
              )}
            </View>
          ))}
        </ScrollView>
      </View>

      {/* API Response */}
      {employeeRecord && (
        <View
          style={{ backgroundColor: '#e8f5e8', padding: 15, borderRadius: 8 }}
        >
          <Text style={{ fontWeight: 'bold', marginBottom: 5 }}>
            API Response:
          </Text>
          <ScrollView style={{ maxHeight: 200 }}>
            <Text style={{ fontSize: 12 }}>
              {JSON.stringify(employeeRecord, null, 2)}
            </Text>
          </ScrollView>
        </View>
      )}
    </View>
  );
};
