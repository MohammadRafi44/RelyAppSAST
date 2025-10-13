import * as yup from 'yup';

export const documentFormSchema = yup.object().shape({
  passportNumber: yup
    .string()
    .required('Passport number is required')
    .min(6, 'Passport number must be at least 6 characters')
    .max(20, 'Passport number cannot exceed 20 characters'),

  issueDate: yup
    .string()
    .required('Issue date is required')
    .test('valid-date', 'Please enter a valid date', function (value) {
      if (!value) return false;
      const date = new Date(value);
      return !isNaN(date.getTime());
    })
    .test('not-future', 'Issue date cannot be in the future', function (value) {
      if (!value) return true;
      const date = new Date(value);
      return date <= new Date();
    }),

  expiryDate: yup
    .string()
    .required('Expiry date is required')
    .test('valid-date', 'Please enter a valid date', function (value) {
      if (!value) return false;
      const date = new Date(value);
      return !isNaN(date.getTime());
    })
    .test(
      'after-issue',
      'Expiry date must be after issue date',
      function (value) {
        const { issueDate } = this.parent;
        if (!value || !issueDate) return true;
        const expiryDate = new Date(value);
        const issueDateObj = new Date(issueDate);
        return expiryDate > issueDateObj;
      },
    ),

  issuingCountry: yup.string().required('Issuing country is required'),

  placeOfBirth: yup
    .string()
    .required('Place of birth is required')
    .min(2, 'Place of birth must be at least 2 characters')
    .max(100, 'Place of birth cannot exceed 100 characters'),
});

export type DocumentFormData = yup.InferType<typeof documentFormSchema>;
