import { RootState } from "@core/state/root_reducer";
import { BottomSheetModal } from "@gorhom/bottom-sheet";

import { navigate } from "@routes/navigation_handler";
import routes from "@routes/routes";
import { useRef } from "react";
import { useSelector } from "react-redux";


export const useOnboardingScreenLogic = () => {
  const user = useSelector((state: RootState) => state.auth.employeeDetails);

  const privacyPolicySheetRef = useRef<BottomSheetModal>(null);
  const tcSheetRef = useRef<BottomSheetModal>(null);

  const handlePrivacyPolicy = () => {
    privacyPolicySheetRef.current?.present();
  };
  const handleTermsAndConditions = () => {
    tcSheetRef.current?.present();
  };

  const handleGetStarted = () => {
    if(user){
      navigate(routes.REAUTH_SCREEN);
    }else{
      navigate(routes.EMPLOYEE_ID_LOGIN_SCREEN);
    }

  };


  return {
     user,
     handleTermsAndConditions,
     handlePrivacyPolicy,
     handleGetStarted,
     privacyPolicySheetRef,
     tcSheetRef,
     };
};
