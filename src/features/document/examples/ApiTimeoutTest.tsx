/**
 * API Timeout Test Component
 *
 * This component helps test and debug API timeout issues.
 * It provides detailed logging and error information.
 */

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useDocumentDetailsScreenLogic } from '../hooks/useDocumentDetailsScreenLogic';
import { DocumentType } from '../enums';

export const ApiTimeoutTest: React.FC = () => {
  const [testResults, setTestResults] = useState<any[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  const { fetchEmployeeRecord, employeeRecord, isApiLoading, apiError } =
    useDocumentDetailsScreenLogic({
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

  const testApiCall = async (
    documentType: DocumentType,
    employeeNumber: string,
  ) => {
    setIsRunning(true);
    const startTime = Date.now();

    addTestResult({
      type: 'start',
      documentType,
      employeeNumber,
      message: 'Starting API call...',
    });

    try {
      console.log('🧪 Testing API call:', { documentType, employeeNumber });

      const result = await fetchEmployeeRecord(employeeNumber, documentType);
      const duration = Date.now() - startTime;

      addTestResult({
        type: 'success',
        documentType,
        employeeNumber,
        duration,
        message: `✅ API call successful in ${duration}ms`,
        data: result,
      });

      Alert.alert('Success', `API call completed in ${duration}ms`);
    } catch (error: any) {
      const duration = Date.now() - startTime;

      addTestResult({
        type: 'error',
        documentType,
        employeeNumber,
        duration,
        message: `❌ API call failed after ${duration}ms`,
        error: error.message,
        errorType: error.status || 'UNKNOWN',
      });

      Alert.alert('Error', `API call failed: ${error.message}`);
    } finally {
      setIsRunning(false);
    }
  };

  const clearResults = () => {
    setTestResults([]);
  };

  const testMultipleCalls = async () => {
    const testCases = [
      { type: DocumentType.PASSPORT, employee: '90007690' },
      { type: DocumentType.EMIRATES_ID, employee: '90007690' },
      { type: DocumentType.WORK_PERMIT, employee: '90007690' },
    ];

    for (const testCase of testCases) {
      await testApiCall(testCase.type, testCase.employee);
      // Wait 2 seconds between calls
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  };

  return (
    <View style={{ padding: 20, gap: 15 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold' }}>API Timeout Test</Text>

      {/* Test Buttons */}
      <View style={{ gap: 10 }}>
        <TouchableOpacity
          style={{
            backgroundColor: '#007AFF',
            padding: 15,
            borderRadius: 8,
            alignItems: 'center',
          }}
          onPress={() => testApiCall(DocumentType.PASSPORT, '90007690')}
          disabled={isRunning}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>
            {isRunning ? 'Testing...' : 'Test Passport API'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            backgroundColor: '#34C759',
            padding: 15,
            borderRadius: 8,
            alignItems: 'center',
          }}
          onPress={() => testApiCall(DocumentType.EMIRATES_ID, '90007690')}
          disabled={isRunning}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>
            {isRunning ? 'Testing...' : 'Test Emirates ID API'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            backgroundColor: '#FF9500',
            padding: 15,
            borderRadius: 8,
            alignItems: 'center',
          }}
          onPress={testMultipleCalls}
          disabled={isRunning}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>
            {isRunning ? 'Testing...' : 'Test Multiple APIs'}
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
        <Text>Loading: {isApiLoading ? 'Yes' : 'No'}</Text>
        <Text>Error: {apiError ? 'Yes' : 'No'}</Text>
        {apiError && (
          <Text style={{ color: 'red', fontSize: 12 }}>
            Error: {JSON.stringify(apiError)}
          </Text>
        )}
      </View>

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
                    : '#f0f0f0',
                borderRadius: 5,
              }}
            >
              <Text style={{ fontWeight: 'bold' }}>
                {result.type === 'success'
                  ? '✅'
                  : result.type === 'error'
                  ? '❌'
                  : '🔄'}{' '}
                {result.message}
              </Text>
              <Text style={{ fontSize: 12, color: 'gray' }}>
                {result.timestamp} - {result.documentType} -{' '}
                {result.employeeNumber}
              </Text>
              {result.duration && (
                <Text style={{ fontSize: 12, color: 'blue' }}>
                  Duration: {result.duration}ms
                </Text>
              )}
              {result.error && (
                <Text style={{ fontSize: 12, color: 'red' }}>
                  Error: {result.error}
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
            Latest API Response:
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
