import { useState } from 'react';
import { LeaveType } from '../types/leave_types';
import { navigate } from '@routes/navigation_handler';
import routes from '@routes/routes';

// Mock data for past leave screen
interface PastLeaveItem {
  id: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  status: 'approved' | 'rejected';
}

const mockPastLeaveData = {
  approvedLeaves: [
    {
      id: '1',
      leaveType: 'annual' as LeaveType,
      startDate: '22 Aug 2025',
      endDate: '31 Aug 2025',
      status: 'approved' as const,
    },
    {
      id: '2',
      leaveType: 'annual' as LeaveType,
      startDate: '15 Jul 2025',
      endDate: '20 Jul 2025',
      status: 'approved' as const,
    },
    {
      id: '3',
      leaveType: 'sick' as LeaveType,
      startDate: '10 Jun 2025',
      endDate: '12 Jun 2025',
      status: 'approved' as const,
    },
    {
      id: '4',
      leaveType: 'unpaid' as LeaveType,
      startDate: '5 May 2025',
      endDate: '7 May 2025',
      status: 'approved' as const,
    },
    {
      id: '5',
      leaveType: 'unpaid' as LeaveType,
      startDate: '20 Apr 2025',
      endDate: '22 Apr 2025',
      status: 'approved' as const,
    },
    {
      id: '6',
      leaveType: 'maternity' as LeaveType,
      startDate: '1 Mar 2025',
      endDate: '15 Mar 2025',
      status: 'approved' as const,
    },
    {
      id: '7',
      leaveType: 'sick' as LeaveType,
      startDate: '10 Feb 2025',
      endDate: '11 Feb 2025',
      status: 'approved' as const,
    },
  ] as PastLeaveItem[],
  rejectedLeaves: [
    {
      id: '8',
      leaveType: 'annual' as LeaveType,
      startDate: '22 Aug 2025',
      endDate: '31 Aug 2025',
      status: 'rejected' as const,
    },
    {
      id: '9',
      leaveType: 'annual' as LeaveType,
      startDate: '15 Jul 2025',
      endDate: '20 Jul 2025',
      status: 'rejected' as const,
    },
    {
      id: '10',
      leaveType: 'sick' as LeaveType,
      startDate: '10 Jun 2025',
      endDate: '12 Jun 2025',
      status: 'rejected' as const,
    },
    {
      id: '11',
      leaveType: 'sick' as LeaveType,
      startDate: '5 May 2025',
      endDate: '7 May 2025',
      status: 'rejected' as const,
    },
    {
      id: '12',
      leaveType: 'unpaid' as LeaveType,
      startDate: '20 Apr 2025',
      endDate: '22 Apr 2025',
      status: 'rejected' as const,
    },
    {
      id: '13',
      leaveType: 'unpaid' as LeaveType,
      startDate: '1 Mar 2025',
      endDate: '15 Mar 2025',
      status: 'rejected' as const,
    },
    {
      id: '14',
      leaveType: 'maternity' as LeaveType,
      startDate: '10 Feb 2025',
      endDate: '11 Feb 2025',
      status: 'rejected' as const,
    },
  ] as PastLeaveItem[],
};

const usePastLeaveScreenLogic = () => {
  const [selectedYear, setSelectedYear] = useState('2025');
  const [tabIndex, setTabIndex] = useState(0);

  const handleYearSelect = (year: string) => {
    setSelectedYear(year);
  };

  const handleTabChange = (index: number) => {
    setTabIndex(index);
  };

  const handleLeaveItemPress = (leaveId: string) => {
    navigate(routes.LEAVE_DETAILS_SCREEN, { leaveId });
  };

  const handleOpenRequest = () => {
    navigate(routes.LEAVE_TYPE_SELECTION_SCREEN);
  };

  // Calculate leave type counts for analytics
  const getLeaveTypeCounts = () => {
    const approvedLeaves = mockPastLeaveData.approvedLeaves;
    return {
      annual: approvedLeaves.filter(l => l.leaveType === 'annual').length,
      sick: approvedLeaves.filter(l => l.leaveType === 'sick').length,
      unpaid: approvedLeaves.filter(l => l.leaveType === 'unpaid').length,
      compassionate: approvedLeaves.filter(l => l.leaveType === 'emergency')
        .length,
      maternity: approvedLeaves.filter(l => l.leaveType === 'maternity').length,
    };
  };

  return {
    selectedYear,
    tabIndex,
    mockPastLeaveData,
    leaveTypeCounts: getLeaveTypeCounts(),
    handleYearSelect,
    handleTabChange,
    handleLeaveItemPress,
    handleOpenRequest,
  };
};

export default usePastLeaveScreenLogic;
