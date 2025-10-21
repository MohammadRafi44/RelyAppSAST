import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setCurrentRecord,
  setEmployeeId,
  setLoading,
  setError,
  clearCurrentRecord,
  setFrontImage,
  setBackImage,
  clearCapturedImages,
  clearInvalidAttachments,
} from '../state/documentState';
import { RecordData } from '../utils/recordUtils';
import { RootState } from '@core/state/root_reducer';
import { CapturedImage } from '../state/documentState';

export const useDocumentState = () => {
  const dispatch = useDispatch();
  const documentState = useSelector((state: RootState) => state.document);

  // ✅ Save record and employee info
  const saveRecordData = useCallback(
    (recordData: RecordData, employeeId: string) => {
      dispatch(setCurrentRecord(recordData));
      dispatch(setEmployeeId(employeeId));
      dispatch(setError(''));
    },
    [dispatch],
  );

  const setLoadingState = useCallback(
    (loading: boolean) => {
      dispatch(setLoading(loading));
    },
    [dispatch],
  );

  const setErrorState = useCallback(
    (error: string) => {
      dispatch(setError(error));
    },
    [dispatch],
  );

  const clearRecordData = useCallback(() => {
    dispatch(clearCurrentRecord());
  }, [dispatch]);

  // ✅ Manage single images
  const setFrontPic = useCallback(
    (image: CapturedImage | null) => {
      dispatch(setFrontImage(image));
    },
    [dispatch],
  );

  const setBackPic = useCallback(
    (image: CapturedImage | null) => {
      dispatch(setBackImage(image));
    },
    [dispatch],
  );

  const clearImages = useCallback(() => {
    dispatch(clearCapturedImages());
  }, [dispatch]);

  const clearInvalidImages = useCallback(() => {
    dispatch(clearInvalidAttachments());
  }, [dispatch]);

  return {
    // ✅ State
    currentRecord: documentState.currentRecord,
    employeeId: documentState.employeeId,
    frontImage: documentState.frontImage,
    backImage: documentState.backImage,
    isLoading: documentState.isLoading,
    error: documentState.error,

    // ✅ Actions
    saveRecordData,
    setLoadingState,
    setErrorState,
    clearRecordData,
    setFrontPic,
    setBackPic,
    clearImages,
    clearInvalidImages,
  };
};
