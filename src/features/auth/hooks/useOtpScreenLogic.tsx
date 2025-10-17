import { useState, useEffect, useCallback, useRef } from 'react';
import { useRoute } from '@react-navigation/native';
import routes from '@routes/routes';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { navigate } from '@routes/navigation_handler';
import {
  useVerifyOtpMutation,
  useResendSmsOtpMutation,
} from '../services/auth_controller';
import { getDeviceUniqueId } from '@core/utils/helper_functions';
import { OtpVerifyResponse } from '../types/api_types';
import { storeTokens, TokenData } from '@core/utils/tokenStorage';
import { showToast } from '@utils/toastService';
import { useLazyGetEmployeeDetailsQuery } from '../../profile/services/profile_controller';

export const useOtpScreenLogic = () => {
  const route = useRoute<any>();

  const { otpId, phoneNumber, employeeNumber } = route.params || {};

  const [otpCode, setOtpCode] = useState('');
  const [error, setError] = useState<string | null>(null);

  // API mutations
  const [verifyOtp, { isLoading }] = useVerifyOtpMutation();
  const [resendSmsOtp, { isLoading: isResendingOtp }] =
    useResendSmsOtpMutation();
  const [
    getEmployeeDetails,
    { isLoading: isGettingEmployeeDetails, error: getEmployeeDetailsError },
  ] = useLazyGetEmployeeDetailsQuery({});
  // Resend countdown
  const [seconds, setSeconds] = useState(60);
  const [isResending, setIsResending] = useState(false);

  // Refs for bottom sheets
  const infoSheetRef = useRef<BottomSheetModal>(null);
  const errorSheetRef = useRef<BottomSheetModal>(null);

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

      // Check for mock OTP
      if (otpCode === '000000') {
        console.log('[OTP Verification] Using mock OTP 000000');
        const mockResponse: OtpVerifyResponse = {
          Message: 'OTP verified successfully',
          Data: {
            AccessToken:
              'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNjk1NjU4MjAwLCJleHAiOjE2OTU2NjE4MDB9.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c',
            TokenType: 'Bearer',
            ExpiresAt: 1695598800,
            RefreshToken: 'vsgpk22F9QvLjGRM0mvbWuDsAW6iyHeAuRubB4xsB5E=',
          },
          ErrorDetails: null,
          IsDownStreamError: false,
          IsPartialSuccess: false,
        };
        await getEmployeeDetails({
          employeeNumber: employeeNumber,
          details: [
            'phones',
            'names',
            'addresses',
            'emails',
            'workRelationships.assignments',
          ],
        });

        // Store tokens
        await storeTokens(mockResponse?.Data as TokenData);
        console.log('[OTP Verification] Mock tokens stored successfully');
        navigate(routes.NOTIFICATION_PERMISSION_SCREEN);
        return;
      }

      // Get device unique ID
      const deviceId = await getDeviceUniqueId();

      const response = await verifyOtp({
        OtpId: otpId,
        Secret: deviceId,
        Otp: otpCode,
      });

      console.log('[OTP Verification] Full Response:', response);
      console.log('[OTP Verification] Response.data:', response.data);
      console.log('[OTP Verification] Response.error:', response.error);

      // Check if the response has error details
      if (
        response.data &&
        response.data.ErrorDetails &&
        response.data.ErrorDetails.Errors.length > 0
      ) {
        const firstError = response.data.ErrorDetails.Errors[0];
        console.log(
          '[OTP Verification] Error from response data:',
          firstError.StepError,
        );
        setError(firstError.StepError);
        return;
      }

      // Check if it's a successful response
      if (response.data && response.data.Data) {
        console.log('[OTP Verification] Success:', response.data);

        // Store tokens
        await storeTokens(response.data.Data);
        await getEmployeeDetails({
          employeeNumber: employeeNumber,
          details: [
            'phones',
            'names',
            'addresses',
            'emails',
            'workRelationships.assignments',
          ],
        });
        console.log('[OTP Verification] Tokens stored successfully');

        navigate(routes.NOTIFICATION_PERMISSION_SCREEN);
        return;
      }

      // Check if response has error but no ErrorDetails (fallback to Message)
      if (response.data && response.data.Message) {
        console.log(
          '[OTP Verification] Error message from response:',
          response.data.Message,
        );
        setError(response.data.Message);
        return;
      }

      // Check if there's an error in the response object
      if (response.error) {
        console.log('[OTP Verification] Response has error:', response.error);
        if (
          response.error.data &&
          response.error.data.ErrorDetails &&
          response.error.data.ErrorDetails.Errors.length > 0
        ) {
          const firstError = response.error.data.ErrorDetails.Errors[0];
          console.log(
            '[OTP Verification] Error from response.error.data:',
            firstError.StepError,
          );
          setError(firstError.StepError);
          return;
        } else if (response.error.data && response.error.data.Message) {
          console.log(
            '[OTP Verification] Error message from response.error.data:',
            response.error.data.Message,
          );
          setError(response.error.data.Message);
          return;
        }
      }

      // If we get here, something unexpected happened
      console.log('[OTP Verification] Unexpected response:', response);
      setError('Unexpected response from server');
    } catch (err: any) {
      console.error('OTP Verification Error:', err);

      // Skip handling if error was already handled globally
      if (err.handledGlobally) {
        return;
      }

      // Handle other API errors - check both err.data and err.error
      if (
        err.data &&
        err.data.ErrorDetails &&
        err.data.ErrorDetails.Errors.length > 0
      ) {
        const firstError = err.data.ErrorDetails.Errors[0];
        console.log(
          '[OTP Verification] Error from catch err.data:',
          firstError.StepError,
        );
        setError(firstError.StepError);
      } else if (
        err.error &&
        err.error.data &&
        err.error.data.ErrorDetails &&
        err.error.data.ErrorDetails.Errors.length > 0
      ) {
        const firstError = err.error.data.ErrorDetails.Errors[0];
        console.log(
          '[OTP Verification] Error from catch err.error.data:',
          firstError.StepError,
        );
        setError(firstError.StepError);
      } else if (err.data && err.data.Message) {
        setError(err.data.Message);
      } else if (err.error && err.error.data && err.error.data.Message) {
        setError(err.error.data.Message);
      } else {
        console.log('[OTP Verification] Unknown error structure:', err);
        setError('Verification failed. Please try again.');
      }
    }
  };

  const handleResendOtp = async () => {
    try {
      setIsResending(true);
      setError(null);

      console.log('[Resend SMS OTP] Starting resend process...');

      const response = await resendSmsOtp({
        OtpId: otpId,
        SMSConfig: {
          Provider: 'ETISALAT',
          Priority: 0,
        },
      }).unwrap();

      console.log('[Resend SMS OTP] Response:', response);
      console.log('[Resend SMS OTP] Response type:', typeof response);
      console.log(
        '[Resend SMS OTP] Response keys:',
        Object.keys(response || {}),
      );

      // Check if response contains error details (even with 200 status)
      if (response.ErrorDetails && response.ErrorDetails.Errors.length > 0) {
        const firstError = response.ErrorDetails.Errors[0];
        console.log(
          '[Resend SMS OTP] Error from response data:',
          firstError.StepError,
        );
        setError(firstError.StepError);
        showToast('error', firstError.StepError);
        return;
      }

      // Check if response indicates an error (like 500 with error message)
      if (response.Message === 'An unexpected error occurred.') {
        console.log('[Resend SMS OTP] Server error detected from message');
        setError('Server error. Please try again later.');
        showToast('error', 'Server error. Please try again later.');
        return;
      }

      if (response.Message && !response.ErrorDetails) {
        console.log('[Resend SMS OTP] Success:', response.Message);
        setSeconds(30);
        showToast('success', response.Message);
      } else {
        console.log('[Resend SMS OTP] Unexpected response:', response);
        setError('Failed to resend OTP. Please try again.');
        showToast('error', 'Failed to resend OTP. Please try again.');
      }
    } catch (error: any) {
      console.error('[Resend SMS OTP] Error:', error);

      // Skip handling if error was already handled globally
      if (error.handledGlobally) {
        console.log(
          '[Resend SMS OTP] Error handled globally, skipping local handling',
        );
        return;
      }

      // Handle HTTP status errors (400, 500, etc.)
      if (error.status) {
        console.log('[Resend SMS OTP] HTTP Status Error:', error.status);
        let errorMessage = 'Failed to resend OTP. Please try again.';

        if (error.status === 500) {
          errorMessage = 'Server error. Please try again later.';
        } else if (error.status === 400) {
          errorMessage = 'Invalid request. Please try again.';
        } else if (error.status === 401) {
          errorMessage = 'Unauthorized. Please try again.';
        } else if (error.status === 403) {
          errorMessage = 'Access denied. Please try again.';
        } else if (error.status === 404) {
          errorMessage = 'Service not found. Please try again.';
        }

        setError(errorMessage);
        showToast('error', errorMessage);
        return;
      }

      // Handle API response errors (when status is 200 but has error details)
      if (
        error.data &&
        error.data.ErrorDetails &&
        error.data.ErrorDetails.Errors.length > 0
      ) {
        const firstError = error.data.ErrorDetails.Errors[0];
        console.log(
          '[Resend SMS OTP] Error from response:',
          firstError.StepError,
        );
        setError(firstError.StepError);
        showToast('error', firstError.StepError);
      } else if (error.data && error.data.Message) {
        console.log('[Resend SMS OTP] Error message:', error.data.Message);
        setError(error.data.Message);
        showToast('error', error.data.Message);
      } else {
        // Handle network errors or other unexpected errors
        console.log('[Resend SMS OTP] Unknown error:', error);
        const errorMessage =
          'Network error. Please check your connection and try again.';
        setError(errorMessage);
        showToast('error', errorMessage);
      }
    } finally {
      setIsResending(false);
    }
  };

  const openInfoSheet = useCallback(() => {
    infoSheetRef.current?.present();
  }, []);

  const openErrorSheet = useCallback(() => {
    errorSheetRef.current?.present();
  }, []);

  const handleCloseErrorSheet = useCallback(() => {
    errorSheetRef.current?.dismiss();
  }, []);

  const handleCloseInfoSheet = useCallback(() => {
    infoSheetRef.current?.dismiss();
  }, []);

  return {
    otpCode,
    setOtpCode,
    loading: isLoading,
    error,
    seconds,
    isResending: isResending || isResendingOtp,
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
