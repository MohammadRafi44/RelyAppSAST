import { useState, useEffect, useCallback, useRef } from 'react';
import { Alert } from 'react-native';
import { useRoute } from '@react-navigation/native';
import routes from '@routes/routes';
import BottomSheet from '@gorhom/bottom-sheet';
import { navigate } from '@routes/navigation_handler';

// Simulate API delay
async function simulateDelay(ms: number): Promise<void> {
  return new Promise<void>(resolve => setTimeout(resolve, ms));
}

// Mock validator
async function mockVerifyOTP(
  otpId: string,
  otpCode: string,
): Promise<{
  isValid: boolean;
  message: string;
  token?: string;
}> {
  await simulateDelay(1000);

  console.log('[MOCK] Verifying OTP:', { otpId, otpCode });

  // Mock success OTP
  if (otpCode === '123456') {
    return {
      isValid: true,
      message: 'OTP verified successfully',
      token: `mock-token-${Date.now()}`,
    };
  } else {
    return {
      isValid: false,
      message: 'Invalid code. To resend the OTP code,',
    };
  }
}

export const useOtpScreenLogic = () => {
  const route = useRoute<any>();

  const { requestId, phoneNumber } = route.params || {};

  const [otpCode, setOtpCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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

    try {
      setLoading(true);
      setError(null);

      const result = await mockVerifyOTP(requestId, otpCode);

      if (result.isValid) {
        navigate(routes.NOTIFICATION_PERMISSION_SCREEN);
      } else {
        setError(result.message);
      }
    } catch (err) {
      console.error('Mock OTP verification failed:', err);
      setError('Something went wrong while verifying OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setIsResending(true);
    await simulateDelay(1000);
    setSeconds(30);
    setIsResending(false);
    Alert.alert('Info', 'Resend OTP triggered (mock only)');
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
    loading,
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
