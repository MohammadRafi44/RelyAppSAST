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
  documentType: string | null;
  documentAction: string | null;
  frontImage: CapturedImage | null; // ✅ single front image
  backImage: CapturedImage | null; // ✅ single back image
  isLoading: boolean;
  error: string | null;
}

const initialState: DocumentState = {
  currentRecord: null,
  employeeId: null,
  documentType: null,
  documentAction: null,
  frontImage: null,
  backImage: null,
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
    setDocumentType: (state, action: PayloadAction<string>) => {
      state.documentType = action.payload;
    },
    setDocumentAction: (state, action: PayloadAction<string>) => {
      state.documentAction = action.payload;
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
      state.documentType = null;
      state.documentAction = null;
      state.frontImage = null;
      state.backImage = null;
      state.error = null;
    },

    // ✅ Front / Back Image Setters
    setFrontImage: (state, action: PayloadAction<CapturedImage | null>) => {
      state.frontImage = action.payload;
    },
    setBackImage: (state, action: PayloadAction<CapturedImage | null>) => {
      state.backImage = action.payload;
    },

    // ✅ Clear both images
    clearCapturedImages: state => {
      state.frontImage = null;
      state.backImage = null;
    },

    // ✅ Remove invalid (empty base64) images if needed
    clearInvalidAttachments: state => {
      if (state.frontImage && !state.frontImage.base64) state.frontImage = null;
      if (state.backImage && !state.backImage.base64) state.backImage = null;
    },
  },
});

export const {
  setCurrentRecord,
  setEmployeeId,
  setDocumentType,
  setDocumentAction,
  setLoading,
  setError,
  clearCurrentRecord,
  setFrontImage,
  setBackImage,
  clearCapturedImages,
  clearInvalidAttachments,
} = documentSlice.actions;

export default documentSlice.reducer;
