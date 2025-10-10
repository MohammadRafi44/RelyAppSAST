import { EmployeeDetailData } from "@features/profile/types/api_types";
import { RootState } from "@reduxjs/toolkit/query";
import { useSelector } from "react-redux";

const usePersonalDetailsScreenLogic = () => {
  const handleRequestCorrectionPress = () => {
    console.log('Request correction pressed');
  };

  const { employeeDetails } = useSelector((state: any) => state.auth);

  return {
    handleRequestCorrectionPress,
    employeeDetails,
  };
};

export default usePersonalDetailsScreenLogic;
