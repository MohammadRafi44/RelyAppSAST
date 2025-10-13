import { useCallback, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useSelector } from 'react-redux';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { useDocumentState } from './useDocumentState';
import { useDocumentScreenLogic } from './useDocumentScreenLogic';
import { useUpdateRecordDetailMutation } from '../service/document_controller';
import { transformFormDataToUpdatePayload } from '../utils/recordUtils';
import { documentFormSchema } from '../validation/documentFormSchema';
import { createDocumentFormStyles } from '../presentation/styles/DocumentFormStyle';
import { handleApiError, handleApiSuccess } from '@core/utils/errorHandler';
import { RootState } from '@core/state/root_reducer';
import { EmployeeDetailData } from '../../profile/types/api_types';

interface UseDocumentFormLogicProps {
  // Add any props if needed
}

interface UseDocumentFormLogic {
  // Styles and theme
  styles: ReturnType<typeof createDocumentFormStyles>;
  colors: ReturnType<typeof useAppTheme>['colors'];
  isRTL: boolean;

  // Form logic
  control: any;
  handleSubmit: any;
  formState: any;
  watch: any;
  reset: any;
  onSubmit: (data: any) => Promise<void>;

  // State
  recordData: any;
  employeeId: string | null;
  capturedImages: any[];
  isUpdating: boolean;
  employeeDetails: EmployeeDetailData | null;

  // Actions
  handleBackPress: () => void;
  handleCloseSubmitSheet: () => void;
  submitSheetRef: any;
}

export const useDocumentFormLogic =
  ({}: UseDocumentFormLogicProps): UseDocumentFormLogic => {
    const { colors } = useAppTheme();
    const { isRTL } = useAppLocalization();
    const styles = createDocumentFormStyles(colors, isRTL);

    // Get employee details from Redux state
    const employeeDetails = useSelector(
      (state: RootState) => state.auth.employeeDetails,
    );

    // Get data from global state
    const {
      currentRecord: recordData,
      employeeId,
      capturedImages,
      clearInvalidImages,
    } = useDocumentState();

    // Get the back press handler
    const { handleBackPress } = useDocumentScreenLogic();

    // API mutation
    const [_updateRecordDetail, { isLoading: isUpdating }] =
      useUpdateRecordDetailMutation();

    const {
      handleSubmit: originalHandleSubmit,
      submitSheetRef,
      handleCloseSubmitSheet,
    } = useDocumentScreenLogic();

    const {
      control,
      handleSubmit,
      formState: { errors, isValid },
      watch,
      reset,
    } = useForm({
      resolver: yupResolver(documentFormSchema),
      mode: 'onChange',
      defaultValues: {
        passportNumber: recordData?.RecordNumber || '',
        issueDate: recordData?.ValidFrom || '',
        expiryDate: recordData?.ValidTo || '',
        issuingCountry: recordData?.IssuingCountryName || '',
        placeOfBirth: recordData?.PlaceOfBirth || '',
      },
    });

    // Prefill form when recordData is available
    useEffect(() => {
      if (recordData) {
        reset({
          passportNumber: recordData.RecordNumber || '',
          issueDate: recordData.ValidFrom || '',
          expiryDate: recordData.ValidTo || '',
          issuingCountry: recordData.IssuingCountryName || '',
          placeOfBirth: recordData.PlaceOfBirth || '',
        });
      } else {
        console.log('No recordData available for prefilling');
      }
    }, [recordData, reset]);

    const onSubmit = useCallback(
      async (data: any) => {
        if (recordData && employeeId) {
          try {
            // Test if clearInvalidImages function exists
            if (typeof clearInvalidImages === 'function') {
              clearInvalidImages();
            } else {
              console.error(
                'clearInvalidImages is not a function:',
                typeof clearInvalidImages,
              );
            }

            // Transform form data to update payload using utility function
            const payload = transformFormDataToUpdatePayload(
              data,
              recordData,
              capturedImages,
            );
            //TODO remove this logs when we have working state
            console.log('Updating record with payload--->>:', payload);

            const result = await _updateRecordDetail({
              employeeId: employeeDetails?.EmployeeId?.toString() || '',
              documentId: recordData.RecordId,
              payload,
            }).unwrap();

            console.log('Record updated successfully:', result);
            handleApiSuccess('Document updated successfully');
            originalHandleSubmit();
          } catch (error: any) {
            console.error('Error updating record:', error?.data?.Message);
            // Skip handling if error was already handled globally
            if (!error?.handledGlobally) {
              handleApiError(
                error,
                `${error?.data?.Message}. Please try again.`,
              );
            }
          }
        } else {
          // If no record data, proceed with original submit
          originalHandleSubmit();
        }
      },
      [
        recordData,
        employeeId,
        clearInvalidImages,
        capturedImages,
        employeeDetails,
        _updateRecordDetail,
        originalHandleSubmit,
      ],
    );

    return {
      // Styles and theme
      styles,
      colors,
      isRTL,

      // Form logic
      control,
      handleSubmit,
      formState: { errors, isValid },
      watch,
      reset,
      onSubmit,

      // State
      recordData,
      employeeId,
      capturedImages,
      isUpdating,
      employeeDetails,

      // Actions
      handleBackPress,
      handleCloseSubmitSheet,
      submitSheetRef,
    };
  };
