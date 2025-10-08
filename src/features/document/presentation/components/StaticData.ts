import {
  DocPassportIcon,
  DocIdIcons,
  DocVisaIcon,
  DocLicenseIcon,
  DocCertificateIcon,
  DocSupportIcon,
  DocWorkPermitIcon,
} from '@assets/svgs';
import routes from '@routes/routes';
import { TFunction } from 'i18next';

export const getSections = (t: TFunction<'translation'>) => [
  {
    id: '1',
    title: t('myDocuments.sections.documents'),
    data: [
      {
        id: 'd1',
        title: t('myDocuments.documents.passport.title'),
        subtitle: t('myDocuments.documents.passport.subtitle', { months: 12 }),
        icon: DocPassportIcon,
      },
      {
        id: 'd2',
        title: t('myDocuments.documents.emiratesId.title'),
        subtitle: t('myDocuments.documents.emiratesId.subtitle', { months: 8 }),
        icon: DocIdIcons,
      },
      {
        id: 'd3',
        title: t('myDocuments.documents.visa.title'),
        subtitle: t('myDocuments.documents.visa.subtitle', { months: 16 }),
        icon: DocVisaIcon,
      },
      {
        id: 'd4',
        title: t('myDocuments.documents.driversLicense.title'),
        subtitle: t('myDocuments.documents.driversLicense.subtitle', {
          months: 16,
        }),
        icon: DocLicenseIcon,
      },
    ],
  },
  {
    id: '2',
    title: t('myDocuments.sections.certificates'),
    data: [
      {
        id: 'c1',
        title: t('myDocuments.certificates.salaryCertificate.title'),
        subtitle: t('myDocuments.certificates.salaryCertificate.subtitle', {
          date: 'May 2025',
        }),
        icon: DocCertificateIcon,
        routes: routes.SALARY_CERTIFICATE_SCREEN,
      },
      {
        id: 'c2',
        title: t('myDocuments.certificates.iloe.title'),
        subtitle: t('myDocuments.certificates.iloe.subtitle'),
        icon: DocSupportIcon,
        routes: routes.SALARY_CERTIFICATE_SCREEN,
      },
      {
        id: 'c3',
        title: t('myDocuments.certificates.workPermit.title'),
        subtitle: t('myDocuments.certificates.workPermit.subtitle', {
          year: '2014',
        }),
        icon: DocWorkPermitIcon,
        routes: routes.SALARY_CERTIFICATE_SCREEN,
      },
    ],
  },
];

export const getUploadTips = (t: TFunction) => [
  {
    id: 'tip1',
    text: t('uploadDocument.tips.tip1'),
  },
  {
    id: 'tip2',
    text: t('uploadDocument.tips.tip2'),
  },
  {
    id: 'tip3',
    text: t('uploadDocument.tips.tip3'),
  },
];
