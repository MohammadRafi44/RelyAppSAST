import { useState } from 'react';
import { LeaveType } from '../types/leave_types';
import { useAppTheme } from '@core/hooks';
import { navigate } from '@routes/navigation_handler';
import routes from '@routes/routes';

// Mock data for calendar screen
interface LeaveItem {
  id: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
}

const mockCalendarData = {
  pendingLeaves: [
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
    {
      id: '3',
      leaveType: 'annual' as LeaveType,
      startDate: '22 Aug 2025',
      endDate: '31 Aug 2025',
    },
  ] as LeaveItem[],
};

const useLeaveCalendarScreenLogic = () => {
  const { colors } = useAppTheme();
  const [selectedDate, setSelectedDate] = useState('');

  const handleDateSelect = (day: any) => {
    setSelectedDate(day.dateString);
  };

  const handleLeaveItemPress = (leaveId: string) => {
    // Navigate to leave details screen
    navigate(routes.LEAVE_DETAILS_SCREEN, { leaveId });
  };

  const handleRequestNewLeave = () => {
    // TODO: Navigate to request new leave screen
    console.log('Navigate to request new leave');
  };
  // Marked dates for calendar
  const markedDates = {
    '2025-08-02': {
      selected: true,
      selectedColor: colors.WARNING_BG,
      customStyles: {
        text: {
          color: colors.DARK_AMBER,
        },
      },
    },
    '2025-08-03': {
      selected: true,
      selectedColor: colors.WARNING_BG,
      customStyles: {
        text: {
          color: colors.DARK_AMBER,
        },
      },
    },
    '2025-08-30': {
      selected: true,
      selectedColor: colors.SUCCESS90,
      customStyles: {
        text: {
          color: colors.SUCCESS,
        },
      },
    },
    '2025-08-31': {
      selected: true,
      selectedColor: colors.SUCCESS90,
      customStyles: {
        text: {
          color: colors.SUCCESS,
        },
      },
    },
  };

  return {
    markedDates,
    mockCalendarData,
    selectedDate,
    handleDateSelect,
    handleLeaveItemPress,
    handleRequestNewLeave,
  };
};

export default useLeaveCalendarScreenLogic;
