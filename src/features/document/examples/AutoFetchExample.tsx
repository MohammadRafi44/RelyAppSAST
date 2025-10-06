/**
 * Auto-Fetch Example
 *
 * This file demonstrates how the fetchEmployeeRecord function
 * is automatically called when the screen renders.
 */

import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useDocumentDetailsScreenLogic } from '../hooks/useDocumentDetailsScreenLogic';

/**
 * Example 1: Auto-fetch enabled (default behavior)
 */
export const AutoFetchEnabledExample: React.FC = () => {
  const { employeeRecord, isApiLoading, apiError, documentType } =
    useDocumentDetailsScreenLogic({
      route: {
        params: {
          documentType: 'Passport', // This will trigger auto-fetch for passport
        },
      },
      autoFetch: true, // ✅ Auto-fetch enabled (default)
      employeeNumber: '90007690', // ✅ Custom employee number
    });

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
        Auto-Fetch Enabled Example
      </Text>
      <Text>Document Type: {documentType}</Text>
      <Text>Loading: {isApiLoading ? 'Yes' : 'No'}</Text>
      <Text>Error: {apiError ? 'Yes' : 'No'}</Text>

      {employeeRecord && (
        <ScrollView
          style={{ maxHeight: 200, backgroundColor: '#f0f0f0', padding: 10 }}
        >
          <Text>API Response:</Text>
          <Text>{JSON.stringify(employeeRecord, null, 2)}</Text>
        </ScrollView>
      )}
    </View>
  );
};

/**
 * Example 2: Auto-fetch disabled
 */
export const AutoFetchDisabledExample: React.FC = () => {
  const { fetchEmployeeRecord, employeeRecord, isApiLoading, apiError } =
    useDocumentDetailsScreenLogic({
      route: {
        params: {
          documentType: 'Emirates ID',
        },
      },
      autoFetch: false, // ✅ Auto-fetch disabled
    });

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
        Auto-Fetch Disabled Example
      </Text>
      <Text>Loading: {isApiLoading ? 'Yes' : 'No'}</Text>
      <Text>Error: {apiError ? 'Yes' : 'No'}</Text>
      <Text>Note: API will not be called automatically</Text>

      {employeeRecord && (
        <ScrollView
          style={{ maxHeight: 200, backgroundColor: '#f0f0f0', padding: 10 }}
        >
          <Text>API Response:</Text>
          <Text>{JSON.stringify(employeeRecord, null, 2)}</Text>
        </ScrollView>
      )}
    </View>
  );
};

/**
 * Example 3: Different document types with auto-fetch
 */
export const DocumentTypeAutoFetchExample: React.FC = () => {
  const documentTypes = [
    'Passport',
    'Emirates ID',
    'Work Permit',
    'Salary Certificate',
    'Drivers License',
  ];

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
        Document Type Auto-Fetch Examples
      </Text>

      {documentTypes.map(docType => (
        <DocumentTypeExample key={docType} documentType={docType} />
      ))}
    </View>
  );
};

/**
 * Helper component for document type examples
 */
const DocumentTypeExample: React.FC<{ documentType: string }> = ({
  documentType,
}) => {
  const { employeeRecord, isApiLoading, apiError } =
    useDocumentDetailsScreenLogic({
      route: {
        params: {
          documentType,
        },
      },
      autoFetch: true,
      employeeNumber: '90007690',
    });

  return (
    <View
      style={{ marginVertical: 10, padding: 10, backgroundColor: '#f9f9f9' }}
    >
      <Text style={{ fontWeight: 'bold' }}>{documentType}</Text>
      <Text>
        Status: {isApiLoading ? 'Loading...' : apiError ? 'Error' : 'Loaded'}
      </Text>
      {employeeRecord && (
        <Text style={{ fontSize: 12, color: 'green' }}>✅ Data received</Text>
      )}
    </View>
  );
};

/**
 * Example 4: Custom employee number
 */
export const CustomEmployeeNumberExample: React.FC = () => {
  const { employeeRecord, isApiLoading, apiError } =
    useDocumentDetailsScreenLogic({
      route: {
        params: {
          documentType: 'Passport',
        },
      },
      autoFetch: true,
      employeeNumber: '12345678', // ✅ Custom employee number
    });

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
        Custom Employee Number Example
      </Text>
      <Text>Employee: 12345678</Text>
      <Text>Loading: {isApiLoading ? 'Yes' : 'No'}</Text>
      <Text>Error: {apiError ? 'Yes' : 'No'}</Text>

      {employeeRecord && (
        <ScrollView
          style={{ maxHeight: 200, backgroundColor: '#f0f0f0', padding: 10 }}
        >
          <Text>API Response:</Text>
          <Text>{JSON.stringify(employeeRecord, null, 2)}</Text>
        </ScrollView>
      )}
    </View>
  );
};
