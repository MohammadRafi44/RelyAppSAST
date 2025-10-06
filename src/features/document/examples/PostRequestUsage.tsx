/**
 * POST Request Usage Example
 *
 * This file demonstrates how to use the updated POST request
 * for fetching employee records.
 */

import React, { useState } from 'react';
import { View, Button, Text } from 'react-native';
import { useGetEmployeeRecordMutation } from '../presentation/service/document_controller';
import { DocumentType } from '../enums';

/**
 * Example Component: Using POST request for employee records
 */
export const EmployeeRecordExample: React.FC = () => {
  const [employeeNumber, setEmployeeNumber] = useState('12345');
  const [selectedDocumentType, setSelectedDocumentType] =
    useState<DocumentType>(DocumentType.PASSPORT);

  // ✅ POST request mutation
  const [getEmployeeRecord, { data, isLoading, error }] =
    useGetEmployeeRecordMutation();

  const handleFetchRecord = async () => {
    try {
      // ✅ Trigger POST request
      const result = await getEmployeeRecord({
        employeeNumber,
        recordType: selectedDocumentType,
      }).unwrap();

      console.log('Record fetched:', result);
    } catch (err) {
      console.error('Error fetching record:', err);
    }
  };

  return (
    <View>
      <Text>Employee Number: {employeeNumber}</Text>
      <Text>Document Type: {selectedDocumentType}</Text>

      <Button
        title={isLoading ? 'Loading...' : 'Fetch Record'}
        onPress={handleFetchRecord}
        disabled={isLoading}
      />

      {error && <Text>Error: {JSON.stringify(error)}</Text>}
      {data && <Text>Data: {JSON.stringify(data)}</Text>}
    </View>
  );
};

/**
 * Example Hook: Custom hook for document fetching
 */
export const useDocumentFetcher = (employeeNumber: string) => {
  const [getEmployeeRecord, { data, isLoading, error }] =
    useGetEmployeeRecordMutation();

  const fetchDocument = async (documentType: DocumentType) => {
    try {
      const result = await getEmployeeRecord({
        employeeNumber,
        recordType: documentType,
      }).unwrap();

      return result;
    } catch (err) {
      console.error('Error fetching document:', err);
      throw err;
    }
  };

  return {
    fetchDocument,
    data,
    isLoading,
    error,
  };
};

/**
 * Example Usage in Component:
 *
 * const MyComponent = () => {
 *   const { fetchDocument, data, isLoading, error } = useDocumentFetcher('12345');
 *
 *   const handleGetPassport = () => {
 *     fetchDocument(DocumentType.PASSPORT);
 *   };
 *
 *   return (
 *     <Button title="Get Passport" onPress={handleGetPassport} />
 *   );
 * };
 */
