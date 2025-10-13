/**
 * Utility functions for record data transformation
 */

// Utility function to validate file format
export const isValidFileFormat = (fileName: string): boolean => {
  const validFormats = ['jpg', 'jpeg', 'png', 'gif', 'pdf', 'doc', 'docx'];
  const fileExtension = fileName?.split('.').pop()?.toLowerCase();
  return fileExtension ? validFormats.includes(fileExtension) : false;
};

// Utility function to validate file size (2MB limit)
export const isValidFileSize = (fileSize: number): boolean => {
  const maxSizeInBytes = 2 * 1024 * 1024; // 2MB in bytes
  return fileSize <= maxSizeInBytes;
};

// Utility function to validate maximum file count (2 files max)
export const isValidFileCount = (fileCount: number): boolean => {
  return fileCount <= 2;
};

// Utility function to get file size in MB
export const getFileSizeInMB = (fileSize: number): number => {
  return fileSize / (1024 * 1024);
};

export interface RecordData {
  RecordId: string;
  RecordNumber: string;
  ValidFrom: string;
  ValidTo: string;
  IssuingCountryName: string;
  PlaceOfBirth: string;
  Attachments?: Array<{
    AttachmentId: number;
    Name: string;
    FileContentType: string;
    FileContent: string;
  }>;
}

export interface UpdateRecordPayload {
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

/**
 * Transform form data to update record payload with dynamic attachment mapping
 */
export const transformFormDataToUpdatePayload = (
  formData: any,
  recordData: RecordData,
  capturedImages: CapturedImage[] = [],
): UpdateRecordPayload => {
  // Get all existing attachment IDs from record data
  const existingAttachments = recordData?.Attachments || [];

  const validAttachments: Array<{
    AttachmentId: number;
    FileLength: number;
    Name: string;
    FileContentType: string;
    FileContent: string;
  }> = [];

  // Process each captured image and map it to existing attachment IDs
  capturedImages.forEach((image, index) => {
    // Get the corresponding existing attachment ID
    const existingAttachment = existingAttachments[index];

    if (!existingAttachment) {
      return;
    }

    const existingAttachmentId = existingAttachment.AttachmentId;

    // Ensure file name has proper extension
    let fileName = image.fileName;
    if (!fileName.endsWith('.jpg') && !fileName.endsWith('.jpg')) {
      fileName = fileName.endsWith('.') ? `${fileName}jpg` : `${fileName}.jpg`;
    }

    // Ensure MIME type is correct
    let mimeType = image.mimeType;
    if (!mimeType || !mimeType.startsWith('image/')) {
      mimeType = 'image/jpg';
    }

    // Validate base64 content
    if (!image.base64 || image.base64.length === 0) {
      console.error('Invalid base64 content for attachment:', image.fileName);
      return;
    }

    // Ensure base64 is properly formatted (no data URL prefix)
    let cleanBase64 = image.base64;
    if (cleanBase64.includes(',')) {
      cleanBase64 = cleanBase64.split(',')[1]; // Remove data:image/jpeg;base64, prefix
    }

    validAttachments.push({
      AttachmentId: existingAttachmentId, // Use existing ID from record data
      FileLength: cleanBase64.length,
      Name: fileName,
      FileContentType: mimeType,
      FileContent: cleanBase64,
    });
  });

  console.log(
    'transformFormDataToUpdatePayload - Final validAttachments:',
    validAttachments,
  );

  return {
    IssuingCountryName: formData.issuingCountry,
    RecordType: 'Passport',
    RecordNumber: formData.passportNumber,
    ValidFrom: formData.issueDate,
    ValidTo: formData.expiryDate,
    Attachments: validAttachments, // Dynamic attachments based on captured images
  };
};

/**
 * Get attachment ID for a specific image position (front/back)
 */
export const getAttachmentIdForPosition = (
  recordData: RecordData,
  position: 'front' | 'back' = 'front',
): number | null => {
  const attachments = recordData?.Attachments || [];

  if (position === 'front') {
    return attachments[0]?.AttachmentId || null;
  } else if (position === 'back') {
    return attachments[1]?.AttachmentId || null;
  }

  return null;
};

/**
 * Get all available attachment IDs from record data
 */
export const getAllAttachmentIds = (recordData: RecordData): number[] => {
  return recordData?.Attachments?.map(att => att.AttachmentId) || [];
};

/**
 * Map captured images to their corresponding attachment IDs
 */
export const mapImagesToAttachmentIds = (
  capturedImages: CapturedImage[],
  recordData: RecordData,
): Array<{ image: CapturedImage; attachmentId: number }> => {
  const attachments = recordData?.Attachments || [];
  const mappedImages: Array<{ image: CapturedImage; attachmentId: number }> =
    [];

  capturedImages.forEach((image, index) => {
    const attachment = attachments[index];
    if (attachment) {
      mappedImages.push({
        image,
        attachmentId: attachment.AttachmentId,
      });
    }
  });

  return mappedImages;
};

/**
 * Extract record data from API response
 */
export const extractRecordFromApiResponse = (
  apiResponse: any,
): RecordData | null => {
  try {
    if (apiResponse?.Data?.Records && apiResponse.Data.Records.length > 0) {
      const record = apiResponse.Data.Records[0];
      return {
        RecordId: record.RecordId,
        RecordNumber: record.RecordNumber,
        ValidFrom: record.ValidFrom,
        ValidTo: record.ValidTo,
        IssuingCountryName: record.IssuingCountryName,
        PlaceOfBirth: record.PlaceOfBirth,
        Attachments: record.Attachments?.map((att: any) => ({
          AttachmentId: att.AttachmentId,
          FileLength: att.FileLength || 0,
          Name: att.Name,
          FileContentType: att.ContentType || 'application/octet-stream',
          FileContent: '', // File content is not retrieved in this API
        })),
      };
    }
  } catch (error) {
    console.error('Error extracting record from API response:', error);
  }
  return null;
};
