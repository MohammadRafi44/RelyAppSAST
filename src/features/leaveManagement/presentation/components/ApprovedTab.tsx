import React from 'react';
import { FlatList } from 'react-native';
import { RedirectionTile } from '@core/components';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { SickLeaveIcon, UnpaidLeaveIcon } from '@assets/svgs';
import { LeaveType } from '@features/leaveManagement/types/leave_types';
import { LeaveAnalyticsCard } from './LeaveAnalyticsCard';
import { PastLeaveEmptyState } from './PastLeaveEmptyState';
import { createPastLeaveStyles } from '../styles/pastLeaveScreenStyles';

interface PastLeaveItem {
  id: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  status: 'approved' | 'rejected';
}

interface ApprovedTabProps {
  approvedLeaves: PastLeaveItem[];
  leaveTypeCounts: {
    annual: number;
    sick: number;
    unpaid: number;
    compassionate: number;
    maternity: number;
  };
  onLeaveItemPress: (leaveId: string) => void;
}

export const ApprovedTab: React.FC<ApprovedTabProps> = ({
  approvedLeaves,
  leaveTypeCounts,
  onLeaveItemPress,
}) => {
  const { t } = useAppLocalization();
  const { colors } = useAppTheme();
  const styles = createPastLeaveStyles(colors);

  const getLeaveIcon = (leaveType: LeaveType) => {
    switch (leaveType) {
      case 'annual':
        return <UnpaidLeaveIcon color={colors.GREEN_AMBER} />;
      case 'sick':
        return <SickLeaveIcon color={colors.GREEN_AMBER} />;
      case 'unpaid':
        return <UnpaidLeaveIcon color={colors.GREEN_AMBER} />;
      case 'emergency':
        return <UnpaidLeaveIcon color={colors.GREEN_AMBER} />;
      case 'maternity':
        return <UnpaidLeaveIcon color={colors.GREEN_AMBER} />;
      case 'paternity':
        return <UnpaidLeaveIcon color={colors.GREEN_AMBER} />;
      default:
        return <UnpaidLeaveIcon color={colors.GREEN_AMBER} />;
    }
  };

  const getLeaveIconColor = (status: 'approved' | 'rejected') => {
    return status === 'approved' ? colors.SUCCESS90 : colors.ERROR90;
  };

  const renderApprovedItem = ({ item }: { item: PastLeaveItem }) => (
    <RedirectionTile
      icon={getLeaveIcon(item.leaveType)}
      iconBackgroundColor={getLeaveIconColor(item.status)}
      title={t(`leave.leaveTypes.${item.leaveType}`)}
      subtitle={`${item.startDate} - ${item.endDate}`}
      onPress={() => onLeaveItemPress(item.id)}
    />
  );

  const renderApprovedHeader = () => (
    <LeaveAnalyticsCard
      approvedCount={approvedLeaves.length}
      leaveTypeCounts={leaveTypeCounts}
    />
  );

  return (
    <FlatList
      data={approvedLeaves}
      keyExtractor={item => item.id}
      renderItem={renderApprovedItem}
      ListHeaderComponent={renderApprovedHeader}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.tabContent}
      ListEmptyComponent={<PastLeaveEmptyState />}
    />
  );
};
