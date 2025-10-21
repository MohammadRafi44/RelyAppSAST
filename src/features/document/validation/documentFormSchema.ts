import * as yup from 'yup';
import { DocumentType } from '@core/types/DocumentType';
import { t } from 'i18next';

const today = new Date();
today.setHours(0, 0, 0, 0);

// 🔹 Shared date validation rules
const issueDateValidation = yup
  .date()
  .typeError(t('uploadForm.fields.issueDate.errorInvalid'))
  .required(t('uploadForm.fields.issueDate.errorRequired'));

const expiryDateValidation = yup
  .date()
  .typeError(t('uploadForm.fields.expirationDate.errorInvalid'))
  .required(t('uploadForm.fields.expirationDate.errorRequired'))
  .min(today, t('uploadForm.fields.expirationDate.errorPast'))
  .when('issueDate', (issueDate: any, schema: any) => {
    if (issueDate) {
      return schema.min(
        issueDate,
        t('uploadForm.fields.expirationDate.errorAfterIssue'),
      );
    }
    return schema;
  });

const dateFields = {
  issueDate: issueDateValidation,
  expiryDate: expiryDateValidation,
};

// 🔹 Passport Schema
export const passportSchema = yup.object({
  passportNumber: yup
    .string()
    .required(t('uploadForm.fields.passportNumber.errorRequired'))
    .min(6, t('uploadForm.fields.passportNumber.errorMinLength'))
    .max(20, t('uploadForm.fields.passportNumber.errorMaxLength')),
  issuingCountry: yup
    .string()
    .required(t('uploadForm.fields.country.errorRequired')),
  placeOfBirth: yup
    .string()
    .required(t('uploadForm.fields.placeOfBirth.errorRequired')),
  ...dateFields,
});

// 🔹 Residence Visa Schema
export const residenceVisaSchema = yup.object({
  uidNumber: yup
    .string()
    .required(t('uploadForm.fields.uidNumber.errorRequired'))
    .length(15, t('uploadForm.fields.uidNumber.errorLength')),
  fileNumber: yup
    .string()
    .required(t('uploadForm.fields.fileNumber.errorRequired'))
    .matches(
      /^\d{3}\/\d{4}\/\d{1}\/\d{5}$/,
      t('uploadForm.fields.fileNumber.errorFormat'),
    ),
  visaSponsor: yup
    .string()
    .required(t('uploadForm.fields.visaSponsor.errorRequired')),
  issuingEmirate: yup
    .string()
    .required(t('uploadForm.fields.issuingEmirate.errorRequired')),
  ...dateFields,
});

// 🔹 Emirates ID Schema
export const emiratesIdSchema = yup.object({
  emiratesIdNumber: yup
    .string()
    .required(t('uploadForm.fields.emiratesIdNumber.errorRequired'))
    .matches(
      /^\d{3}-\d{4}-\d{7}-\d{1}$/,
      t('uploadForm.fields.emiratesIdNumber.errorFormat'),
    ),
  issuingEmirate: yup
    .string()
    .required(t('uploadForm.fields.issuingEmirate.errorRequired')),
  ...dateFields,
});

// 🔹 ILOE Schema
export const iloeSchema = yup.object({
  iloeNumber: yup
    .string()
    .required(t('uploadForm.fields.iloeNumber.errorRequired')),
  ...dateFields,
});

// 🔹 Driver's License Schema
export const driversLicenseSchema = yup.object({
  driversLicenseNumber: yup
    .string()
    .required(t('uploadForm.fields.driversLicenseNumber.errorRequired')),
  driversLicenseType: yup
    .string()
    .required(t('uploadForm.fields.driversLicenseType.errorRequired')),
  ...dateFields,
});

// 🔹 Schema map for lookup
export const schemaByDocumentType = {
  [DocumentType.PASSPORT]: passportSchema,
  [DocumentType.RESIDENCE_VISA]: residenceVisaSchema,
  [DocumentType.EMIRATES_ID]: emiratesIdSchema,
  [DocumentType.ILOE]: iloeSchema,
  [DocumentType.DRIVERS_LICENSE]: driversLicenseSchema,
};
