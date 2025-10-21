import { useCallback, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useSelector } from 'react-redux';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { useDocumentState } from './useDocumentState';
import { useDocumentScreenLogic } from './useDocumentScreenLogic';
import {
  useUpdateRecordDetailMutation,
  useUploadDocumentRecordMutation,
} from '../service/document_controller';
import {
  transformFormDataToUpdatePayload,
  transformFormDataToUploadPayload,
} from '../utils/recordUtils';
import { schemaByDocumentType } from '../validation/documentFormSchema';
import { createDocumentFormStyles } from '../presentation/styles/DocumentFormStyle';
import { handleApiError, handleApiSuccess } from '@core/utils/errorHandler';
import { RootState } from '@core/state/root_reducer';
import { EmployeeDetailData } from '../../profile/types/api_types';
import { Keyboard } from 'react-native';
import { DocumentType } from '@core/types/DocumentType';
import { ObjectSchema } from 'yup';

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
  focusNext: (nextRef?: any) => void;
  onSubmit: (data: any) => Promise<void>;

  // State
  recordData: any;
  employeeId: string | null;
  isUpdating: boolean;
  isUploading: boolean;
  employeeDetails: EmployeeDetailData | null;
  documentType: string | null;
  documentAction: string | null;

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
    // Get documentType and recordType from Redux state
    const documentType = useSelector(
      (state: RootState) => state.document.documentType,
    );
    const documentAction = useSelector(
      (state: RootState) => state.document.documentAction,
    );

    // Get employee details from Redux state
    const employeeDetails = useSelector(
      (state: RootState) => state.auth.employeeDetails,
    );

    // Get data from global state
    const {
      currentRecord: recordData,
      employeeId,
      frontImage,
      backImage,
      clearInvalidImages,
    } = useDocumentState();

    // Get the back press handler
    const { handleBackPress } = useDocumentScreenLogic();

    // API mutation
    const [_updateRecordDetail, { isLoading: isUpdating }] =
      useUpdateRecordDetailMutation();
    const [_uploadDocumentRecord, { isLoading: isUploading }] =
      useUploadDocumentRecordMutation();
    const schema =
      schemaByDocumentType[documentType as keyof typeof schemaByDocumentType] ??
      schemaByDocumentType[DocumentType.PASSPORT];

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
      resolver: yupResolver(schema as ObjectSchema<any>),
      mode: 'onChange',
      defaultValues: {
        // Passport fields
        passportNumber: recordData?.RecordNumber || '',
        issueDate: recordData?.ValidFrom || '',
        expiryDate: recordData?.ValidTo || '',
        issuingCountry: recordData?.IssuingCountryName || '',
        placeOfBirth: recordData?.PlaceOfBirth || '',

        // Emirates ID fields
        emiratesIdNumber: recordData?.RecordNumber || '',
        issuingEmirate: recordData?.IssuingEmirate || '',

        // U ID No for Resident Visa
        uIdNo: recordData?.RecordNumber || '',

        // Visa fields
        visaSponsor: recordData?.VisaSponsor || '',
        fileNumber: recordData?.FileNumber || '',

        // License fields
        licenseNumber: recordData?.RecordNumber || '',

        // Date range fields
        toDate: recordData?.ValidFrom || '',
        fromDate: recordData?.ValidTo || '',
      },
    });

    // Prefill form when recordData is available
    useEffect(() => {
      if (recordData) {
        reset({
          // Passport fields
          passportNumber: recordData.RecordNumber || '',
          issueDate: recordData.ValidFrom || '',
          expiryDate: recordData.ValidTo || '',
          issuingCountry: recordData.IssuingCountryName || '',
          placeOfBirth: recordData.PlaceOfBirth || '',

          // Emirates ID fields
          emiratesIdNumber: recordData.RecordNumber || '',
          issuingEmirate: recordData.IssuingEmirate || '',

          // U ID No for Resident Visa
          uidNumber: recordData.RecordNumber || '',

          // Visa fields
          visaSponsor: recordData.VisaSponsor || '',
          fileNumber: recordData.FileNumber || '',

          // License fields
          driversLicenseNumber: recordData.RecordNumber || '',
          driversLicenseType: recordData?.LicenseType || '',

          // Date range fields
          toDate: recordData.ValidFrom || '',
          fromDate: recordData.ValidTo || '',
        });
      } else {
        console.log('No recordData available for prefilling');
      }
    }, [recordData, reset]);

    // Focus helper
    const focusNext = (nextRef?: any) => {
      if (nextRef?.current?.focus) nextRef.current.focus();
      else Keyboard.dismiss();
    };

    const onSubmit = useCallback(
      async (data: any) => {
        try {
          if (typeof clearInvalidImages === 'function') {
            clearInvalidImages();
          }

          // ✅ Case 1: Upload new document (supports both "upload" & "uploadDocument")
          if (documentAction === 'uploadDocument') {
            const payload = transformFormDataToUploadPayload(
              data,
              frontImage,
              backImage,
              documentType as string,
            );
            console.log('📤 Upload Payload:--->>', payload);

            const result = await _uploadDocumentRecord({
              employeeId: employeeDetails?.EmployeeId.toString() || '',
              payload,
            }).unwrap();

            console.log('✅ Record uploaded successfully:', result);
            handleApiSuccess('Document uploaded successfully');
            submitSheetRef.current?.present();
          }

          // ✅ Case 2: Update existing document
          else if (recordData && documentAction === 'updateDocument') {
            const payload = transformFormDataToUpdatePayload(
              data,
              recordData,
              frontImage,
              backImage,
              documentType as string,
            );
            console.log('📤 Update Payload:-->>>', payload);

            const result = await _updateRecordDetail({
              employeeId: Number(employeeDetails?.EmployeeId) || 90029520,
              documentId: Number(recordData?.RecordId),
              payload,
            }).unwrap();

            console.log('✅ Record updated successfully:', result);
            handleApiSuccess('Document updated successfully');
            submitSheetRef.current?.present();
          }

          // ✅ Fallback
          else {
            console.warn('⚠️ Missing required data, running originalSubmit...');
            originalHandleSubmit();
          }
        } catch (error: any) {
          console.error('❌ Error in onSubmit:', error);
          if (!error?.handledGlobally) {
            handleApiError(
              error,
              `${
                error?.data?.Message || 'Something went wrong'
              }. Please try again.`,
            );
          }
        }
      },
      [
        _updateRecordDetail,
        employeeDetails?.EmployeeId,
        _uploadDocumentRecord,
        documentType,
        recordData,
        clearInvalidImages,
        originalHandleSubmit,
        submitSheetRef,
        frontImage,
        backImage,
        documentAction,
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
      focusNext,
      onSubmit,

      // State
      recordData,
      employeeId,
      isUpdating,
      isUploading,
      employeeDetails,
      documentType,
      documentAction,
      // Actions
      handleBackPress,
      handleCloseSubmitSheet,
      submitSheetRef,
    };
  };
