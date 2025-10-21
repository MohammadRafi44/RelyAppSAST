import { useState } from 'react';
import { LeaveType } from '../types/leave_types';
import { navigate } from '@routes/navigation_handler';
import routes from '@routes/routes';

const useLeaveTypeSelectionScreenLogic = () => {
  const [selectedLeaveType, setSelectedLeaveType] = useState<LeaveType | null>(
    null,
  );

  // Available leave types
  const leaveTypes: LeaveType[] = [
    'annual',
    'compassionate',
    'sick',
    'unpaid',
    'maternity',
  ];

  const handleLeaveTypeSelect = (leaveType: LeaveType) => {
    setSelectedLeaveType(leaveType);
  };

  const handleContinue = () => {
    if (selectedLeaveType) {
      // Navigate to leave request screen with selected leave type
      navigate(routes.LEAVE_REQUEST_SCREEN, { leaveType: selectedLeaveType });
    }
  };

  const handleCancel = () => {
    // Navigate back to previous screen
    navigate(routes.LEAVE_OVERVIEW_SCREEN);
  };

  return {
    selectedLeaveType,
    leaveTypes,
    handleLeaveTypeSelect,
    handleContinue,
    handleCancel,
  };
};

export default useLeaveTypeSelectionScreenLogic;
