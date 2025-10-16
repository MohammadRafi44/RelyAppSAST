import { useAppLocalization } from '@core/hooks/useAppLocalization';
import { goBack } from '@routes/navigation_handler';
import { useState } from 'react';
import { LeaveDetails, LeaveStatus } from '../types/leave_types';

interface UseLeaveDetailsScreenLogicProps {
  leaveId?: string;
  initialLeaveData?: LeaveDetails;
}

export const useLeaveDetailsScreenLogic = ({
  leaveId,
  initialLeaveData,
}: UseLeaveDetailsScreenLogicProps = {}) => {
  const { t } = useAppLocalization();
  const [isLoading, setIsLoading] = useState(false);

  // Mock data - will be replaced with API data later
  const mockLeaveData: LeaveDetails = initialLeaveData || {
    id: leaveId || '1',
    leaveType: 'annual',
    status: 'approved',
    requestedDate: '10/08/2025',
    startDate: '20/09/2025',
    endDate: '31/09/2025',
    totalDays: 11,
    daysLeftAfterLeave: 10,
    reason: 'Personal reasons',
  };

  const [leaveData, setLeaveData] = useState<LeaveDetails>(mockLeaveData);

  const handleCancelRequest = async () => {
    try {
      setIsLoading(true);

      // TODO: Replace with actual API call
      console.log('Cancelling leave request:', leaveData.id);

      // Simulate API call
      await new Promise<void>(resolve => setTimeout(resolve, 1000));

      // Update local state
      setLeaveData(prev => ({
        ...prev,
        status: 'cancelled' as LeaveStatus,
      }));

      // TODO: Show success toast
      console.log('Leave request cancelled successfully');
    } catch (error) {
      console.error('Error cancelling leave request:', error);
      // TODO: Show error toast
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditRequest = () => {
    // TODO: Navigate to edit leave screen
    console.log('Navigate to edit leave:', leaveData.id);
    // navigate(routes.EDIT_LEAVE_SCREEN, { leaveId: leaveData.id });
  };

  const handleGoBack = () => {
    goBack();
  };

  const getScreenTitle = () => {
    switch (leaveData.leaveType) {
      case 'annual':
        return t('leave.leaveTypes.annual');
      case 'sick':
        return t('leave.leaveTypes.sick');
      case 'unpaid':
        return t('leave.leaveTypes.unpaid');
      case 'emergency':
        return t('leave.leaveTypes.emergency');
      case 'maternity':
        return t('leave.leaveTypes.maternity');
      case 'paternity':
        return t('leave.leaveTypes.paternity');
      default:
        return t('leave.leaveDetails');
    }
  };

  const getStatusMessage = () => {
    switch (leaveData.status) {
      case 'pending':
        return {
          message: t('leave.statusMessages.pending.message'),
          subMessage: t('leave.statusMessages.pending.subMessage'),
        };
      case 'approved':
        return {
          message: t('leave.statusMessages.approved.message'),
          subMessage: t('leave.statusMessages.approved.subMessage'),
        };
      case 'rejected':
        return {
          message: t('leave.statusMessages.rejected.message'),
          subMessage:
            leaveData.rejectionReason ||
            t('leave.statusMessages.rejected.subMessage'),
        };
      case 'cancelled':
        return {
          message: t('leave.statusMessages.cancelled.message'),
          subMessage: t('leave.statusMessages.cancelled.subMessage'),
        };
      default:
        return {
          message: t('leave.statusMessages.pending.message'),
          subMessage: t('leave.statusMessages.pending.subMessage'),
        };
    }
  };

  const shouldShowEditButton = () => {
    return leaveData.status === 'pending' || leaveData.status === 'rejected';
  };

  const shouldShowDaysLeftAfterLeave = () => {
    return leaveData.leaveType === 'annual' && leaveData.status === 'approved';
  };

  return {
    leaveData,
    isLoading,
    screenTitle: getScreenTitle(),
    statusMessage: getStatusMessage(),
    shouldShowEditButton: shouldShowEditButton(),
    shouldShowDaysLeftAfterLeave: shouldShowDaysLeftAfterLeave(),
    handleCancelRequest,
    handleEditRequest,
    handleGoBack,
  };
};

export default useLeaveDetailsScreenLogic;
