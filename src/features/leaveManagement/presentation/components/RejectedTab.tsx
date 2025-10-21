import React from 'react';
import { FlatList } from 'react-native';
import { RedirectionTile } from '@core/components';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { SickLeaveIcon, UnpaidLeaveIcon } from '@assets/svgs';
import { LeaveType } from '@features/leaveManagement/types/leave_types';
import { PastLeaveEmptyState } from './PastLeaveEmptyState';
import { createPastLeaveStyles } from '../styles/pastLeaveScreenStyles';

interface PastLeaveItem {
  id: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  status: 'approved' | 'rejected';
}

interface RejectedTabProps {
  rejectedLeaves: PastLeaveItem[];
  onLeaveItemPress: (leaveId: string) => void;
}

export const RejectedTab: React.FC<RejectedTabProps> = ({
  rejectedLeaves,
  onLeaveItemPress,
}) => {
  const { t } = useAppLocalization();
  const { colors } = useAppTheme();
  const styles = createPastLeaveStyles(colors);

  const getLeaveIcon = (leaveType: LeaveType) => {
    switch (leaveType) {
      case 'annual':
        return <UnpaidLeaveIcon color={colors.GOLDEN_AMBER} />;
      case 'sick':
        return <SickLeaveIcon color={colors.GOLDEN_AMBER} />;
      case 'unpaid':
        return <UnpaidLeaveIcon color={colors.GOLDEN_AMBER} />;
      case 'emergency':
        return <UnpaidLeaveIcon color={colors.GOLDEN_AMBER} />;
      case 'maternity':
        return <UnpaidLeaveIcon color={colors.GOLDEN_AMBER} />;
      case 'paternity':
        return <UnpaidLeaveIcon color={colors.GOLDEN_AMBER} />;
      default:
        return <UnpaidLeaveIcon color={colors.GOLDEN_AMBER} />;
    }
  };

  const getLeaveIconColor = (status: 'approved' | 'rejected') => {
    return status === 'approved' ? colors.SUCCESS90 : colors.WARNING_BG;
  };

  const renderRejectedItem = ({ item }: { item: PastLeaveItem }) => (
    <RedirectionTile
      icon={getLeaveIcon(item.leaveType)}
      iconBackgroundColor={getLeaveIconColor(item.status)}
      title={t(`leave.leaveTypes.${item.leaveType}`)}
      subtitle={`${item.startDate} - ${item.endDate}`}
      onPress={() => onLeaveItemPress(item.id)}
    />
  );

  return (
    <FlatList
      data={rejectedLeaves}
      keyExtractor={item => item.id}
      renderItem={renderRejectedItem}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.tabContent}
      ListEmptyComponent={<PastLeaveEmptyState />}
    />
  );
};
