import React from 'react';
import { StyleSheet } from 'react-native';
import { ThemedView } from '@core/components/ThemedView';
import { ThemedText } from '@core/components/ThemedText';
import { useAppTheme } from '@core/hooks/useAppTheme';
import { useAppLocalization } from '@core/hooks/useAppLocalization';
import { WPX, HPX } from '@core/config/ui_config';
import { ETextVariant } from '@visuals/app_fonts';
import { ColorScheme } from '@visuals/colors';
import { LeaveType } from '../../types/leave_types';

interface LeaveDetailsInfoCardProps {
  leaveType: LeaveType;
  requestedDate: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  daysLeftAfterLeave?: number;
}

export const LeaveDetailsInfoCard: React.FC<LeaveDetailsInfoCardProps> = ({
  leaveType,
  requestedDate,
  startDate,
  endDate,
  totalDays,
  daysLeftAfterLeave,
}) => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createStyles(colors, isRTL);

  const getLeaveTypeDisplayName = (type: LeaveType) => {
    switch (type) {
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
        return t('leave.leaveTypes.annual');
    }
  };

  const formatDate = (date: string) => {
    // Assuming date is in format "DD/MM/YYYY" or similar
    return date;
  };

  const renderDetailRow = (label: string, value: string, isLast = false) => (
    <ThemedView key={label} style={styles.detailRow} overrideTheme>
      <ThemedText
        variant="onSurfaceVariant"
        style={styles.detailLabel}
        size={ETextVariant.Size_03_Weight_400}
      >
        {label}
      </ThemedText>
      <ThemedText
        variant="onSurface"
        style={styles.detailValue}
        size={ETextVariant.Size_03_Weight_500}
      >
        {value}
      </ThemedText>
      {!isLast && <ThemedView style={styles.separator} overrideTheme />}
    </ThemedView>
  );

  return (
    <ThemedView style={styles.container} overrideTheme>
      {/* Header */}
      <ThemedView style={styles.header} overrideTheme>
        <ThemedText
          variant="onSurfaceVariant"
          style={styles.requestedDate}
          size={ETextVariant.Size_02_Weight_400}
        >
          {t('leave.requestedOn')} {formatDate(requestedDate)}
        </ThemedText>
        <ThemedText
          variant="onSurface"
          style={styles.leaveType}
          size={ETextVariant.Size_05_Weight_500}
        >
          {getLeaveTypeDisplayName(leaveType)}
        </ThemedText>
      </ThemedView>

      {/* Details */}
      <ThemedView style={styles.detailsContainer} overrideTheme>
        {renderDetailRow(t('leave.start'), formatDate(startDate))}
        {renderDetailRow(t('leave.end'), formatDate(endDate))}
        {renderDetailRow(
          t('leave.totalDays'),
          `${totalDays} ${t('leave.days')}`,
        )}
        {daysLeftAfterLeave !== undefined &&
          renderDetailRow(
            t('leave.daysLeftAfterLeave'),
            `${daysLeftAfterLeave} ${t('leave.days')}`,
            true,
          )}
      </ThemedView>
    </ThemedView>
  );
};

const createStyles = (colors: ColorScheme, isRTL: boolean) =>
  StyleSheet.create({
    container: {
      backgroundColor: colors.BACKGROUND,
      borderRadius: WPX(12),
      paddingHorizontal: WPX(16),
      paddingVertical: HPX(16),
      marginBottom: HPX(16),
      borderWidth: 1,
      borderColor: colors.BORDER_OUTLINE,
    },
    header: {
      marginBottom: HPX(12),
    },
    requestedDate: {
      color: colors.GRAY,
      marginBottom: HPX(4),
      textAlign: isRTL ? 'right' : 'left',
    },
    leaveType: {
      color: colors.BASE_TEXT,
      textAlign: isRTL ? 'right' : 'left',
    },
    detailsContainer: {
      gap: HPX(12),
    },
    detailRow: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: HPX(8),
    },
    detailLabel: {
      color: colors.GRAY,
      flex: 1,
      textAlign: isRTL ? 'right' : 'left',
    },
    detailValue: {
      color: colors.BASE_TEXT,
      textAlign: isRTL ? 'left' : 'right',
    },
    separator: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: 1,
      backgroundColor: colors.BORDER_OUTLINE,
    },
  });
