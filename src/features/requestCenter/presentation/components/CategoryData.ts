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

export const getCategories = (t: TFunction<'translation'>) => [
  {
    "Message": "HelpDesk Category Types Retrieved successfully",
    "Data": {
        "Id": 1,
        "Name": "HelpDesk Category Types",
        "DisplayName": "HelpDesk Category Types",
        "SORId": null,
        "SORCode": "categories",
        "Description": "This contain List of Values for HelpDesk Service Category",
        "Items": [{
            "Id": 1,
            "Name": "Payroll issue",
            "DisplayName": "Payroll issue",
            "SORId": 0,
            "SORCode": "PAYROLL_ISSUE",
            "Description": "Issues related to payroll processing, salary payments, and compensation",
            "SubItems": [{
                "Id": 1,
                "Name": "Incorrect Salary",
                "DisplayName": "Incorrect Salary",
                "SORId": 0,
                "SORCode": "Incorrect Salary",
                "Description": "Salary amount is incorrect or miscalculated"
            }, {
                "Id": 2,
                "Name": "Missing Payments",
                "DisplayName": "Missing Payments",
                "SORId": 0,
                "SORCode": "Missing Payments",
                "Description": "Payments not received or missing from salary"
            }, {
                "Id": 3,
                "Name": "Payslip Issue",
                "DisplayName": "Payslip Issue",
                "SORId": 0,
                "SORCode": "Payslip Issue",
                "Description": "Problem with payslip generation or details"
            }, {
                "Id": 4,
                "Name": "Request for Payslip",
                "DisplayName": "Request for Payslip",
                "SORId": 0,
                "SORCode": "Request for Payslip",
                "Description": "Request to generate or resend payslip"
            }, {
                "Id": 5,
                "Name": "Outstandings",
                "DisplayName": "Outstandings",
                "SORId": 0,
                "SORCode": "Outstandings",
                "Description": "Pending dues or outstanding salary amounts"
            }, {
                "Id": 6,
                "Name": "Fines \u0026 Deductions",
                "DisplayName": "Fines \u0026 Deductions",
                "SORId": 0,
                "SORCode": "Fines \u0026 Deductions",
                "Description": "Queries related to fines or deductions from salary"
            }, {
                "Id": 7,
                "Name": "Others",
                "DisplayName": "Others",
                "SORId": 0,
                "SORCode": "Others",
                "Description": "Other payroll-related concerns not listed above"
            }]
        }, {
            "Id": 2,
            "Name": "Onboarding Queries",
            "DisplayName": "Onboarding Queries",
            "SORId": 0,
            "SORCode": "ONBOARDING_QUERIES",
            "Description": "Questions and support related to new employee onboarding process",
            "SubItems": [{
                "Id": 8,
                "Name": "C3 Card Collection",
                "DisplayName": "C3 Card Collection",
                "SORId": 0,
                "SORCode": "C3 Card Collection",
                "Description": "Queries related to C3 card collection process"
            }, {
                "Id": 9,
                "Name": "Create / Update Bank Details",
                "DisplayName": "Create / Update Bank Details",
                "SORId": 0,
                "SORCode": "Create / Update Bank Details",
                "Description": "Requests to create or update employee bank details"
            }, {
                "Id": 10,
                "Name": "Medical Test, Tawjeeh \u0026 Biometrics, Status",
                "DisplayName": "Medical Test, Tawjeeh \u0026 Biometrics, Status",
                "SORId": 0,
                "SORCode": "Medical Test, Tawjeeh \u0026 Biometrics, Status",
                "Description": "Inquiries regarding medical test, Tawjeeh, or biometrics status"
            }, {
                "Id": 11,
                "Name": "How do I get a certificate of good conduct?",
                "DisplayName": "How do I get a certificate of good conduct?",
                "SORId": 0,
                "SORCode": "How do I get a certificate of good conduct?",
                "Description": "Guidance for obtaining a certificate of good conduct"
            }]
        }, {
            "Id": 3,
            "Name": "General Queries",
            "DisplayName": "General Queries",
            "SORId": 0,
            "SORCode": "GENERAL_QUERIES",
            "Description": "General HR inquiries and miscellaneous questions",
            "SubItems": [{
                "Id": 12,
                "Name": "Application of Police Clearance Certification (PCC)",
                "DisplayName": "Application of Police Clearance Certification (PCC)",
                "SORId": 0,
                "SORCode": "Application of Police Clearance Certification (PCC)",
                "Description": "Assistance with applying for Police Clearance Certificate (PCC)"
            }, {
                "Id": 13,
                "Name": "Request for Documents - Passport / Emirates ID / IQAMA and other IDs",
                "DisplayName": "Request for Documents - Passport / Emirates ID / IQAMA and other IDs",
                "SORId": 0,
                "SORCode": "Request for Document copy - Passport / Emirates ID / IQAMA and other IDs",
                "Description": "Requests related to official documents such as Passport, Emirates ID, or IQAMA"
            }, {
                "Id": 14,
                "Name": "How to collect passport in case of an emergency",
                "DisplayName": "How to collect passport in case of an emergency",
                "SORId": 0,
                "SORCode": "How to collect passport in case of an emergency",
                "Description": "Guidelines for collecting passport urgently in case of emergency"
            }, {
                "Id": 15,
                "Name": "How to submit resignation",
                "DisplayName": "How to submit resignation",
                "SORId": 0,
                "SORCode": "How to submit resignation",
                "Description": "Procedure for submitting resignation or ending employment"
            }, {
                "Id": 16,
                "Name": "How to claim business expense",
                "DisplayName": "How to claim business expense",
                "SORId": 0,
                "SORCode": "How to claim business expense",
                "Description": "Process for submitting and claiming business expenses"
            }, {
                "Id": 17,
                "Name": "Request for Employment Certificate",
                "DisplayName": "Request for Employment Certificate",
                "SORId": 0,
                "SORCode": "Request for Employment Certificate",
                "Description": "Request to issue employment verification certificate"
            }, {
                "Id": 18,
                "Name": "Request for Salary Transfer Letter",
                "DisplayName": "Request for Salary Transfer Letter",
                "SORId": 0,
                "SORCode": "Request for Salary Transfer Letter",
                "Description": "Request for official salary transfer letter for banking or financial purposes"
            }]
        }, {
            "Id": 4,
            "Name": "Benefits Inquiries",
            "DisplayName": "Benefits Inquiries",
            "SORId": 0,
            "SORCode": "BENEFITS_INQUIRIES",
            "Description": "Questions regarding employee benefits, insurance, and perks",
            "SubItems": [{
                "Id": 19,
                "Name": "Health Insurance Category",
                "DisplayName": "Health Insurance Category",
                "SORId": 0,
                "SORCode": "Health Insurance Category",
                "Description": "Queries related to employee health insurance category or plan type"
            }, {
                "Id": 20,
                "Name": "Hospitals/Clinics Coverage",
                "DisplayName": "Hospitals/Clinics Coverage",
                "SORId": 0,
                "SORCode": "Hospitals/clinics coverage",
                "Description": "Information regarding covered hospitals or clinics under health insurance"
            }, {
                "Id": 21,
                "Name": "Others",
                "DisplayName": "Others",
                "SORId": 0,
                "SORCode": "Others",
                "Description": "Other benefit-related inquiries not listed above"
            }]
        }, {
            "Id": 5,
            "Name": "Absences",
            "DisplayName": "Absences",
            "SORId": 0,
            "SORCode": "ABSENCES",
            "Description": "Leave management, time-off requests, and absence tracking",
            "SubItems": [{
                "Id": 22,
                "Name": "Leave Modification",
                "DisplayName": "Leave Modification",
                "SORId": 0,
                "SORCode": "Leave Modification",
                "Description": "Requests to modify or change previously applied leave details"
            }, {
                "Id": 23,
                "Name": "How to apply Leave",
                "DisplayName": "How to apply Leave",
                "SORId": 0,
                "SORCode": "How to apply Leave",
                "Description": "Guidance on how to apply for a leave through the system"
            }, {
                "Id": 24,
                "Name": "Leaves Eligibility",
                "DisplayName": "Leaves Eligibility",
                "SORId": 0,
                "SORCode": "Leaves Eligibility",
                "Description": "Information about eligibility and types of leaves available"
            }, {
                "Id": 25,
                "Name": "Leave Balance",
                "DisplayName": "Leave Balance",
                "SORId": 0,
                "SORCode": "Leave Balance",
                "Description": "Queries regarding available leave balance or remaining days"
            }, {
                "Id": 26,
                "Name": "How to update my duty resumption",
                "DisplayName": "How to update my duty resumption",
                "SORId": 0,
                "SORCode": "How to update my duty resumption",
                "Description": "Guidance on updating duty resumption after returning from leave"
            }, {
                "Id": 27,
                "Name": "Others",
                "DisplayName": "Others",
                "SORId": 0,
                "SORCode": "Others",
                "Description": "Other absence or leave-related concerns not listed above"
            }]
        }, {
            "Id": 6,
            "Name": "Employee Relations",
            "DisplayName": "Employee Relations",
            "SORId": 0,
            "SORCode": "EMPLOYEE_RELATIONS",
            "Description": "Workplace relationships, conflicts, and employee engagement matters",
            "SubItems": [{
                "Id": 28,
                "Name": "Conflict Resolution",
                "DisplayName": "Conflict Resolution",
                "SORId": 0,
                "SORCode": "Conflict Resolution",
                "Description": "Requests or guidance related to resolving workplace conflicts"
            }, {
                "Id": 29,
                "Name": "Grievance/Disputes",
                "DisplayName": "Grievance/Disputes",
                "SORId": 0,
                "SORCode": "Grievance/Disputes",
                "Description": "Formal complaints or disputes raised by employees"
            }, {
                "Id": 30,
                "Name": "Whistle Blowing",
                "DisplayName": "Whistle Blowing",
                "SORId": 0,
                "SORCode": "Whistle Blowing",
                "Description": "Reports of misconduct, violations, or unethical behavior within the organization"
            }]
        }, {
            "Id": 7,
            "Name": "Performance Management",
            "DisplayName": "Performance Management",
            "SORId": 0,
            "SORCode": "PERFORMANCE_MANAGEMENT",
            "Description": "Performance reviews, appraisals, and goal management",
            "SubItems": [{
                "Id": 31,
                "Name": "Performance Reviews Concerns",
                "DisplayName": "Performance Reviews Concerns",
                "SORId": 0,
                "SORCode": "Performance Reviews Concerns",
                "Description": "Queries or concerns related to employee performance reviews or evaluations"
            }]
        }, {
            "Id": 8,
            "Name": "Learning \u0026 Development",
            "DisplayName": "Learning \u0026 Development",
            "SORId": 0,
            "SORCode": "LEARNING_DEVELOPMENT",
            "Description": "Training programs, skill development, and career growth",
            "SubItems": [{
                "Id": 32,
                "Name": "Training Programmes - Feedback",
                "DisplayName": "Training Programmes - Feedback",
                "SORId": 0,
                "SORCode": "Training Programmes - Feedback",
                "Description": "Feedback or suggestions regarding training and development programs"
            }, {
                "Id": 33,
                "Name": "Others",
                "DisplayName": "Others",
                "SORId": 0,
                "SORCode": "Others",
                "Description": "Other learning or training-related queries not listed above"
            }]
        }, {
            "Id": 9,
            "Name": "Recruitment Queries",
            "DisplayName": "Recruitment Queries",
            "SORId": 0,
            "SORCode": "RECRUITMENT_QUERIES",
            "Description": "Hiring process, job applications, and recruitment-related questions",
            "SubItems": [{
                "Id": 34,
                "Name": "Internal Job Applications",
                "DisplayName": "Internal Job Applications",
                "SORId": 0,
                "SORCode": "Internal Job Applications",
                "Description": "Queries about internal job postings or applications"
            }, {
                "Id": 35,
                "Name": "Others",
                "DisplayName": "Others",
                "SORId": 0,
                "SORCode": "Others",
                "Description": "Other recruitment-related queries not listed above"
            }]
        }, {
            "Id": 10,
            "Name": "Workplace Safety",
            "DisplayName": "Workplace Safety",
            "SORId": 0,
            "SORCode": "WORKPLACE_SAFETY",
            "Description": "Health and safety concerns, incidents, and compliance",
            "SubItems": [{
                "Id": 36,
                "Name": "Accident Reporting",
                "DisplayName": "Accident Reporting",
                "SORId": 0,
                "SORCode": "Accident Reporting",
                "Description": "Reporting workplace accidents or injuries"
            }, {
                "Id": 37,
                "Name": "Hazard Identification",
                "DisplayName": "Hazard Identification",
                "SORId": 0,
                "SORCode": "Hazard Identification",
                "Description": "Reporting unsafe conditions or potential hazards at the workplace"
            }, {
                "Id": 38,
                "Name": "Others",
                "DisplayName": "Others",
                "SORId": 0,
                "SORCode": "Others",
                "Description": "Other safety-related issues not listed above"
            }]
        }, {
            "Id": 11,
            "Name": "Offboarding Queries",
            "DisplayName": "Offboarding Queries",
            "SORId": 0,
            "SORCode": "OFFBOARDING_QUERIES",
            "Description": "Employee exit process, resignations, and termination procedures",
            "SubItems": [{
                "Id": 39,
                "Name": "Visa Cancellation Status",
                "DisplayName": "Visa Cancellation Status",
                "SORId": 0,
                "SORCode": "Visa Cancellation Status",
                "Description": "Inquiries related to the status or timeline of visa cancellation"
            }, {
                "Id": 40,
                "Name": "Final Settlement/Gratuity Query",
                "DisplayName": "Final Settlement/Gratuity Query",
                "SORId": 0,
                "SORCode": "Final Settlement/ Gratuity query",
                "Description": "Questions regarding final settlement, gratuity, or end-of-service benefits"
            }, {
                "Id": 41,
                "Name": "Will the company book my offboarding airticket if I go back to my home country?",
                "DisplayName": "Will the company book my offboarding airticket if I go back to my home country?",
                "SORId": 0,
                "SORCode": "Will the company book my offboarding airticket if I go back to my home country ?",
                "Description": "Clarification regarding company-provided air tickets during offboarding"
            }, {
                "Id": 42,
                "Name": "How can I collect my Experience Letter",
                "DisplayName": "How can I collect my Experience Letter",
                "SORId": 0,
                "SORCode": "How can I collect my Experience Letter",
                "Description": "Guidelines on collecting the experience or service completion letter"
            }, {
                "Id": 43,
                "Name": "How to collect passport once visa is cancelled?",
                "DisplayName": "How to collect passport once visa is cancelled?",
                "SORId": 0,
                "SORCode": "How to collect passport once visa is cancelled?",
                "Description": "Process for collecting passport after visa cancellation"
            }, {
                "Id": 44,
                "Name": "Others",
                "DisplayName": "Others Offboarding",
                "SORId": 0,
                "SORCode": "Others Offboarding",
                "Description": "Other offboarding-related queries not listed above"
            }]
        }, {
            "Id": 12,
            "Name": "Policy, SOP and Guidelines",
            "DisplayName": "Policy, SOP and Guidelines",
            "SORId": 0,
            "SORCode": "POLICY_SOP_AND_GUIDELINES",
            "Description": "Company policies, standard operating procedures, and guideline documentation",
            "SubItems": [{
                "Id": 45,
                "Name": "Policy Concerns",
                "DisplayName": "Policy Concerns",
                "SORId": 0,
                "SORCode": "Policy Concerns",
                "Description": "Queries or clarifications related to organizational policies or standard procedures"
            }, {
                "Id": 46,
                "Name": "Others",
                "DisplayName": "Others",
                "SORId": 0,
                "SORCode": "Others",
                "Description": "Other policy or guideline-related queries not listed above"
            }]
        }]
    },
    "ErrorDetails": null,
    "IsDownStreamError": false,
    "IsPartialSuccess": false
}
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
