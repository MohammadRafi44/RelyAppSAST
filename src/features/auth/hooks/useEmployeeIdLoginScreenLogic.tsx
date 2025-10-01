import BottomSheet from '@gorhom/bottom-sheet';
import { navigate } from '@routes/navigation_handler';
import routes from '@routes/routes';
import { useCallback, useRef, useState } from 'react';

export const useEmployeeIdLoginScreenLogic = () => {
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [employeeId, setEmployeeId] = useState('');

  const [error, setError] = useState(false);
  const isLoading = false;

  // Refs for bottom sheets
  const infoSheetRef = useRef<BottomSheet>(null);
  const errorSheetRef = useRef<BottomSheet>(null);

  /**
   * Bottom sheet handlers
   */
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
  const handleContinue = useCallback(() => {
    //TO-DO
    navigate(routes.OTP_SCREEN);
  }, []);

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
  };
};
