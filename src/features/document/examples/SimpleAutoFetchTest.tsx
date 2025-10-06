/**
 * Simple Auto-Fetch Test
 *
 * A simple component to test the auto-fetch functionality.
 * The API will be called automatically when this component renders.
 */

import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useDocumentDetailsScreenLogic } from '../hooks/useDocumentDetailsScreenLogic';

export const SimpleAutoFetchTest: React.FC = () => {
  const { employeeRecord, isApiLoading, apiError, documentType } =
    useDocumentDetailsScreenLogic({
      route: {
        params: {
          documentType: 'Passport', // ✅ This will trigger auto-fetch for passport
        },
      },
      autoFetch: true, // ✅ Auto-fetch enabled
      employeeNumber: '90007690', // ✅ Employee number
    });

  return (
    <View style={{ padding: 20, gap: 10 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>Auto-Fetch Test</Text>

      <Text>Document Type: {documentType}</Text>
      <Text>Status: {isApiLoading ? 'Loading...' : 'Ready'}</Text>
      <Text>Error: {apiError ? 'Yes' : 'No'}</Text>

      {isApiLoading && (
        <Text style={{ color: 'blue' }}>🔄 API call in progress...</Text>
      )}

      {apiError && (
        <View
          style={{ backgroundColor: '#ffebee', padding: 10, borderRadius: 5 }}
        >
          <Text style={{ color: 'red', fontWeight: 'bold' }}>Error:</Text>
          <Text style={{ fontSize: 12 }}>
            {JSON.stringify(apiError, null, 2)}
          </Text>
        </View>
      )}

      {employeeRecord && (
        <View
          style={{ backgroundColor: '#e8f5e8', padding: 10, borderRadius: 5 }}
        >
          <Text style={{ color: 'green', fontWeight: 'bold' }}>
            ✅ API Response Received:
          </Text>
          <ScrollView style={{ maxHeight: 200 }}>
            <Text style={{ fontSize: 12 }}>
              {JSON.stringify(employeeRecord, null, 2)}
            </Text>
          </ScrollView>
        </View>
      )}

      <Text style={{ fontSize: 12, color: 'gray', fontStyle: 'italic' }}>
        Note: The API call happens automatically when this component renders.
        Check the console for detailed logs.
      </Text>
    </View>
  );
};
