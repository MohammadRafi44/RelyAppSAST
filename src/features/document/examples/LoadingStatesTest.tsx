/**
 * Loading States Test
 *
 * This component demonstrates the loading states in DocumentDetailsScreen
 * including the activity loader screen and download loading indicators.
 */

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useDocumentDetailsScreenLogic } from '../hooks/useDocumentDetailsScreenLogic';
import { DocumentType } from '../enums';

export const LoadingStatesTest: React.FC = () => {
  const [testResults, setTestResults] = useState<any[]>([]);

  const {
    fetchEmployeeRecord,
    downloadDocument,
    employeeRecord,
    documentIds,
    isApiLoading,
    isDownloading,
    apiError,
    downloadError,
  } = useDocumentDetailsScreenLogic({
    autoFetch: false, // ✅ Disable auto-fetch for manual testing
  });

  const addTestResult = (result: any) => {
    setTestResults(prev => [
      ...prev,
      {
        ...result,
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
  };

  const testLoadingStates = async () => {
    try {
      addTestResult({
        type: 'info',
        message: '🧪 Testing loading states...',
      });

      // Test API loading state
      addTestResult({
        type: 'loading',
        message: '📡 Fetching employee record (should show activity loader)...',
      });

      const result = await fetchEmployeeRecord(
        '90007690',
        DocumentType.PASSPORT,
      );

      addTestResult({
        type: 'success',
        message: '✅ API loading completed',
        data: result,
      });

      // Test download loading state
      if (documentIds.length > 0) {
        const firstDocument = documentIds[0];
        addTestResult({
          type: 'loading',
          message: '📥 Testing download loading state...',
        });

        await downloadDocument(
          firstDocument.recordId,
          firstDocument.attachmentId,
        );

        addTestResult({
          type: 'success',
          message: '✅ Download loading completed',
        });
      }
    } catch (error: any) {
      addTestResult({
        type: 'error',
        message: `❌ Test failed: ${error.message}`,
        error: error,
      });
    }
  };

  const testDownloadLoading = async (doc: any) => {
    try {
      addTestResult({
        type: 'loading',
        message: `📥 Downloading ${doc.recordNumber} (should show loading indicator)...`,
      });

      const result = await downloadDocument(doc.recordId, doc.attachmentId);

      addTestResult({
        type: 'success',
        message: `✅ Download completed: ${doc.recordNumber}`,
        data: result,
      });
    } catch (error: any) {
      addTestResult({
        type: 'error',
        message: `❌ Download failed: ${error.message}`,
        error: error.message,
      });
    }
  };

  const clearResults = () => {
    setTestResults([]);
  };

  return (
    <View style={{ padding: 20, gap: 15 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
        Loading States Test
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
          onPress={testLoadingStates}
          disabled={isApiLoading || isDownloading}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>
            {isApiLoading || isDownloading
              ? 'Testing...'
              : 'Test Loading States'}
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
        <Text>
          API Loading: {isApiLoading ? 'Yes (Activity Loader)' : 'No'}
        </Text>
        <Text>
          Download Loading: {isDownloading ? 'Yes (Loading Indicator)' : 'No'}
        </Text>
        <Text>Records Found: {employeeRecord?.Data?.Records?.length || 0}</Text>
        <Text>Documents Found: {documentIds.length}</Text>
        <Text>API Error: {apiError ? 'Yes' : 'No'}</Text>
        <Text>Download Error: {downloadError ? 'Yes' : 'No'}</Text>
      </View>

      {/* Loading States Info */}
      <View
        style={{ backgroundColor: '#e3f2fd', padding: 15, borderRadius: 8 }}
      >
        <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>
          Loading States:
        </Text>
        <Text style={{ fontSize: 12, marginBottom: 5 }}>
          🔄 <Text style={{ fontWeight: 'bold' }}>API Loading:</Text> Shows
          full-screen activity loader
        </Text>
        <Text style={{ fontSize: 12, marginBottom: 5 }}>
          📥 <Text style={{ fontWeight: 'bold' }}>Download Loading:</Text> Shows
          loading indicator in download buttons
        </Text>
        <Text style={{ fontSize: 12, marginBottom: 5 }}>
          ⏳ <Text style={{ fontWeight: 'bold' }}>Loading Screen:</Text>{' '}
          Centered activity indicator with messages
        </Text>
        <Text style={{ fontSize: 12 }}>
          🎯 <Text style={{ fontWeight: 'bold' }}>User Experience:</Text> Clear
          feedback during all loading operations
        </Text>
      </View>

      {/* Document List with Download Loading */}
      {documentIds.length > 0 && (
        <View
          style={{ backgroundColor: '#e8f5e8', padding: 15, borderRadius: 8 }}
        >
          <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>
            Test Download Loading ({documentIds.length} documents):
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
                onPress={() => testDownloadLoading(doc)}
                disabled={isDownloading}
              >
                <Text
                  style={{ color: 'white', fontSize: 12, fontWeight: 'bold' }}
                >
                  {isDownloading ? 'Downloading...' : 'Test Download Loading'}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      {/* Test Results */}
      <View>
        <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>
          Test Results ({testResults.length}):
        </Text>
        <ScrollView style={{ maxHeight: 300, backgroundColor: '#f9f9f9' }}>
          {testResults.map((result, index) => (
            <View
              key={index}
              style={{
                padding: 10,
                marginBottom: 5,
                backgroundColor:
                  result.type === 'success'
                    ? '#e8f5e8'
                    : result.type === 'error'
                    ? '#ffebee'
                    : result.type === 'loading'
                    ? '#fff3cd'
                    : '#f0f0f0',
                borderRadius: 5,
              }}
            >
              <Text style={{ fontWeight: 'bold' }}>
                {result.type === 'success'
                  ? '✅'
                  : result.type === 'error'
                  ? '❌'
                  : result.type === 'loading'
                  ? '🔄'
                  : 'ℹ️'}{' '}
                {result.message}
              </Text>
              <Text style={{ fontSize: 12, color: 'gray' }}>
                {result.timestamp}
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

      {/* Instructions */}
      <View
        style={{ backgroundColor: '#fff3cd', padding: 15, borderRadius: 8 }}
      >
        <Text style={{ fontWeight: 'bold', marginBottom: 5 }}>
          Instructions:
        </Text>
        <Text style={{ fontSize: 12 }}>
          1. Click "Test Loading States" to see API loading screen{'\n'}
          2. Watch for the activity loader during API calls{'\n'}
          3. Test download loading by clicking download buttons{'\n'}
          4. Observe loading indicators in download buttons{'\n'}
          5. Check console logs for detailed information
        </Text>
      </View>
    </View>
  );
};
