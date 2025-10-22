import { goBack, navigate } from '@routes/navigation_handler';
import routes from '@routes/routes';
import { useState, useRef } from 'react';
import { RequestType, RequestTypeEnum } from '../types/request_types';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

export const useCreateRequestScreenLogic = () => {
  const [isLoadingDocument, setIsLoadingDocument] = useState(false);
  const [selectedRequestType, setSelectedRequestType] =
    useState<RequestType | null>(null);
  const bottomSheetRef = useRef<BottomSheetModal>(null);

  // Available leave types
  // const requestTypes: RequestType[] = [
  //   'annual',
  //   'compassionate',
  //   'sick',
  //   'unpaid',
  //   'maternity',
  // ];

  const handleRequestTypeSelect = (requestType: RequestType) => {
    setSelectedRequestType(requestType);
  };

  const handleContinue = () => {
    if (selectedRequestType) {
      // Show bottom sheet for offboarding queries
      if(selectedRequestType === RequestTypeEnum.OFFBOARDING_QUERIES) {
        bottomSheetRef.current?.present();
        return;
      }
      
      // Navigate to leave request screen with selected leave type
      navigate(routes.CREATE_REQUEST_REASON_SCREEN, {
        requestType: selectedRequestType,
      });
    }
  };

  const handleBottomSheetContinue = () => {
    // Close bottom sheet and navigate to next screen
    bottomSheetRef.current?.dismiss();
    navigate(routes.CREATE_REQUEST_REASON_SCREEN, {
      requestType: selectedRequestType,
    });
  };

  const handleBottomSheetCancel = () => {
    // Close bottom sheet
    bottomSheetRef.current?.dismiss();
  };

  const handleCancel = () => {
    // Navigate back to previous screen
    navigate(routes.LEAVE_OVERVIEW_SCREEN);
  };

  const handleBackPress = () => {
    goBack();
  };

  return {
    handleBackPress,
    isLoadingDocument,
    selectedRequestType,
    // requestTypes,
    handleRequestTypeSelect,
    handleContinue,
    handleCancel,
    bottomSheetRef,
    handleBottomSheetContinue,
    handleBottomSheetCancel,
  };
};
