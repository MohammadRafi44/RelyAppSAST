/**
 * How to Call getEmployeeRecord Function
 *
 * This file demonstrates different ways to call the getEmployeeRecord API function.
 */

import React, { useEffect } from 'react';
import { View, Button, Text, Alert } from 'react-native';
import { useDocumentDetailsScreenLogic } from '../hooks/useDocumentDetailsScreenLogic';
import { DocumentType } from '../enums';

/**
 * Example 1: Using the hook in a component
 */
export const DocumentDetailsExample: React.FC = () => {
  const { fetchEmployeeRecord, employeeRecord, isApiLoading, apiError } =
    useDocumentDetailsScreenLogic({});

  // Example 1: Call API on button press
  const handleFetchPassport = async () => {
    try {
      await fetchEmployeeRecord('90007690', DocumentType.PASSPORT);
      Alert.alert('Success', 'Passport data fetched successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch passport data');
    }
  };

  const handleFetchEmiratesId = async () => {
    try {
      await fetchEmployeeRecord('90007690', DocumentType.EMIRATES_ID);
      Alert.alert('Success', 'Emirates ID data fetched successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch Emirates ID data');
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Employee Record Status:</Text>
      <Text>Loading: {isApiLoading ? 'Yes' : 'No'}</Text>
      <Text>Error: {apiError ? 'Yes' : 'No'}</Text>

      {employeeRecord && (
        <Text>Data: {JSON.stringify(employeeRecord, null, 2)}</Text>
      )}

      <Button
        title={isApiLoading ? 'Loading...' : 'Fetch Passport'}
        onPress={handleFetchPassport}
        disabled={isApiLoading}
      />

      <Button
        title={isApiLoading ? 'Loading...' : 'Fetch Emirates ID'}
        onPress={handleFetchEmiratesId}
        disabled={isApiLoading}
      />
    </View>
  );
};

/**
 * Example 2: Call API automatically on component mount
 */
export const AutoFetchExample: React.FC = () => {
  const { fetchEmployeeRecord, employeeRecord, isApiLoading, apiError } =
    useDocumentDetailsScreenLogic({});

  useEffect(() => {
    // Automatically fetch passport data when component mounts
    const fetchData = async () => {
      try {
        await fetchEmployeeRecord('90007690', DocumentType.PASSPORT);
      } catch (error) {
        console.error('Auto-fetch failed:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <View style={{ padding: 20 }}>
      <Text>Auto-fetching passport data...</Text>
      <Text>Loading: {isApiLoading ? 'Yes' : 'No'}</Text>
      <Text>Error: {apiError ? 'Yes' : 'No'}</Text>
      {employeeRecord && (
        <Text>Data: {JSON.stringify(employeeRecord, null, 2)}</Text>
      )}
    </View>
  );
};

/**
 * Example 3: Using with different document types
 */
export const MultipleDocumentTypesExample: React.FC = () => {
  const { fetchEmployeeRecord, employeeRecord, isApiLoading } =
    useDocumentDetailsScreenLogic({});

  const documentTypes = [
    DocumentType.PASSPORT,
    DocumentType.EMIRATES_ID,
    DocumentType.RESIDENCE_VISA,
    DocumentType.SALARY_CERTIFICATE,
    DocumentType.DRIVERS_LICENSE,
    DocumentType.HEALTH_INSURANCE,
    DocumentType.WORK_PERMIT,
    DocumentType.DISCIPLINARY_FINAL_WARNING_LETTER,
  ];

  const handleFetchDocument = async (documentType: DocumentType) => {
    try {
      await fetchEmployeeRecord('90007690', documentType);
      console.log(`✅ Fetched ${documentType} successfully`);
    } catch (error) {
      console.error(`❌ Failed to fetch ${documentType}:`, error);
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Select Document Type to Fetch:</Text>
      {documentTypes.map(docType => (
        <Button
          key={docType}
          title={`Fetch ${docType}`}
          onPress={() => handleFetchDocument(docType)}
          disabled={isApiLoading}
        />
      ))}

      {employeeRecord && (
        <Text>Latest Data: {JSON.stringify(employeeRecord, null, 2)}</Text>
      )}
    </View>
  );
};

/**
 * Example 4: Direct usage in any component
 */
export const DirectUsageExample: React.FC = () => {
  const { fetchEmployeeRecord, employeeRecord, isApiLoading, apiError } =
    useDocumentDetailsScreenLogic({});

  return (
    <View style={{ padding: 20 }}>
      <Button
        title="Fetch Employee Record"
        onPress={async () => {
          // ✅ This is how you call the getEmployeeRecord function
          try {
            const result = await fetchEmployeeRecord(
              '90007690',
              DocumentType.PASSPORT,
            );
            console.log('API Response:', result);
          } catch (error) {
            console.error('API Error:', error);
          }
        }}
        disabled={isApiLoading}
      />

      <Text>Status: {isApiLoading ? 'Loading...' : 'Ready'}</Text>
      <Text>Error: {apiError ? JSON.stringify(apiError) : 'None'}</Text>
      <Text>
        Data: {employeeRecord ? JSON.stringify(employeeRecord) : 'No data'}
      </Text>
    </View>
  );
};
