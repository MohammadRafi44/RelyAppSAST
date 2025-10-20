import { DocumentType } from '@core/types/DocumentType';

/**
 * Helper function to get document key from DocumentType enum
 */
export const getDocumentKey = (documentType: DocumentType): string => {
  return documentType.toLowerCase().replace(/\s+/g, '');
};

export interface DocumentDetail {
  label: string;
  value: string;
}

export interface DocumentFile {
  name: string;
  type: 'image' | 'pdf' | 'document';
}

export interface CollectButton {
  text: string;
  isVisible: boolean;
  action: 'collect' | 'request' | 'renew' | 'update';
}

export interface DocumentData {
  id: string;
  title: string;
  collectButton?: CollectButton;
}

export const documentDetailsData: Record<string, DocumentData> = {
  [getDocumentKey(DocumentType.PASSPORT)]: {
    id: 'passport',
    title: DocumentType.PASSPORT,
    collectButton: {
      text: 'Collect your passport',
      isVisible: true,
      action: 'collect',
    },
  },
  [getDocumentKey(DocumentType.EMIRATES_ID)]: {
    id: 'emiratesId',
    title: DocumentType.EMIRATES_ID,
    collectButton: {
      text: 'Collect your Emirates ID',
      isVisible: false,
      action: 'collect',
    },
  },
  visa: {
    id: 'visa',
    title: 'My Visa',
  },
  driverslicense: {
    id: 'driversLicense',
    title: DocumentType.DRIVERS_LICENSE,
  },
  workpermit: {
    id: 'workPermit',
    title: DocumentType.WORK_PERMIT,
  },
  salaryCertificate: {
    id: 'salaryCertificate',
    title: 'My Salary Certificate',
  },
  iloe: {
    id: 'iloe',
    title: DocumentType.ILOE,
  },
};

// Map document titles to their data keys for easy lookup
export const getDocumentKeyFromTitle = (title: string): string => {
  const titleMap: Record<string, string> = {
    Passport: 'passport',
    'Emirates ID': 'emiratesId',
    Visa: 'visa',
    "Driver's license": 'driversLicense',
    'Work permit': 'workPermit',
    'Salary certificate': 'salaryCertificate',
    ILOE: 'iloe',
    'Education certificate': 'educationCertificate',
  };

  return titleMap[title] || 'workPermit';
};
