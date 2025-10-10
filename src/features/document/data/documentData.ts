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
  files: DocumentFile[];
  details: DocumentDetail[];
  collectButton?: CollectButton;
}

export const documentDetailsData: Record<string, DocumentData> = {
  [getDocumentKey(DocumentType.PASSPORT)]: {
    id: 'passport',
    title: DocumentType.PASSPORT,
    files: [
      { name: 'passport.jpg', type: 'image' },
      { name: 'passport.jpg', type: 'image' },
    ],
    collectButton: {
      text: 'Collect your passport',
      isVisible: true,
      action: 'collect',
    },
    details: [
      { label: 'Passport Number', value: '9712341233242' },
      { label: 'Country', value: 'Pakistan' },
      { label: 'Issue Date', value: '10/01/2020' },
      { label: 'Expiry Date', value: '10/01/2030' },
      { label: 'Nationality', value: 'PAK' },
      { label: 'Card Version', value: '3.0' },
    ],
  },
  [getDocumentKey(DocumentType.EMIRATES_ID)]: {
    id: 'emiratesId',
    title: DocumentType.EMIRATES_ID,
    files: [
      { name: 'emirates_id_front.jpg', type: 'image' },
      { name: 'emirates_id_back.jpg', type: 'image' },
    ],
    collectButton: {
      text: 'Collect your Emirates ID',
      isVisible: false,
      action: 'collect',
    },
    details: [
      { label: 'Full Name', value: 'Salem Haddad' },
      { label: 'ID Number', value: '784-1985-1234567-8' },
      { label: 'Issue Date', value: '10/01/2020' },
      { label: 'Expiry Date', value: '10/01/2030' },
      { label: 'Nationality', value: 'PAK' },
      { label: 'Card Version', value: '3.0' },
    ],
  },
  visa: {
    id: 'visa',
    title: 'My Visa',
    files: [{ name: 'visa_page.jpg', type: 'image' }],
    details: [
      { label: 'Full Name', value: 'Salem Haddad' },
      { label: 'Visa Number', value: 'UAE123456789' },
      { label: 'Visa Type', value: 'Employment Visa' },
      { label: 'Issue Date', value: '20/06/2022' },
      { label: 'Expiry Date', value: '20/06/2025' },
      { label: 'Sponsor', value: 'ABC Company LLC' },
      { label: 'Status', value: 'Active' },
    ],
  },
  driversLicense: {
    id: 'driversLicense',
    title: "Driver's License",
    files: [
      { name: 'license_front.jpg', type: 'image' },
      { name: 'license_back.jpg', type: 'image' },
    ],
    details: [
      { label: 'Full Name', value: 'Salem Haddad' },
      { label: 'License Number', value: 'DL123456789' },
      { label: 'License Class', value: 'Light Vehicle' },
      { label: 'Issue Date', value: '05/09/2021' },
      { label: 'Expiry Date', value: '05/09/2031' },
      { label: 'Blood Group', value: 'O+' },
    ],
  },
  workPermit: {
    id: 'workPermit',
    title: 'Work Permit',
    files: [
      { name: 'wp.jpg', type: 'image' },
      { name: 'wp.jpg', type: 'image' },
    ],
    details: [
      { label: 'Name & Surname', value: 'Salem Haddad' },
      { label: 'To date', value: '9712341233242' },
      { label: 'Expiration date', value: '18/07/2022' },
      { label: 'Updated', value: '12/04/2025' },
      { label: 'Nationality', value: 'PAK' },
    ],
  },
  educationCertificate: {
    id: 'educationCertificate',
    title: 'Education Certificate',
    files: [
      { name: 'wp.jpg', type: 'image' },
      { name: 'wp.jpg', type: 'image' },
    ],
    details: [
      { label: 'Name & Surname', value: 'Salem Haddad' },
      { label: 'To date', value: '9712341233242' },
      { label: 'Expiration date', value: '18/07/2022' },
      { label: 'Updated', value: '12/04/2025' },
      { label: 'Nationality', value: 'PAK' },
    ],
  },
  salaryCertificate: {
    id: 'salaryCertificate',
    title: 'My Salary Certificate',
    files: [{ name: 'salary_cert_2025.pdf', type: 'pdf' }],
    details: [
      { label: 'Employee Name', value: 'Salem Haddad' },
      { label: 'Employee ID', value: 'EMP001234' },
      { label: 'Basic Salary', value: 'AED 15,000' },
      { label: 'Total Salary', value: 'AED 18,500' },
      { label: 'Issue Date', value: '15/05/2025' },
      { label: 'Valid Until', value: '15/05/2026' },
    ],
  },
  iloe: {
    id: 'iloe',
    title: 'ILOE',
    files: [{ name: 'iloe_certificate.pdf', type: 'pdf' }],
    details: [
      { label: 'Employee Name', value: 'Salem Haddad' },
      { label: 'Employee ID', value: 'EMP001234' },
      { label: 'Position', value: 'Software Engineer' },
      { label: 'Department', value: 'IT Department' },
      { label: 'Issue Date', value: '01/01/2025' },
      { label: 'Status', value: 'Updated' },
    ],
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
