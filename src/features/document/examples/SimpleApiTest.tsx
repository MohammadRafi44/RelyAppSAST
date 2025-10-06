/**
 * Simple API Test Component
 *
 * A simple component to test the getEmployeeRecord API call.
 * Copy this code into any component to test the API.
 */

import React from 'react';
import { View, Button, Text } from 'react-native';
import { useDocumentDetailsScreenLogic } from '../hooks/useDocumentDetailsScreenLogic';
import { DocumentType } from '../enums';

export const SimpleApiTest: React.FC = () => {
  const { fetchEmployeeRecord, employeeRecord, isApiLoading, apiError } =
    useDocumentDetailsScreenLogic({});

  const testApiCall = async () => {
    console.log('🚀 Starting API call...');

    try {
      // ✅ Call the getEmployeeRecord function
      const result = await fetchEmployeeRecord(
        '90007690',
        DocumentType.PASSPORT,
      );
      console.log('✅ API call successful:', result);
    } catch (error) {
      console.error('❌ API call failed:', error);
    }
  };

  return (
    <View style={{ padding: 20, gap: 10 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>API Test</Text>

      <Button
        title={isApiLoading ? 'Loading...' : 'Test API Call'}
        onPress={testApiCall}
        disabled={isApiLoading}
      />

      <Text>Status: {isApiLoading ? 'Loading...' : 'Ready'}</Text>
      <Text>Error: {apiError ? 'Yes' : 'No'}</Text>

      {employeeRecord && (
        <View>
          <Text>Response Data:</Text>
          <Text
            style={{ fontSize: 12, backgroundColor: '#f0f0f0', padding: 10 }}
          >
            {JSON.stringify(employeeRecord, null, 2)}
          </Text>
        </View>
      )}

      {apiError && (
        <View>
          <Text>Error Details:</Text>
          <Text
            style={{ fontSize: 12, backgroundColor: '#ffebee', padding: 10 }}
          >
            {JSON.stringify(apiError, null, 2)}
          </Text>
        </View>
      )}
    </View>
  );
};
