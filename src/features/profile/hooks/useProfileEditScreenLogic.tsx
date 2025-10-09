import { useRef } from "react";
import BottomSheet from "@gorhom/bottom-sheet";
import { navigate } from "@routes/navigation_handler";
import routes from "@routes/routes";
import { useImageSelection } from "@core/hooks";

export const useProfileEditScreenLogic = () => {
    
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
  return {
    profilePictureBottomSheetRef,
    selectedImage,
    isSelecting,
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
  };
};