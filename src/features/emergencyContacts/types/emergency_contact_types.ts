export interface EmergencyContact {
  id: string;
  firstName: string;
  lastName: string;
  country: string;
  countryCode: string;
  prefix: string;
  mobileNumber: string;
  relationshipStatus: string;
  type: 'UAE' | 'International';
  createdAt: string;
  updatedAt: string;
}

export interface EmergencyContactFormData {
  firstName: string;
  lastName: string;
  country: string;
  countryCode: string;
  prefix: string;
  mobileNumber: string;
  relationshipStatus: string;
}
