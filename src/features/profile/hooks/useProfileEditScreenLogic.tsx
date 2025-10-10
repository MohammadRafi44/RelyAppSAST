import { useRef, useEffect } from "react";
import BottomSheet from "@gorhom/bottom-sheet";
import { navigate } from "@routes/navigation_handler";
import routes from "@routes/routes";
import { useImageSelection } from "@core/hooks";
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

  
  // Get employee details - you can customize the details array as needed
  const { 
    data: employeeDetailsData, 
    isLoading: isLoadingEmployeeDetails,
    error: employeeDetailsError 
  } = useGetEmployeeDetailsQuery({ 
    employeeNumber: '90035700', //TODO: Needs to be updated to the actual employee number
    details: ['phones', 'names', 'addresses', 'emails', 'workRelationships.assignments'] // Configurable details
  });
  
  // Update profile picture mutation
  const [updateProfilePicture, { isLoading: isUpdatingProfile }] = useUpdateProfilePictureMutation();

  console.log('selectedImage', selectedImage);
  console.log('employeeDetailsData', employeeDetailsData);
  console.log('isLoadingEmployeeDetails', isLoadingEmployeeDetails);
  console.log('employeeDetailsError', employeeDetailsError);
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
    profilePictureBottomSheetRef,
    selectedImage,
    isSelecting,
    isUpdatingProfile,
    employeeDetailsData,
    isLoadingEmployeeDetails,
    employeeDetailsError,
    selectFromCamera,
    selectFromGallery,
    selectFromFiles,
    selectFromDrive,
    clearSelectedImage,
    handleBackPress,
    handleHelpPress,
    handlePersonalDetailsPress,
    handleEmergencyContactPress,
    handleHealthInsurancePress,
    handleProfileImagePress,
    handleCameraPress,
    handleGalleryPress,
    handleFilesPress,
    handleDrivePress,
    handleUpdateProfilePicture,
  };
};