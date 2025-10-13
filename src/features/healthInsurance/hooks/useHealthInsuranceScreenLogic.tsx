import { DocumentType } from '@core/types/DocumentType';
import { useGetEmployeeRecordMutation } from '@core/services/employeeService';
import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@core/state/root_reducer';
import {
  HealthInsuranceRecord,
  HealthInsuranceResponse,
} from '../types/health_insurance_types';

const useHealthInsuranceScreenLogic = () => {
  const employeeNumber =
    useSelector(
      (state: RootState) => state.auth.employeeDetails?.EmployeeNumber,
    ) || '';
  const [
    getEmployeeRecord,
    {
      data: employeeRecord,
      isLoading: isHealthInsuranceLoading,
      error: healthInsuranceError,
    },
  ] = useGetEmployeeRecordMutation();

  const [healthInsuranceData, setHealthInsuranceData] =
    useState<HealthInsuranceRecord | null>(null);

  const fetchEmployeeRecord = useCallback(async () => {
    try {
      const result = (await getEmployeeRecord({
        employeeNumber,
        recordType: DocumentType.HEALTH_INSURANCE,
      }).unwrap()) as HealthInsuranceResponse;
      if (result?.Data?.Records && result.Data.Records.length > 0) {
        setHealthInsuranceData(result.Data.Records[0]);
      }
      return result;
    } catch (error) {
      console.error('Error fetching employee record:', error);
      return null;
    }
  }, [employeeNumber, getEmployeeRecord]);

  const handleRequestCorrectionPress = () => {
    console.log('Request correction pressed');
  };

  useEffect(() => {
    if (employeeNumber) {
      fetchEmployeeRecord();
    }
  }, [employeeNumber, fetchEmployeeRecord]);

  return {
    handleRequestCorrectionPress,
    employeeRecord,
    healthInsuranceData,
    isHealthInsuranceLoading,
    healthInsuranceError,
  };
};

export default useHealthInsuranceScreenLogic;
