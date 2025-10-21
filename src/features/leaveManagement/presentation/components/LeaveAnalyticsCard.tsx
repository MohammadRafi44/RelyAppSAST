import React from 'react';
import { StyleSheet } from 'react-native';
import { ThemedView } from '@core/components/ThemedView';
import { ThemedText } from '@core/components/ThemedText';
import { useAppTheme } from '@core/hooks/useAppTheme';
import { useAppLocalization } from '@core/hooks/useAppLocalization';
import { WPX, HPX } from '@core/config/ui_config';
import { ETextVariant } from '@core/visuals/app_fonts';
import { ColorScheme } from '@core/visuals/colors';
import { SPACE } from '@utils/designConstants';

interface LeaveAnalyticsCardProps {
  approvedCount: number;
  leaveTypeCounts: {
    annual: number;
    sick: number;
    unpaid: number;
    compassionate: number;
    maternity: number;
  };
}

export const LeaveAnalyticsCard: React.FC<LeaveAnalyticsCardProps> = ({
  approvedCount,
  leaveTypeCounts,
}) => {
  const { colors } = useAppTheme();
  const { t } = useAppLocalization();
  const styles = createStyles(colors);

  return (
    <ThemedView style={styles.analyticsContainer} overrideTheme>
      {/* Total Leave Approved Card */}
      <ThemedView style={styles.totalLeaveCard} overrideTheme>
        <ThemedText
          variant="onSurface"
          style={styles.totalLeaveNumber}
          size={ETextVariant.Size_08_Weight_500}
        >
          {approvedCount}
        </ThemedText>
        <ThemedText
          variant="onSurface"
          style={styles.totalLeaveText}
          size={ETextVariant.Size_02_Weight_400}
        >
          {t('leave.pastLeave.totalLeaveApproved')}
        </ThemedText>
      </ThemedView>

      {/* Leave Type Breakdown Card */}
      <ThemedView style={styles.breakdownCard} overrideTheme>
        <ThemedView style={styles.breakdownColumn} overrideTheme>
          <ThemedView style={styles.breakdownItemContainer} overrideTheme>
            <ThemedText
              variant="onSurface"
              style={styles.breakdownItemCount}
              size={ETextVariant.Size_02_Weight_500}
            >
              {leaveTypeCounts.annual}
            </ThemedText>
            <ThemedText
              variant="onSurface"
              style={styles.breakdownItemText}
              size={ETextVariant.Size_01_Weight_400}
            >
              {t('leave.pastLeave.annual')}
            </ThemedText>
          </ThemedView>
          <ThemedView style={styles.breakdownItemContainer} overrideTheme>
            <ThemedText
              variant="onSurface"
              style={styles.breakdownItemCount}
              size={ETextVariant.Size_02_Weight_500}
            >
              {leaveTypeCounts.sick}
            </ThemedText>
            <ThemedText
              variant="onSurface"
              style={styles.breakdownItemText}
              size={ETextVariant.Size_01_Weight_400}
            >
              {t('leave.pastLeave.sick')}
            </ThemedText>
          </ThemedView>
          <ThemedView style={styles.breakdownItemContainer} overrideTheme>
            <ThemedText
              variant="onSurface"
              style={styles.breakdownItemCount}
              size={ETextVariant.Size_02_Weight_500}
            >
              {leaveTypeCounts.unpaid}
            </ThemedText>
            <ThemedText
              variant="onSurface"
              style={styles.breakdownItemText}
              size={ETextVariant.Size_01_Weight_400}
            >
              {t('leave.pastLeave.unpaid')}
            </ThemedText>
          </ThemedView>
        </ThemedView>
        <ThemedView style={styles.breakdownColumn} overrideTheme>
          <ThemedView style={styles.breakdownItemContainer} overrideTheme>
            <ThemedText
              variant="onSurface"
              style={styles.breakdownItemCount}
              size={ETextVariant.Size_02_Weight_500}
            >
              {leaveTypeCounts.compassionate}
            </ThemedText>
            <ThemedText
              variant="onSurface"
              style={styles.breakdownItemText}
              size={ETextVariant.Size_01_Weight_400}
            >
              {t('leave.pastLeave.compassionate')}
            </ThemedText>
          </ThemedView>
          <ThemedView style={styles.breakdownItemContainer} overrideTheme>
            <ThemedText
              variant="onSurface"
              style={styles.breakdownItemCount}
              size={ETextVariant.Size_02_Weight_500}
            >
              {leaveTypeCounts.maternity}
            </ThemedText>
            <ThemedText
              variant="onSurface"
              style={styles.breakdownItemText}
              size={ETextVariant.Size_01_Weight_400}
            >
              {t('leave.pastLeave.maternity')}
            </ThemedText>
          </ThemedView>
        </ThemedView>
      </ThemedView>
    </ThemedView>
  );
};

const createStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    analyticsContainer: {
      flexDirection: 'row',
      marginBottom: HPX(24),
      gap: WPX(8),
    },
    totalLeaveCard: {
      flex: 1,
      height: HPX(98),
      backgroundColor: colors.SUCCESS90,
      borderRadius: SPACE.RADIUS.DEFAULT,
      padding: WPX(12),
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: colors.GREEN_AMBER_LIGHT,
    },
    totalLeaveNumber: {
      color: colors.SUCCESS,
      marginBottom: HPX(4),
    },
    totalLeaveText: {
      color: colors.NEUTRAL_GRAY,
    },
    breakdownCard: {
      flex: 2,
      backgroundColor: colors.BACKGROUND,
      borderRadius: WPX(12),
      padding: WPX(12),
      borderWidth: 1,
      borderColor: colors.BORDER_OUTLINE,
      flexDirection: 'row',
      height: HPX(97),
    },
    breakdownItemContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: WPX(4),
    },
    breakdownColumn: {
      flex: 1,
      gap: WPX(9),
    },
    breakdownItemText: {
      color: colors.NEUTRAL_GRAY,
    },
    breakdownItemCount: {
      color: colors.BASE_TEXT,
    },
  });
