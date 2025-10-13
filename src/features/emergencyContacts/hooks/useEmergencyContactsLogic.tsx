import { useRef, useEffect } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@core/state/root_reducer";
import { useGetEmergencyContactsQuery, useUpdateEmergencyContactMutation, useCreateEmergencyContactMutation } from "../services/emergency_contacts_controller";
import { EmergencyContactData, UpdateEmergencyContactRequest, CreateEmergencyContactRequest } from "../types/api_types";

export const useEmergencyContactsLogic = () => {
 
  const { emergencyContacts } = useSelector(
    (state: RootState) => state.auth
  );

  const { employeeDetails } = useSelector(
    (state: RootState) => state.auth
  );

  const employeeNumber = employeeDetails?.EmployeeNumber || '';
  const {
    data: emergencyContactsData,
    isLoading: isApiLoading,
    error: apiError
  } = useGetEmergencyContactsQuery({
    employeeNumber,
    details: ['contactRelationships', 'names', 'phones']
  });

  const [updateEmergencyContact, { isLoading: isUpdatingContact }] = useUpdateEmergencyContactMutation();
  const [createEmergencyContact, { isLoading: isCreatingContact }] = useCreateEmergencyContactMutation();

  // Helper functions to extract data from API response
  const getUaeContact = (): EmergencyContactData | null => {
    if (!emergencyContacts?.EmergencyContacts?.length) return null;
    
    // Find first UAE contact from the list
    return emergencyContacts.EmergencyContacts.find(contact => 
      contact.Country === 'UAE' || contact.BirthCountry === 'AE'
    ) || null;
  };

  const getInternationalContact = (): EmergencyContactData | null => {
    if (!emergencyContacts?.EmergencyContacts?.length) return null;
    
    // Find first international contact from the list (top international contact)
    return emergencyContacts.EmergencyContacts.find(contact => 
      contact.Country !== 'UAE' && contact.BirthCountry !== 'AE'
    ) || null;
  };

  const getContactFullName = (contact: EmergencyContactData | null): string => {
    if (!contact?.NameInfo) return '';
    const { FirstName, LastName, MiddleName } = contact.NameInfo;
    return [FirstName, MiddleName, LastName].filter(Boolean).join(' ') || '';
  };

  const getContactPhoneNumber = (contact: EmergencyContactData | null): string => {
    if (!contact?.PhoneInfo?.length) return '';
    const primaryPhone = contact.PhoneInfo.find(phone => phone.IsPrimaryPhone);
    return primaryPhone?.Number || contact.PhoneInfo[0]?.Number || '';
  };

  const getContactCountryCode = (contact: EmergencyContactData | null): string => {
    if (!contact?.PhoneInfo?.length) return '';
    const primaryPhone = contact.PhoneInfo.find(phone => phone.IsPrimaryPhone);
    return primaryPhone?.CountryCode || contact.PhoneInfo[0]?.CountryCode || '';
  };

  const getContactRelationship = (contact: EmergencyContactData | null): string => {
    if (!contact?.RelationshipInfo?.length) return '';
    const emergencyRelation = contact.RelationshipInfo.find(rel => rel.IsEmergencyContact);
    return emergencyRelation?.Status || contact.RelationshipInfo[0]?.Status || '';
  };

  const getContactCountry = (contact: EmergencyContactData | null): string => {
    return contact?.Country || '';
  };

  const getTotalContactsCount = (): number => {
    return emergencyContacts?.TotalCount || 0;
  };

  const hasContacts = (): boolean => {
    return (emergencyContacts?.EmergencyContacts?.length || 0) > 0;
  };

  const isLoading = (): boolean => {
    return isApiLoading;
  };

  const hasError = (): boolean => {
    return !!apiError;
  };

  const getErrorMessage = (): string => {
    return (apiError as any)?.message || 'Failed to load emergency contacts';
  };

  // Helper function to convert form data to API format
  const convertFormDataToApiFormat = (
    contact: EmergencyContactData,
    formData: {
      firstName: string;
      lastName: string;
      country: string;
      countryCode: string;
      prefix: string;
      mobileNumber: string;
      relationshipStatus: string;
    }
  ): UpdateEmergencyContactRequest => {
    return {
      Id: employeeDetails?.EmployeeId?.toString() || '',
      contactId: contact.ContactId,
      employeeNumber: contact.EmployeeNumber, // Use the employee number from the contact data
      birthDate: contact.CreationDate, // Using creation date as birth date for now
      birthCountry: formData.country,
      creationDate: contact.CreationDate,
      names: [{
        Id: contact.NameInfo.Id,
        FirstName: formData.firstName,
        LastName: formData.lastName,
      }],
      contactRelationships: [{
        Id: contact.RelationshipInfo[0]?.Id || 0,
        Type: formData.relationshipStatus,
        LegislationCode: 'AE',
        IsEmergencyContact: true,
        IsPrimaryContact: false,
      }],
      phones: [{
        Id: contact.PhoneInfo[0]?.Id || 0,
        Type: 'Work Mobile Phone',
        CountryCode: formData.prefix.replace(/\D/g, ''), // Extract numeric part from prefix (e.g., '+971' -> '971')
        AreaCode: null,
        PhoneNumber: formData.mobileNumber.replace(/\D/g, ''), // Remove all non-digits
        Extension: null,
        PrimaryFlag: true,
      }],
    };
  };

  // Helper function to convert form data to create API format
  const convertFormDataToCreateApiFormat = (
    formData: {
      firstName: string;
      lastName: string;
      country: string;
      countryCode: string;
      prefix: string;
      mobileNumber: string;
      relationshipStatus: string;
    }
  ): any => {
    return {
      Id: employeeDetails?.EmployeeId,
      employeeNumber: employeeNumber,
  
      names: [{
        LegislationCode: 'AE',
        LastName: formData.lastName,
        FirstName: formData.firstName,
    
      }],
      contactRelationships: [{
        Type: formData.relationshipStatus,
      }],
      phones: [{
        Type: 'Work Mobile Phone',
        CountryCode: formData.prefix.replace(/\D/g, ''), // Extract numeric part from prefix (e.g., '+971' -> '971')
        PhoneNumber: formData.prefix.replace(/\D/g, '') + formData.mobileNumber.replace(/\D/g, ''), // Remove all non-digits
        PrimaryFlag: true,
        AreaCode: formData.prefix.replace(/\D/g, ''), // Use same numeric country code for area code
        Extension: '220', // Default extension - should be configurable
      }],
    };
  };

  // Function to update emergency contact
  const handleUpdateEmergencyContact = async (
    contact: EmergencyContactData,
    formData: {
      firstName: string;
      lastName: string;
      country: string;
      countryCode: string;
      prefix: string;
      mobileNumber: string;
      relationshipStatus: string;
    }
  ) => {
    try {
      const updateData = convertFormDataToApiFormat(contact, formData);
      const result = await updateEmergencyContact(updateData).unwrap();
      console.log('Emergency contact updated successfully:', result);
      return { success: true, data: result };
    } catch (error: any) {
      console.error('Failed to update emergency contact:', error);
      return {
        success: false,
        error: error?.data?.Message || error?.message || 'Failed to update emergency contact'
      };
    }
  };

  // Function to create emergency contact
  const handleCreateEmergencyContact = async (
    formData: {
      firstName: string;
      lastName: string;
      country: string;
      countryCode: string;
      prefix: string;
      mobileNumber: string;
      relationshipStatus: string;
    }
  ) => {
    try {
      const createData = convertFormDataToCreateApiFormat(formData);
      console.log('Create data:', createData);
      const result = await createEmergencyContact(createData).unwrap();
      console.log('Emergency contact created successfully:', result);
      return { success: true, data: result };
    } catch (error: any) {
      console.error('Failed to create emergency contact:', error);
      return {
        success: false,
        error: error?.data?.Message || error?.message || 'Failed to create emergency contact'
      };
    }
  };

  return {
    // Data
    emergencyContactsData: emergencyContacts,
    uaeContact: getUaeContact(),
    internationalContact: getInternationalContact(),
    totalContactsCount: getTotalContactsCount(),
    
        // Loading and Error States
        isLoading: isLoading(),
        hasError: hasError(),
        errorMessage: getErrorMessage(),
        isUpdatingContact,
        isCreatingContact,

        // Helper Functions
        getContactFullName,
        getContactPhoneNumber,
        getContactCountryCode,
        getContactRelationship,
        getContactCountry,
        hasContacts,

        // Update Functions
        handleUpdateEmergencyContact,
        convertFormDataToApiFormat,

        // Create Functions
        handleCreateEmergencyContact,
        convertFormDataToCreateApiFormat,

        // Raw Data Access
        allContacts: emergencyContacts?.EmergencyContacts || [],
  };
};
