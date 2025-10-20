export interface DropdownItem {
  label: string;
  value: string;
}

// Valid Visa Sponsors from API
export const VISA_SPONSORS: DropdownItem[] = [
  { label: 'Golden Visa', value: 'Golden Visa' },
  { label: "Guardian's Visa", value: "Guardian's Visa" },
  { label: 'Others', value: 'Others' },
  { label: 'Visa - Agency', value: 'Visa - Agency' },
  { label: 'Visa - Company', value: 'Visa - Company' },
];

// Valid Issuing Emirates from API
export const ISSUING_EMIRATES: DropdownItem[] = [
  { label: 'Abu Dhabi', value: 'Abu Dhabi' },
  { label: 'Ajman', value: 'Ajman' },
  { label: 'Dubai', value: 'Dubai' },
  { label: 'Fujairah', value: 'Fujairah' },
  { label: 'Ras Al Khaima', value: 'Ras Al Khaima' },
  { label: 'Sharjah', value: 'Sharjah' },
  { label: 'Umm Al Quwain', value: 'Umm Al Quwain' },
];

// Dummy data for Visa Types
export const VISA_TYPES: DropdownItem[] = [
  { label: 'Employment Visa', value: 'EMPLOYMENT' },
  { label: 'Investor Visa', value: 'INVESTOR' },
  { label: 'Student Visa', value: 'STUDENT' },
  { label: 'Family Visa', value: 'FAMILY' },
  { label: 'Tourist Visa', value: 'TOURIST' },
  { label: 'Transit Visa', value: 'TRANSIT' },
  { label: 'Diplomatic Visa', value: 'DIPLOMATIC' },
];

// Function to get dropdown data based on field name
export const getDropdownData = (fieldName: string): DropdownItem[] => {
  switch (fieldName) {
    case 'visaSponsor':
      return VISA_SPONSORS;
    case 'issuingEmirate':
      return ISSUING_EMIRATES;
    case 'visaType':
      return VISA_TYPES;
    default:
      return [];
  }
};
