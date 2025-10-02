import { useState, useEffect, useCallback, useRef } from 'react';
import { Alert } from 'react-native';
import { useRoute } from '@react-navigation/native';
import routes from '@routes/routes';
import BottomSheet from '@gorhom/bottom-sheet';
import { navigate } from '@routes/navigation_handler';
import { useVerifyOtpMutation } from '../services/auth_controller';
import { getDeviceUniqueId } from '@core/utils/helper_functions';
import { OtpVerifyResponse } from '../types/api_types';

export const useOtpScreenLogic = () => {
  const route = useRoute<any>();

  const { otpId, phoneNumber } = route.params || {};

  const [otpCode, setOtpCode] = useState('');
  const [error, setError] = useState<string | null>(null);

  // API mutation
  const [verifyOtp, { isLoading }] = useVerifyOtpMutation();

  // Resend countdown
  const [seconds, setSeconds] = useState(30);
  const [isResending, setIsResending] = useState(false);

  // Refs for bottom sheets
  const infoSheetRef = useRef<BottomSheet>(null);
  const errorSheetRef = useRef<BottomSheet>(null);

  useEffect(() => {
    if (seconds > 0) {
      const timer = setTimeout(() => setSeconds(s => s - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [seconds]);

  const handleVerifyOtp = async () => {
    if (!otpCode || otpCode.length < 6) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }

    if (!otpId) {
      setError('OTP ID not found. Please try again.');
      return;
    }

    try {
      setError(null);

      // Get device unique ID
      const deviceId = await getDeviceUniqueId();

      const response: OtpVerifyResponse = await verifyOtp({
        OtpId: otpId,
        Secret: deviceId,
        Otp: otpCode,
      }).unwrap();

      if (response.ErrorDetails && response.ErrorDetails.Errors.length > 0) {
        // Display the first error's StepError to the user
        const firstError = response.ErrorDetails.Errors[0];
        setError(firstError.StepError);
        return;
      }

      if (response.Data) {
        // Success - navigate to next screen
        navigate(routes.NOTIFICATION_PERMISSION_SCREEN);
      }
    } catch (err: any) {
      console.error('OTP Verification Error:', err);
      
      // Handle API errors - only show what we receive from backend
      if (err.data && err.data.ErrorDetails && err.data.ErrorDetails.Errors.length > 0) {
        const firstError = err.data.ErrorDetails.Errors[0];
        setError(firstError.StepError);
      } else if (err.data && err.data.Message) {
        setError(err.data.Message);
      }
    }
  };

  const handleResendOtp = async () => {
    setIsResending(true);
    // TODO: Implement resend OTP API call
    setTimeout(() => {
      setSeconds(30);
      setIsResending(false);
      Alert.alert('Info', 'OTP resent successfully');
    }, 1000);
  };

  const openInfoSheet = useCallback(() => {
    infoSheetRef.current?.expand();
  }, []);

  const openErrorSheet = useCallback(() => {
    errorSheetRef.current?.expand();
  }, []);

  const handleCloseErrorSheet = useCallback(() => {
    errorSheetRef.current?.close();
  }, []);

  const handleCloseInfoSheet = useCallback(() => {
    infoSheetRef.current?.close();
  }, []);

  return {
    otpCode,
    setOtpCode,
    loading: isLoading,
    error,
    seconds,
    isResending,
    handleVerifyOtp,
    handleResendOtp,
    phoneNumber,
    infoSheetRef,
    handleCloseInfoSheet,
    handleCloseErrorSheet,
    openErrorSheet,
    openInfoSheet,
    errorSheetRef,
  };
};
