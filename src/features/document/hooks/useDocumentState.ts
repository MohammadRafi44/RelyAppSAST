import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setCurrentRecord,
  setEmployeeId,
  setLoading,
  setError,
  clearCurrentRecord,
  addCapturedImage,
  removeCapturedImage,
  clearCapturedImages,
  replaceAllCapturedImages,
  clearInvalidAttachments,
} from '../state/documentState';
import { RecordData } from '../utils/recordUtils';
import { RootState } from '@core/state/root_reducer';

export const useDocumentState = () => {
  const dispatch = useDispatch();
  const documentState = useSelector((state: RootState) => state.document);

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

  const addImage = useCallback(
    (image: any) => {
      dispatch(addCapturedImage(image));
    },
    [dispatch],
  );

  const removeImage = useCallback(
    (index: number) => {
      dispatch(removeCapturedImage(index));
    },
    [dispatch],
  );

  const clearImages = useCallback(() => {
    dispatch(clearCapturedImages());
  }, [dispatch]);

  const replaceAllImages = useCallback(
    (images: any[]) => {
      dispatch(replaceAllCapturedImages(images));
    },
    [dispatch],
  );

  const clearInvalidImages = useCallback(() => {
    dispatch(clearInvalidAttachments());
  }, [dispatch]);

  return {
    // State
    currentRecord: documentState.currentRecord,
    employeeId: documentState.employeeId,
    capturedImages: documentState.capturedImages,
    isLoading: documentState.isLoading,
    error: documentState.error,

    // Actions
    saveRecordData,
    setLoadingState,
    setErrorState,
    clearRecordData,
    addImage,
    removeImage,
    clearImages,
    replaceAllImages,
    clearInvalidImages,
  };
};
