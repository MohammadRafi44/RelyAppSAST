import { navigate } from '@routes/navigation_handler';
import { LeaveType } from '../types/leave_types';
import routes from '@routes/routes';

const useLeaveOverviewScreenLogic = () => {
  // Mock data - will be replaced with API data later
  interface LeaveItem {
    id: string;
    leaveType: LeaveType;
    startDate: string;
    endDate: string;
  }

  const mockLeaveData = {
    annualLeave: {
      daysLeft: 11,
      daysPending: 6,
      daysUsed: 4,
      totalDays: 21,
    },
    pendingLeaves: [
      // Uncomment to test with pending leaves
      {
        id: '1',
        leaveType: 'unpaid' as LeaveType,
        startDate: '20 Sep 2025',
        endDate: '30 Sep 2025',
      },
      {
        id: '2',
        leaveType: 'sick' as LeaveType,
        startDate: '2 Aug 2025',
        endDate: '3 Aug 2025',
      },
    ] as LeaveItem[],
    upcomingLeaves: [
      // Uncomment to test with upcoming leaves
      {
        id: '3',
        leaveType: 'annual' as LeaveType,
        startDate: '22 Aug 2025',
        endDate: '31 Aug 2025',
      },
    ] as LeaveItem[],
  };

  const handleSeeCalendar = () => {
    navigate(routes.LEAVE_CALENDAR_SCREEN);
  };

  const handlePastLeave = () => {
    navigate(routes.PAST_LEAVE_SCREEN);
  };

  const handleRequestNewLeave = () => {
    // Navigate to leave type selection screen
    navigate(routes.LEAVE_TYPE_SELECTION_SCREEN);
  };

  const handleLeaveItemPress = (leaveId: string) => {
    // Navigate to leave details screen
    navigate(routes.LEAVE_DETAILS_SCREEN, { leaveId });
  };

  return {
    mockLeaveData,
    handleSeeCalendar,
    handlePastLeave,
    handleRequestNewLeave,
    handleLeaveItemPress,
  };
};

export default useLeaveOverviewScreenLogic;
