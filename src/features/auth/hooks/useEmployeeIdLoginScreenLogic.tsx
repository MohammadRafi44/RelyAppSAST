import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { navigate } from '@routes/navigation_handler';
import routes from '@routes/routes';
import { useCallback, useRef, useState } from 'react';
import { useGenerateOtpMutation } from '../services/auth_controller';
import { OtpGenerateResponse } from '../types/api_types';
import { useSelector } from 'react-redux';
import { RootState } from '@core/state/root_reducer';

export const useEmployeeIdLoginScreenLogic = () => {
  const [isInputFocused, setIsInputFocused] = useState(false);
  const user = useSelector((state: RootState) => state.auth);
  const [employeeId, setEmployeeId] = useState(
    user.employeeDetails?.EmployeeNumber,
  );
  const [error, setError] = useState<string | null>(null);

  // API mutation
  const [generateOtp, { isLoading }] = useGenerateOtpMutation();

  // Refs for bottom sheets
  const infoSheetRef = useRef<BottomSheetModal>(null);
  const errorSheetRef = useRef<BottomSheetModal>(null);

  const handleLoginWithDifferent = useCallback(() => {
    navigate(routes.EMPLOYEE_ID_LOGIN_SCREEN);
  }, []);
  const handleEmployeeIdChange = useCallback((text: string) => {
    //accept only numbers
    if (!/^\d*$/.test(text)) {
      return;
    }
    setEmployeeId(text);
  }, []);

  /**
   * Bottom sheet handlers
   */
  const openInfoSheet = useCallback(() => {
    infoSheetRef.current?.present();
  }, []);

  const openErrorSheet = useCallback(() => {
    errorSheetRef.current?.present();
  }, []);

  const handleCloseErrorSheet = useCallback(() => {
    errorSheetRef.current?.dismiss();
    setError(null);
  }, []);

  const handleCloseInfoSheet = useCallback(() => {
    infoSheetRef.current?.dismiss();
  }, []);

  const handleContinue = useCallback(async () => {
    if (!employeeId?.trim()) {
      setError('Please enter your employee ID');
      return;
    }

    try {
      setError(null);
      const response: OtpGenerateResponse = await generateOtp({
        employeeNumber: employeeId.trim(),
      }).unwrap();

      if (response.ErrorDetails && response.ErrorDetails.Errors.length > 0) {
        // Display the first error's StepError to the user
        const firstError = response.ErrorDetails.Errors[0];
        setError(firstError.StepError);
        return;
      }

      if (response.Data && response.Data.OtpId) {
        // Success - navigate to OTP screen with OtpId
        navigate(routes.OTP_SCREEN, {
          otpId: response.Data.OtpId,
          employeeNumber: employeeId.trim(),
        });
      }
    } catch (err: any) {
      console.error('OTP Generation Error:', err);

      // Skip handling if error was already handled globally
      if (err.handledGlobally) {
        return;
      }

      // Handle other API errors - only show what we receive from backend
      if (
        err.data &&
        err.data.ErrorDetails &&
        err.data.ErrorDetails.Errors.length > 0
      ) {
        const firstError = err.data.ErrorDetails.Errors[0];
        setError(firstError.StepError);
      } else if (err.data && err.data.Message) {
        setError(err.data.Message);
      }
    }
  }, [employeeId, generateOtp]);

  return {
    isInputFocused,
    setIsInputFocused,
    error,
    isLoading,
    employeeId,
    setEmployeeId,
    openInfoSheet,
    openErrorSheet,
    handleCloseErrorSheet,
    handleCloseInfoSheet,
    handleContinue,
    infoSheetRef,
    errorSheetRef,
    user,
    handleLoginWithDifferent,
    handleEmployeeIdChange,
  };
};
