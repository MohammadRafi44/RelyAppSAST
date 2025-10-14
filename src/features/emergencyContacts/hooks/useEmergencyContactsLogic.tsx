import { useRef, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@core/state/root_reducer";
import { useGetEmergencyContactsQuery, useUpdateEmergencyContactMutation, useCreateEmergencyContactMutation } from "../services/emergency_contacts_controller";
import { EmergencyContactData, UpdateEmergencyContactRequest, CreateEmergencyContactRequest } from "../types/api_types";
import { EmergencyContact, EmergencyContactFormData } from "../types/emergency_contact_types";
import { useAppLocalization } from "@core/hooks";
import { BottomSheetModal } from "@gorhom/bottom-sheet";

export const useEmergencyContactsLogic = () => {
  const { t } = useAppLocalization();
  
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

  // State for form management
  const [currentFormType, setCurrentFormType] = useState<'UAE' | 'International'>('UAE');
  const [isEditing, setIsEditing] = useState(false);
  const [editingContact, setEditingContact] = useState<EmergencyContact | null>(null);
  const [isFormLoading, setIsFormLoading] = useState(false);

  // State for success/error messages
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [errorSubtitle, setErrorSubtitle] = useState('');

  // Bottom sheet refs
  const uaeFormRef = useRef<BottomSheetModal>(null);
  const internationalFormRef = useRef<BottomSheetModal>(null);
  const successSheetRef = useRef<BottomSheetModal>(null);
  const errorSheetRef = useRef<BottomSheetModal>(null);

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

  const isDataLoading = (): boolean => {
    return isApiLoading;
  };

  const hasError = (): boolean => {
    return !!apiError;
  };

  const getErrorMessage = (): string => {
    return (apiError as any)?.message || 'Failed to load emergency contacts';
  };

  // Helper function to convert API contact to form data
  const convertApiContactToFormData = (apiContact: any): EmergencyContactFormData => {
    const countryCode = apiContact.PhoneInfo?.[0]?.CountryCode || '';
    return {
      firstName: apiContact.NameInfo?.FirstName || '',
      lastName: apiContact.NameInfo?.LastName || '',
      country: apiContact.Country || '',
      countryCode: countryCode,
      prefix: countryCode ? `+${countryCode}` : '', // Add + prefix to country code
      mobileNumber: apiContact.PhoneInfo?.[0]?.Number || '',
      relationshipStatus: apiContact.RelationshipInfo?.[0]?.Status || '',
    };
  };

  // Form handling functions
  const handleAddContact = (type: 'UAE' | 'International') => {
    setCurrentFormType(type);
    setIsEditing(false);
    setEditingContact(null);
  };

  const handleEditContact = (contact: EmergencyContact) => {
    setCurrentFormType(contact.type);
    setIsEditing(true);
    setEditingContact(contact);
  };

  const handleFormSubmit = async (formData: EmergencyContactFormData) => {
    setIsFormLoading(true);

    try {
      if (isEditing && editingContact) {
        // Update existing contact using real API
        const currentApiContact = currentFormType === 'UAE' ? getUaeContact() : getInternationalContact();

        if (!currentApiContact) {
          throw new Error('Contact not found');
        }

        const result = await handleUpdateEmergencyContact(currentApiContact, formData);

        if (!result.success) {
          throw new Error(result.error);
        }
      } else {
        // Add new contact using real API
        const result = await handleCreateEmergencyContact(formData);

        if (!result.success) {
          throw new Error(result.error);
        }
      }

      // Show success message
      const successKey = isEditing
        ? `emergencyContacts.success.${currentFormType.toLowerCase()}Updated`
        : `emergencyContacts.success.${currentFormType.toLowerCase()}Added`;
      setSuccessMessage(t(successKey));
    } catch (err) {
      console.error('Failed to save emergency contact:', err);

      // Show error message
      const errorKey = `emergencyContacts.error.${currentFormType.toLowerCase()}Failed`;
      setErrorMessage(t(errorKey));
      setErrorSubtitle(t('emergencyContacts.error.subtitle'));
    } finally {
      setIsFormLoading(false);
    }
  };

  const handleFormCancel = () => {
    // Reset form state
    setIsEditing(false);
    setEditingContact(null);
  };

  const handleSuccessClose = () => {
    setSuccessMessage('');
  };

  const handleErrorClose = () => {
    setErrorMessage('');
    setErrorSubtitle('');
  };

  const closeAllSheets = () => {
    successSheetRef.current?.dismiss();
    errorSheetRef.current?.dismiss();
  };

  // UI handlers that manage bottom sheet presentation
  const handleAddContactPress = (type: 'UAE' | 'International') => {
    handleAddContact(type);
    if (type === 'UAE') {
      uaeFormRef.current?.present();
    } else {
      internationalFormRef.current?.present();
    }
  };

  const handleEditContactPress = (contact: any) => {
    // Convert API contact to legacy format for editing
    const legacyContact: EmergencyContact = {
      id: contact.ContactId,
      firstName: contact.NameInfo?.FirstName || '',
      lastName: contact.NameInfo?.LastName || '',
      country: getContactCountry(contact),
      countryCode: getContactCountryCode(contact),
      prefix: getContactCountryCode(contact),
      mobileNumber: getContactPhoneNumber(contact),
      relationshipStatus: getContactRelationship(contact),
      type: contact.Country === 'UAE' || contact.BirthCountry === 'AE' ? 'UAE' : 'International',
      createdAt: contact.CreationDate,
      updatedAt: contact.CreationDate,
    };
    
    handleEditContact(legacyContact);
    
    if (legacyContact.type === 'UAE') {
      uaeFormRef.current?.present();
    } else {
      internationalFormRef.current?.present();
    }
  };

  const handleFormSubmitPress = async (formData: any) => {
    try {
      await handleFormSubmit(formData);
      
      // Close form
      if (currentFormType === 'UAE') {
        uaeFormRef.current?.dismiss();
      } else {
        internationalFormRef.current?.dismiss();
      }

      // Show success/error message after a short delay
      setTimeout(() => {
        if (successMessage) {
          successSheetRef.current?.present();
        } else if (errorMessage) {
          errorSheetRef.current?.present();
        }
      }, 300);
    } catch (error) {
      console.error('Form submission error:', error);
      // Close form even on error
      if (currentFormType === 'UAE') {
        uaeFormRef.current?.dismiss();
      } else {
        internationalFormRef.current?.dismiss();
      }
    }
  };

  const handleFormCancelPress = () => {
    handleFormCancel();
    if (currentFormType === 'UAE') {
      uaeFormRef.current?.dismiss();
    } else {
      internationalFormRef.current?.dismiss();
    }
  };

  const handleSuccessClosePress = () => {
    handleSuccessClose();
    successSheetRef.current?.dismiss();
  };

  const handleErrorClosePress = () => {
    handleErrorClose();
    errorSheetRef.current?.dismiss();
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
        Id: contact.RelationshipInfo[0]?.Id ,
        Type: formData.relationshipStatus,
        LegislationCode: 'AE',
        IsEmergencyContact: true,
        IsPrimaryContact: false,
      }],
      phones: [{
        Id: contact.PhoneInfo[0]?.Id,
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
      console.info('Failed to update emergency contact:', error);
      return {
        success: false,
        error: error?.data?.Message || error?.message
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
        error: error?.data?.Message || error?.message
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
    isLoading: isDataLoading(),
    hasError: hasError(),
    errorMessage: getErrorMessage(),
    isUpdatingContact,
    isCreatingContact,
    isLoadingForm: isFormLoading,

    // Form State
    currentFormType,
    isEditing,
    editingContact,
    successMessage,
    formErrorMessage: errorMessage,
    errorSubtitle,

    // Helper Functions
    getContactFullName,
    getContactPhoneNumber,
    getContactCountryCode,
    getContactRelationship,
    getContactCountry,
    hasContacts,
    convertApiContactToFormData,

    // Form Handlers
    handleAddContact,
    handleEditContact,
    handleFormSubmit,
    handleFormCancel,
    handleSuccessClose,
    handleErrorClose,

    // UI Handlers
    handleAddContactPress,
    handleEditContactPress,
    handleFormSubmitPress,
    handleFormCancelPress,
    handleSuccessClosePress,
    handleErrorClosePress,

    // Bottom Sheet Refs
    uaeFormRef,
    internationalFormRef,
    successSheetRef,
    errorSheetRef,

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
