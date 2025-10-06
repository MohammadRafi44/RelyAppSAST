/**
 * Simple Document Download Test
 *
 * A simple component to test the document download functionality.
 * This demonstrates the complete flow: fetch → extract → download
 */

import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useDocumentDetailsScreenLogic } from '../hooks/useDocumentDetailsScreenLogic';
import { DocumentType } from '../enums';

export const SimpleDocumentDownloadTest: React.FC = () => {
  const {
    fetchEmployeeRecord,
    downloadDocument,
    documentIds,
    employeeRecord,
    isApiLoading,
    isDownloading,
    apiError,
    downloadError,
  } = useDocumentDetailsScreenLogic({
    autoFetch: false, // ✅ Disable auto-fetch for manual testing
  });

  const testCompleteFlow = async () => {
    try {
      console.log('🧪 Starting complete document download test...');

      // Step 1: Fetch employee record
      console.log('📥 Step 1: Fetching employee record...');
      const recordResult = await fetchEmployeeRecord(
        '90007690',
        DocumentType.PASSPORT,
      );
      console.log('✅ Employee record fetched:', recordResult);

      // Step 2: Check extracted document IDs
      console.log('📋 Step 2: Document IDs extracted:', documentIds);

      if (documentIds.length === 0) {
        console.log('⚠️ No document IDs found');
        return;
      }

      // Step 3: Download first document
      const firstDocument = documentIds[0];
      console.log(
        '📥 Step 3: Downloading document:',
        firstDocument.recordNumber,
      );

      const downloadResult = await downloadDocument(
        firstDocument.recordId,
        firstDocument.attachmentId,
      );

      console.log('✅ Document downloaded successfully:', downloadResult);
    } catch (error: any) {
      console.error('❌ Test failed:', error.message);
    }
  };

  const downloadSpecificDocument = async (doc: any) => {
    try {
      console.log('📥 Downloading specific document:', doc.recordNumber);

      const result = await downloadDocument(doc.recordId, doc.attachmentId);
      console.log('✅ Download successful:', result);
    } catch (error: any) {
      console.error('❌ Download failed:', error.message);
    }
  };

  return (
    <View style={{ padding: 20, gap: 15 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
        Simple Document Download Test
      </Text>

      {/* Test Button */}
      <TouchableOpacity
        style={{
          backgroundColor: '#007AFF',
          padding: 15,
          borderRadius: 8,
          alignItems: 'center',
        }}
        onPress={testCompleteFlow}
        disabled={isApiLoading || isDownloading}
      >
        <Text style={{ color: 'white', fontWeight: 'bold' }}>
          {isApiLoading || isDownloading
            ? 'Processing...'
            : 'Test Complete Flow'}
        </Text>
      </TouchableOpacity>

      {/* Status */}
      <View
        style={{ backgroundColor: '#f0f0f0', padding: 15, borderRadius: 8 }}
      >
        <Text style={{ fontWeight: 'bold', marginBottom: 5 }}>Status:</Text>
        <Text>API Loading: {isApiLoading ? 'Yes' : 'No'}</Text>
        <Text>Download Loading: {isDownloading ? 'Yes' : 'No'}</Text>
        <Text>Documents Found: {documentIds.length}</Text>
        <Text>API Error: {apiError ? 'Yes' : 'No'}</Text>
        <Text>Download Error: {downloadError ? 'Yes' : 'No'}</Text>
      </View>

      {/* Document List */}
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
                disabled={isDownloading}
              >
                <Text
                  style={{ color: 'white', fontSize: 12, fontWeight: 'bold' }}
                >
                  {isDownloading ? 'Downloading...' : 'Download This Document'}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      {/* API Response Preview */}
      {employeeRecord && (
        <View
          style={{ backgroundColor: '#e8f5e8', padding: 15, borderRadius: 8 }}
        >
          <Text style={{ fontWeight: 'bold', marginBottom: 5 }}>
            API Response Preview:
          </Text>
          <ScrollView style={{ maxHeight: 200 }}>
            <Text style={{ fontSize: 12 }}>
              {JSON.stringify(employeeRecord, null, 2).substring(0, 500)}...
            </Text>
          </ScrollView>
        </View>
      )}

      {/* Instructions */}
      <View
        style={{ backgroundColor: '#fff3cd', padding: 15, borderRadius: 8 }}
      >
        <Text style={{ fontWeight: 'bold', marginBottom: 5 }}>
          Instructions:
        </Text>
        <Text style={{ fontSize: 12 }}>
          1. Click "Test Complete Flow" to fetch employee record{'\n'}
          2. Document IDs will be automatically extracted{'\n'}
          3. Click "Download This Document" to download specific documents{'\n'}
          4. Check console logs for detailed information
        </Text>
      </View>
    </View>
  );
};
