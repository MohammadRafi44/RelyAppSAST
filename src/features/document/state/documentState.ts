import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RecordData } from '../utils/recordUtils';

export interface CapturedImage {
  uri: string;
  base64: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  attachmentId?: number; // Optional existing attachment ID
}

interface DocumentState {
  currentRecord: RecordData | null;
  employeeId: string | null;
  capturedImages: CapturedImage[];
  isLoading: boolean;
  error: string | null;
}

const initialState: DocumentState = {
  currentRecord: null,
  employeeId: null,
  capturedImages: [],
  isLoading: false,
  error: null,
};

const documentSlice = createSlice({
  name: 'document',
  initialState,
  reducers: {
    setCurrentRecord: (state, action: PayloadAction<RecordData>) => {
      state.currentRecord = action.payload;
      state.error = null;
    },
    setEmployeeId: (state, action: PayloadAction<string>) => {
      state.employeeId = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
    clearCurrentRecord: state => {
      state.currentRecord = null;
      state.employeeId = null;
      state.capturedImages = [];
      state.error = null;
    },
    addCapturedImage: (state, action: PayloadAction<CapturedImage>) => {
      if (!state.capturedImages) {
        state.capturedImages = [];
      }
      // Add the new image to the array (support multiple images)
      state.capturedImages.push(action.payload);
    },
    removeCapturedImage: (state, action: PayloadAction<number>) => {
      if (
        state.capturedImages &&
        state.capturedImages.length > action.payload
      ) {
        state.capturedImages.splice(action.payload, 1);
      }
    },
    clearCapturedImages: state => {
      state.capturedImages = [];
    },
    replaceAllCapturedImages: (
      state,
      action: PayloadAction<CapturedImage[]>,
    ) => {
      // Replace all captured images with the new array
      state.capturedImages = action.payload;
    },
    clearInvalidAttachments: state => {
      // Keep all valid captured images (attachmentId will be taken from record data)
      state.capturedImages = state.capturedImages.filter(
        img => img.base64 && img.base64.length > 0,
      );
    },
  },
});

export const {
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
} = documentSlice.actions;

export default documentSlice.reducer;
