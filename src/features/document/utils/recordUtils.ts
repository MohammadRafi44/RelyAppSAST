import { DocumentType } from '@core/types/DocumentType';

/**
 * Utility functions for record data transformation
 */
export interface UploadRecordPayload {
  RecordNumber?: string;
  RecordType: string;
  ValidFrom: string;
  ValidTo: string;
  IssuingCountryName?: string;
  PlaceOfBirth?: string;
  IssuingEmirates?: string;
  VisaSponsor?: string;
  VisaStatus?: string;
  FileNumber?: string;
  LicenseType?: string;
  Attachments: {
    Name: string;
    FileLength: number;
    FileContentType: string;
    FileContent: string;
    Description: string;
  }[];
}

// ✅ File format validation
export const isValidFileFormat = (fileName: string): boolean => {
  const validFormats = ['jpg', 'jpeg', 'png', 'gif', 'pdf', 'doc', 'docx'];
  const fileExtension = fileName?.split('.').pop()?.toLowerCase();
  return fileExtension ? validFormats.includes(fileExtension) : false;
};

// ✅ File size validation (2MB limit)
export const isValidFileSize = (fileSize: number): boolean => {
  const maxSizeInBytes = 2 * 1024 * 1024; // 2MB in bytes
  return fileSize <= maxSizeInBytes;
};

// ✅ Max file count validation (2 files max)
export const isValidFileCount = (fileCount: number): boolean => {
  return fileCount <= 2;
};

// ✅ Convert file size in MB
export const getFileSizeInMB = (fileSize: number): number => {
  return fileSize / (1024 * 1024);
};

// ==========================================================
// ====================== INTERFACES =========================
// ==========================================================

export interface RecordData {
  RecordId: string;
  RecordNumber: string;
  ValidFrom: string;
  ValidTo: string;
  IssuingCountryName: string;
  PlaceOfBirth: string;
  IssuingEmirate?: string;
  VisaSponsor?: string;
  FileNumber?: string;
  LicenseType?: string;
  Attachments?: Array<{
    AttachmentId: number;
    Name: string;
    FileContentType: string;
    FileContent: string;
  }>;
}

export interface UpdateRecordPayload {
  PlaceOfBirth?: string;
  IssuingEmirates?: string;
  VisaSponsor?: string;
  VisaStatus?: string;
  FileNumber?: string;
  LicenseType?: string;
  IssuingCountryName: string;
  RecordType: string;
  RecordNumber: string;
  ValidFrom: string;
  ValidTo: string;
  Attachments: Array<{
    AttachmentId: number;
    FileLength: number;
    Name: string;
    FileContentType: string;
    FileContent: string;
  }>;
}

export interface CapturedImage {
  uri: string;
  base64: string;
  fileName: string;
  fileSize: number;
  mimeType: string;
  attachmentId?: number;
}

// ==========================================================
// =========== UPDATED TRANSFORMATION FUNCTION ===============
// ==========================================================

/**
 * Transform form data + images (front & back) → API payload
 */

export const transformFormDataToUploadPayload = (
  formData: any,
  frontImage: CapturedImage | null,
  backImage: CapturedImage | null,
  documentType: string,
): UploadRecordPayload => {
  const attachments: UploadRecordPayload['Attachments'] = [];

  // helper for image processing
  const processImage = (
    image: CapturedImage | null,
    position: 'front' | 'back',
    description: string,
  ) => {
    if (!image || !image.base64) return;

    const originalFileName = image.fileName || 'document';
    const fileExtension =
      originalFileName.split('.').pop()?.toLowerCase() === 'jpg'
        ? 'jpeg'
        : originalFileName.split('.').pop()?.toLowerCase() || 'jpeg';

    const cleanBase64 = image.base64.includes(',')
      ? image.base64.split(',')[1]
      : image.base64;

    attachments.push({
      Name: `${position}_page.${fileExtension}`,
      FileLength: cleanBase64.length,
      FileContentType: image.mimeType || 'image/jpeg',
      FileContent: cleanBase64,
      Description: description,
    });
  };

  // add front/back image(s)
  processImage(frontImage, 'front', `${documentType} front page`);
  processImage(backImage, 'back', `${documentType} back page`);

  // base payload
  const payload: UploadRecordPayload = {
    RecordType:
      documentType === 'ILOE'
        ? 'Health Insurance'
        : (documentType as DocumentType),
    ValidFrom: formData.issueDate.toISOString().split('T')[0],
    ValidTo: formData.expiryDate.toISOString().split('T')[0],
    IssuingCountryName: formData.issuingCountry,
    Attachments: attachments,
  };

  // per-document-type fields
  switch (documentType) {
    case 'Passport':
      payload.RecordNumber = formData.passportNumber;
      payload.PlaceOfBirth = formData.placeOfBirth;
      break;

    case 'Emirates ID':
      payload.RecordNumber = formData.emiratesIdNumber;
      payload.IssuingEmirates = formData.issuingEmirate;
      break;

    case 'Residence Visa':
      payload.RecordNumber = formData.uidNumber;
      payload.VisaSponsor = formData.visaSponsor;
      payload.VisaStatus = 'Active';
      payload.IssuingEmirates = formData.issuingEmirate;
      payload.FileNumber = formData.fileNumber;
      break;

    case 'Drivers License':
      payload.RecordNumber = formData.driversLicenseNumber;
      payload.LicenseType = formData.driversLicenseType;

      break;

    case 'Health Insurance':
      // no RecordNumber, IssuingCountryName is optional
      payload.RecordType = 'Health Insurance';
      break;

    default:
      console.warn(`Unknown documentType: ${documentType}`);
      break;
  }

  return payload;
};

// ==========================================================
// ============= OTHER UTILITY HELPERS ======================
// ==========================================================

export const transformFormDataToUpdatePayload = (
  formData: any,
  recordData: RecordData,
  frontImage: CapturedImage | null,
  backImage: CapturedImage | null,
  documentType: string,
): UpdateRecordPayload => {
  const existingAttachments = recordData?.Attachments || [];
  const validAttachments: UpdateRecordPayload['Attachments'] = [];

  // helper for image processing
  const processImage = (
    image: CapturedImage | null,
    position: 'front' | 'back',
    existingAttachmentId?: number,
  ) => {
    if (!image || !image.base64) return;

    const originalFileName = image.fileName || 'document';
    const fileExtension =
      originalFileName.split('.').pop()?.toLowerCase() === 'jpg'
        ? 'jpeg'
        : originalFileName.split('.').pop()?.toLowerCase() || 'jpeg';

    const cleanBase64 = image.base64.includes(',')
      ? image.base64.split(',')[1]
      : image.base64;

    validAttachments.push({
      AttachmentId: existingAttachmentId ?? 0,
      FileLength: cleanBase64.length,
      Name: `${position}_document.${fileExtension}`,
      FileContentType: image.mimeType || 'image/jpeg',
      FileContent: cleanBase64,
    });
  };

  // Map each side to existing attachments
  processImage(frontImage, 'front', existingAttachments[0]?.AttachmentId);
  processImage(backImage, 'back', existingAttachments[1]?.AttachmentId);

  // Base payload
  const payload: UpdateRecordPayload = {
    IssuingCountryName: formData.issuingCountry,
    RecordType:
      documentType === 'ILOE'
        ? 'Health Insurance'
        : (documentType as DocumentType),
    RecordNumber: '',
    ValidFrom: formData.issueDate.toISOString().split('T')[0],
    ValidTo: formData.expiryDate.toISOString().split('T')[0],
    Attachments: validAttachments,
  };

  // 🔹 Apply document-type specific fields (same as Upload)
  switch (documentType) {
    case 'Passport':
      payload.RecordNumber = formData.passportNumber;
      payload.PlaceOfBirth = formData.placeOfBirth;
      break;

    case 'Emirates ID':
      payload.RecordNumber = formData.emiratesIdNumber;
      payload.IssuingEmirates = formData.issuingEmirate;
      break;

    case 'Residence Visa':
      payload.RecordNumber = formData.emiratesIdNumber;
      payload.VisaSponsor = formData.visaSponsor;
      payload.VisaStatus = 'Active';
      payload.IssuingEmirates = formData.issuingEmirate;
      payload.FileNumber = formData.residenceVisaNumber;
      break;

    case 'Drivers License':
      payload.RecordNumber = formData.driversLicenseNumber;
      payload.LicenseType = formData.driversLicenseType;
      break;

    case 'Health Insurance':
      // Health Insurance doesn’t need IssuingCountryName
      break;

    default:
      console.warn(`Unknown documentType: ${documentType}`);
      break;
  }

  return payload;
};

export const getAttachmentIdForPosition = (
  recordData: RecordData,
  position: 'front' | 'back' = 'front',
): number | null => {
  const attachments = recordData?.Attachments || [];
  return position === 'front'
    ? attachments[0]?.AttachmentId || null
    : attachments[1]?.AttachmentId || null;
};

export const getAllAttachmentIds = (recordData: RecordData): number[] => {
  return recordData?.Attachments?.map(att => att.AttachmentId) || [];
};

export const extractRecordFromApiResponse = (
  apiResponse: any,
): RecordData | null => {
  try {
    const record = apiResponse;
    return {
      RecordId: record?.RecordId ?? '',
      RecordNumber: record.RecordNumber ?? '',
      ValidFrom: record.ValidFrom ?? '',
      ValidTo: record.ValidTo ?? '',
      IssuingCountryName: record.IssuingCountryName ?? '',
      PlaceOfBirth: record.PlaceOfBirth ?? '',
      IssuingEmirate: record.IssuingEmirates || record.IssuingEmirate || '',
      VisaSponsor: record.VisaSponsor ?? '',
      FileNumber: record.FileNumber ?? '',
      Attachments: record?.Attachments?.map((att: any) => ({
        AttachmentId: att.AttachmentId,
        Name: att.Name,
        Description: att.Description ?? '',
        FileLength: att.FileLength ?? 0,
        FileLink: att.FileLink ?? '',
        FileContentType: att.ContentType ?? 'application/octet-stream',
        FileContent: '', // intentionally empty for later file fetch
      })),
    };
  } catch (error) {
    console.error('❌ Error extracting record from API response:', error);
    return null;
  }
};
