export const DOCUMENT_FIELD_CONFIG: Record<string, any[]> = {
  /** ------------------------------------------------------
   * 🛂 EMIRATES ID
   * ------------------------------------------------------ */
  EMIRATES_ID: [
    {
      name: 'emiratesIdNumber',
      type: 'text',
      label: 'Emirates ID Number',
      placeholder: 'Enter 15-digit Emirates ID (xxx-xxxx-xxxxxxx-x)',
      rules: {
        required: 'Emirates ID Number is mandatory',
        minLength: 15,
        maxLength: 15,
        pattern: {
          value: /^\d{3}-\d{4}-\d{7}-\d{1}$/,
          message: 'Invalid Emirates ID format. Use xxx-xxxx-xxxxxxx-x',
        },
      },
    },
    {
      name: 'issueDate',
      type: 'date',
      label: 'Issue Date',
      placeholder: 'Select Emirates ID Issue Date',
      rules: { required: 'Issue Date is mandatory' },
    },
    {
      name: 'expiryDate',
      type: 'date',
      label: 'Expiry Date',
      placeholder: 'Select Emirates ID Expiry Date',
      rules: { required: 'Expiry Date is mandatory' },
    },
    {
      name: 'issuingEmirate',
      type: 'dropdown',
      label: 'Issuing Emirate',
      placeholder: 'Select Issuing Emirate',
      rules: { required: 'Issuing Emirate is mandatory' },
    },
  ],

  /** ------------------------------------------------------
   * 🛂 RESIDENT VISA
   * ------------------------------------------------------ */
  RESIDENT_VISA: [
    {
      name: 'uIdNo',
      type: 'text',
      label: 'U ID No',
      placeholder: 'Enter 15-digit Emirates ID for Resident Visa',
      rules: {
        required: 'U ID No is mandatory',
        minLength: { value: 15, message: 'U ID No must be exactly 15 digits' },
        maxLength: { value: 15, message: 'U ID No must be exactly 15 digits' },
        pattern: {
          value: /^\d{15}$/,
          message:
            'U ID No must contain only digits and be exactly 15 characters',
        },
      },
    },
    {
      name: 'issueDate',
      type: 'date',
      label: 'Issue Date',
      placeholder: 'Select Issue Date',
      rules: { required: 'Issue Date is mandatory' },
    },
    {
      name: 'expiryDate',
      type: 'date',
      label: 'Expiry Date',
      placeholder: 'Select Expiry Date',
      rules: { required: 'Expiry Date is mandatory' },
    },
    {
      name: 'fileNumber',
      type: 'text',
      label: 'File Number',
      placeholder: 'Format: xxx/xxxx/x/xxxxx',
      rules: {
        required: 'File Number is required',
        pattern: {
          value: /^\d{3}\/\d{4}\/\d{1}\/\d{5}$/,
          message: 'Invalid file number format',
        },
      },
    },
    {
      name: 'visaSponsor',
      type: 'dropdown',
      label: 'Visa Sponsor',
      placeholder: 'Select Sponsor',
      optionsSource: 'oracleFusionSponsors',
      rules: { required: 'Visa Sponsor is required' },
    },
    {
      name: 'issuingEmirate',
      type: 'dropdown',
      label: 'Issuing Emirate',
      placeholder: 'Select Emirate',
      optionsSource: 'oracleFusionEmirates',
      rules: { required: 'Issuing Emirate is required' },
    },
  ],

  /** ------------------------------------------------------
   * 🧾 ILOE DOCUMENT
   * ------------------------------------------------------ */
  ILOE: [
    {
      name: 'licenseNumber',
      type: 'text',
      label: 'License Number',
      placeholder: 'Enter 7-digit license number',
      rules: {
        required: 'License Number is mandatory',
        minLength: 7,
        maxLength: 7,
      },
    },
    {
      name: 'toDate',
      type: 'date',
      label: 'To Date',
      placeholder: 'Select start date',
      rules: { required: 'To Date is mandatory' },
    },
    {
      name: 'fromDate',
      type: 'date',
      label: 'From Date',
      placeholder: 'Select expiry date',
      rules: { required: 'From Date is mandatory' },
    },
  ],

  /** ------------------------------------------------------
   * 🪪 PASSPORT DOCUMENT
   * ------------------------------------------------------ */
  PASSPORT: [
    {
      name: 'passportNumber',
      type: 'text',
      label: 'Passport Number',
      placeholder: 'Enter Passport Number',
      rules: { required: 'Passport Number is required' },
    },
    {
      name: 'issueDate',
      type: 'date',
      label: 'Issue Date',
      placeholder: 'Select Passport Issue Date',
      rules: { required: 'Issue Date is mandatory' },
    },
    {
      name: 'expiryDate',
      type: 'date',
      label: 'Expiry Date',
      placeholder: 'Select Passport Expiry Date',
      rules: { required: 'Expiry Date is mandatory' },
    },
    {
      name: 'issuingCountry',
      type: 'countryDropdown',
      label: 'Issuing Country',
      placeholder: 'Select Country',
      optionsSource: 'oracleFusionCountries',
      rules: { required: 'Issuing Country is required' },
    },
    {
      name: 'placeOfBirth',
      type: 'text',
      label: 'Place of Birth',
      placeholder: 'Enter Place of Birth',
      rules: { required: 'Place of Birth is required' },
    },
  ],

  /** ------------------------------------------------------
   * 🚗 DRIVER’S LICENSE
   * ------------------------------------------------------ */
  DRIVERS_LICENSE: [
    {
      name: 'licenseNumber',
      type: 'text',
      label: 'License Number',
      placeholder: 'Enter 7-digit license number',
      rules: {
        required: 'License Number is mandatory',
        minLength: 7,
        maxLength: 7,
      },
    },
    {
      name: 'issueDate',
      type: 'date',
      label: 'Issue Date',
      placeholder: 'Select Issue Date',
      rules: { required: 'Issue Date is mandatory' },
    },
    {
      name: 'expiryDate',
      type: 'date',
      label: 'Expiry Date',
      placeholder: 'Select Expiry Date',
      rules: { required: 'Expiry Date is mandatory' },
    },
    {
      name: 'licenseType',
      type: 'text',
      label: 'Driver’s License Type',
      placeholder: 'UAE Driving License',
      viewOnly: true,
      rules: { required: 'License Type is mandatory' },
    },
  ],
};
