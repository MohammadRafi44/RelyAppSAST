import { useRef, useEffect } from "react";
import BottomSheet from "@gorhom/bottom-sheet";
import { useSelector } from "react-redux";
import { navigate } from "@routes/navigation_handler";
import routes from "@routes/routes";
import { useImageSelection } from "@core/hooks";
import { RootState } from "@core/state/root_reducer";
import { formatDateToDDMMYYYY } from "@core/utils/helper_functions";
import { useGetProfilePictureQuery, useUpdateProfilePictureMutation, useGetEmployeeDetailsQuery } from "../services/profile_controller";

export const useProfileEditScreenLogic = () => {
  // TODO: Needs to be updated to the actual employee number
  const employeeNumber = '00020000000EACED00057708000110D932AAE7DF0000004AACED00057372000D6A6176612E73716C2E4461746514FA46683F3566970200007872000E6A6176612E7574696C2E44617465686A81014B597419030000787077080000019954F8900078';
  
  // Bottom sheet ref for profile picture selection
  const profilePictureBottomSheetRef = useRef<BottomSheet>(null);

  // Profile image selection hook
  const {
    selectedImage,
    isSelecting,
    selectFromCamera,
    selectFromGallery,
    selectFromFiles,
    selectFromDrive,
    clearSelectedImage,
  } = useImageSelection();

  // Get current profile picture data to get photoId
  const { data: profilePictureData } = useGetProfilePictureQuery({ employeeNumber });

  // Get employee details from auth state
  const { 
    employeeDetails, 
    employeeDetailsLoading, 
    employeeDetailsError 
  } = useSelector((state: RootState) => state.auth);

  // Trigger API call to fetch employee details
  const { 
    data: employeeDetailsData, 
    isLoading: isApiLoading,
    error: apiError 
  } = useGetEmployeeDetailsQuery({ 
    employeeNumber: '90035700', //TODO: Needs to be updated to the actual employee number
    details: ['phones', 'names', 'addresses', 'emails', 'workRelationships.assignments'] // Configurable details
  });
  
  // Update profile picture mutation
  const [updateProfilePicture, { isLoading: isUpdatingProfile }] = useUpdateProfilePictureMutation();

  // Employee details helper functions
  const getFullName = () => {
    if (!employeeDetails?.NameInfo) return '';
    const { FirstName, LastName, MiddleName } = employeeDetails.NameInfo;
    return [FirstName, MiddleName, LastName].filter(Boolean).join(' ') || '';
  };

  const getPrimaryPhone = () => {
    if (!employeeDetails?.PhoneInfo?.length) return '';
    const primaryPhone = employeeDetails.PhoneInfo.find(phone => phone.IsPrimary);
    return primaryPhone?.PhoneNumber || employeeDetails.PhoneInfo[0]?.PhoneNumber || '';
  };

  const getPrimaryEmail = () => {
    if (!employeeDetails?.Emails?.length) return '';
    const primaryEmail = employeeDetails.Emails.find(email => email.IsPrimary);
    return primaryEmail?.EmailAddress || employeeDetails.Emails[0]?.EmailAddress || '';
  };

  const getCurrentPosition = () => {
    if (!employeeDetails?.WorkRelationshipInfo?.[0]?.Assignments?.[0]?.PositionName) {
      return '';
    }
    return employeeDetails.WorkRelationshipInfo[0].Assignments[0].PositionName;
  };

  const getPrimaryAddress = () => {
    if (!employeeDetails?.Addresses?.length) return '';
    const primaryAddress = employeeDetails.Addresses.find(address => address.IsPrimary);
    return primaryAddress || employeeDetails.Addresses[0];
  };

  const getFormattedBirthDate = () => {
    return formatDateToDDMMYYYY(employeeDetails?.BirthDate);
  };

  const getFormattedJoiningDate = () => {
    return formatDateToDDMMYYYY(employeeDetails?.JoiningDate);
  };

  console.log('selectedImage', selectedImage);
  console.log('employeeDetails (Auth)', employeeDetails);
  console.log('employeeDetailsData (API)', employeeDetailsData);
  console.log('employeeDetailsLoading (Auth)', employeeDetailsLoading);
  console.log('employeeDetailsError (Auth)', employeeDetailsError);
  const handleBackPress = () => {
    console.log('Back pressed');
    // Navigation.goBack();
  };

  const handleHelpPress = () => {
    console.log('Help pressed');
  };

  const handlePersonalDetailsPress = () => {
    navigate(routes.PERSONAL_DETAILS_SCREEN);
  };

  const handleEmergencyContactPress = () => {
    navigate(routes.EMERGENCY_CONTACTS_SCREEN);
  };

  const handleHealthInsurancePress = () => {
    navigate(routes.HEALTH_INSURANCE_SCREEN);
  };

  const handleRequestCorrectionPress = () => {
    console.log('Request correction pressed');
  };

  const handleProfileImagePress = () => {
    console.log('Profile image edit pressed');
    profilePictureBottomSheetRef.current?.expand();
  };

  // Profile picture selection handlers
  const handleCameraPress = async () => {
    profilePictureBottomSheetRef.current?.close();
    await selectFromCamera();
  };

  const handleGalleryPress = async () => {
    profilePictureBottomSheetRef.current?.close();
    await selectFromGallery();
  };

  const handleFilesPress = async () => {
    profilePictureBottomSheetRef.current?.close();
    await selectFromFiles();
  };

  const handleDrivePress = async () => {
    profilePictureBottomSheetRef.current?.close();
    await selectFromDrive();
  };

  // Handle profile picture update
  const handleUpdateProfilePicture = async () => {
    if (!selectedImage?.base64 || !profilePictureData?.Data?.Id) {
      console.log('Missing selected image base64 or photo ID');
      return;
    }

    try {
      await updateProfilePicture({
        employeeNumber,
        photoId: profilePictureData.Data.Id.toString(),
        name: selectedImage.name || 'Profile Picture',
        content: selectedImage.base64, // ✅ Use base64 directly from useImageSelection
      }).unwrap();
      
      console.log('Profile picture updated successfully');
      // Clear selected image after successful update
      clearSelectedImage();
    } catch (error) {
      console.error('Failed to update profile picture:', error);
    }
  };

  // Update profile picture when image is selected
  useEffect(() => {
    if (selectedImage?.base64 && profilePictureData?.Data?.Id) {
      handleUpdateProfilePicture();
    }
  }, [selectedImage?.base64, profilePictureData?.Data?.Id]);

  return {
    // Profile picture related
    profilePictureBottomSheetRef,
    selectedImage,
    isSelecting,
    isUpdatingProfile,
    
    // Employee details (from auth state)
    employeeDetailsData: employeeDetails, // Use auth state instead of API data
    isLoadingEmployeeDetails: employeeDetailsLoading,
    employeeDetailsError,
    
    // Employee details helper functions
    getFullName,
    getPrimaryPhone,
    getPrimaryEmail,
    getCurrentPosition,
    getPrimaryAddress,
    getFormattedBirthDate,
    getFormattedJoiningDate,
    
    // Direct access to common fields
    employeeId: employeeDetails?.EmployeeId,
    employeeNumber: employeeDetails?.EmployeeNumber,
    emiratesId: employeeDetails?.EmiratesID,
    passportNumber: employeeDetails?.PassportNumber,
    bloodGroup: employeeDetails?.BloodGroup,
    birthDate: employeeDetails?.BirthDate,
    joiningDate: employeeDetails?.JoiningDate,
    birthCountry: employeeDetails?.BirthCountry,
    
    // Image selection handlers
    selectFromCamera,
    selectFromGallery,
    selectFromFiles,
    selectFromDrive,
    clearSelectedImage,
    
    // Navigation handlers
    handleBackPress,
    handleHelpPress,
    handlePersonalDetailsPress,
    handleEmergencyContactPress,
    handleHealthInsurancePress,
    handleProfileImagePress,
    handleRequestCorrectionPress,
    
    // Profile picture selection handlers
    handleCameraPress,
    handleGalleryPress,
    handleFilesPress,
    handleDrivePress,
    handleUpdateProfilePicture,
  };
};