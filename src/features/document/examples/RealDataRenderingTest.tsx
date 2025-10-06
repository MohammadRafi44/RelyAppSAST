/**
 * Real Data Rendering Test
 *
 * This component demonstrates how the DocumentDetailsScreen
 * renders real API data from the getEmployeeRecord response.
 */

import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useDocumentDetailsScreenLogic } from '../hooks/useDocumentDetailsScreenLogic';
import { DocumentType } from '../enums';

export const RealDataRenderingTest: React.FC = () => {
  const {
    fetchEmployeeRecord,
    employeeRecord,
    documentIds,
    downloadDocument,
    isApiLoading,
    isDownloading,
    apiError,
    downloadError,
  } = useDocumentDetailsScreenLogic({
    autoFetch: false, // ✅ Disable auto-fetch for manual testing
  });

  const testRealDataRendering = async () => {
    try {
      console.log('🧪 Testing real data rendering...');

      // Fetch employee record with real data
      const result = await fetchEmployeeRecord(
        '90007690',
        DocumentType.PASSPORT,
      );
      console.log('✅ Real data fetched:', result);

      // The screen will automatically render the real data
      console.log('📱 Screen should now show real document data');
    } catch (error: any) {
      console.error('❌ Test failed:', error.message);
    }
  };

  const downloadRealDocument = async (doc: any) => {
    try {
      console.log('📥 Downloading real document:', doc.recordNumber);

      const result = await downloadDocument(doc.recordId, doc.attachmentId);
      console.log('✅ Real document downloaded:', result);
    } catch (error: any) {
      console.error('❌ Download failed:', error.message);
    }
  };

  return (
    <View style={{ padding: 20, gap: 15 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
        Real Data Rendering Test
      </Text>

      {/* Test Button */}
      <TouchableOpacity
        style={{
          backgroundColor: '#007AFF',
          padding: 15,
          borderRadius: 8,
          alignItems: 'center',
        }}
        onPress={testRealDataRendering}
        disabled={isApiLoading}
      >
        <Text style={{ color: 'white', fontWeight: 'bold' }}>
          {isApiLoading ? 'Loading...' : 'Test Real Data Rendering'}
        </Text>
      </TouchableOpacity>

      {/* Status */}
      <View
        style={{ backgroundColor: '#f0f0f0', padding: 15, borderRadius: 8 }}
      >
        <Text style={{ fontWeight: 'bold', marginBottom: 5 }}>Status:</Text>
        <Text>API Loading: {isApiLoading ? 'Yes' : 'No'}</Text>
        <Text>Download Loading: {isDownloading ? 'Yes' : 'No'}</Text>
        <Text>Records Found: {employeeRecord?.Data?.Records?.length || 0}</Text>
        <Text>Documents Found: {documentIds.length}</Text>
        <Text>API Error: {apiError ? 'Yes' : 'No'}</Text>
        <Text>Download Error: {downloadError ? 'Yes' : 'No'}</Text>
      </View>

      {/* Real Data Preview */}
      {employeeRecord?.Data?.Records && (
        <View
          style={{ backgroundColor: '#e8f5e8', padding: 15, borderRadius: 8 }}
        >
          <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>
            Real API Data ({employeeRecord.Data.Records.length} records):
          </Text>
          {employeeRecord.Data.Records.map((record: any, index: number) => (
            <View
              key={index}
              style={{
                marginBottom: 15,
                padding: 10,
                backgroundColor: '#f9f9f9',
                borderRadius: 5,
              }}
            >
              <Text style={{ fontWeight: 'bold', color: '#007AFF' }}>
                {record.RecordNumber} - {record.FullName}
              </Text>
              <Text style={{ fontSize: 12, color: 'gray' }}>
                Valid: {record.ValidFrom} - {record.ValidTo}
              </Text>
              <Text style={{ fontSize: 12, color: 'gray' }}>
                Country: {record.IssuingCountryName}
              </Text>
              <Text style={{ fontSize: 12, color: 'gray' }}>
                Updated: {new Date(record.UpdatedDate).toLocaleDateString()}
              </Text>

              {record.Attachments && record.Attachments.length > 0 && (
                <View style={{ marginTop: 10 }}>
                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: 'bold',
                      color: '#34C759',
                    }}
                  >
                    Attachments ({record.Attachments.length}):
                  </Text>
                  {record.Attachments.map(
                    (attachment: any, attIndex: number) => (
                      <View
                        key={attIndex}
                        style={{ marginLeft: 10, marginTop: 5 }}
                      >
                        <Text style={{ fontSize: 11, color: 'blue' }}>
                          • {attachment.Name || `Attachment ${attIndex + 1}`}
                        </Text>
                        {attachment.Description && (
                          <Text style={{ fontSize: 10, color: 'gray' }}>
                            {attachment.Description}
                          </Text>
                        )}
                        <Text style={{ fontSize: 10, color: 'purple' }}>
                          ID: {attachment.AttachmentId}
                        </Text>
                      </View>
                    ),
                  )}
                </View>
              )}
            </View>
          ))}
        </View>
      )}

      {/* Document IDs for Download */}
      {documentIds.length > 0 && (
        <View
          style={{ backgroundColor: '#fff3cd', padding: 15, borderRadius: 8 }}
        >
          <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>
            Available for Download ({documentIds.length}):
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
                onPress={() => downloadRealDocument(doc)}
                disabled={isDownloading}
              >
                <Text
                  style={{ color: 'white', fontSize: 12, fontWeight: 'bold' }}
                >
                  {isDownloading ? 'Downloading...' : 'Download Real Document'}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      {/* Instructions */}
      <View
        style={{ backgroundColor: '#e3f2fd', padding: 15, borderRadius: 8 }}
      >
        <Text style={{ fontWeight: 'bold', marginBottom: 5 }}>
          How it works:
        </Text>
        <Text style={{ fontSize: 12 }}>
          1. Click "Test Real Data Rendering" to fetch real API data{'\n'}
          2. The DocumentDetailsScreen will automatically render the real data
          {'\n'}
          3. You'll see actual document records with attachments{'\n'}
          4. Click "Download Real Document" to test real downloads{'\n'}
          5. Check console logs for detailed information
        </Text>
      </View>

      {/* API Response Raw Data */}
      {employeeRecord && (
        <View
          style={{ backgroundColor: '#f5f5f5', padding: 15, borderRadius: 8 }}
        >
          <Text style={{ fontWeight: 'bold', marginBottom: 5 }}>
            Raw API Response:
          </Text>
          <ScrollView style={{ maxHeight: 200 }}>
            <Text style={{ fontSize: 10 }}>
              {JSON.stringify(employeeRecord, null, 2).substring(0, 1000)}...
            </Text>
          </ScrollView>
        </View>
      )}
    </View>
  );
};
