import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedView } from '@core/components/ThemedView';
import { ThemedText } from '@core/components/ThemedText';
import { useAppTheme } from '@core/hooks/useAppTheme';
import { useAppLocalization } from '@core/hooks/useAppLocalization';
import { WPX, HPX } from '@core/config/ui_config';
import { ETextVariant } from '@core/visuals/app_fonts';
import { ColorScheme } from '@core/visuals/colors';
import { SPACE } from '@utils/designConstants';
import { FONT } from '@core/visuals/typography';

interface LeaveSummarySectionProps {
  totalDaysRequested: number;
  daysLeftAfterLeave: number;
}

export const LeaveSummarySection: React.FC<LeaveSummarySectionProps> = ({
  totalDaysRequested,
  daysLeftAfterLeave,
}) => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createStyles(colors, isRTL);

  return (
    <ThemedView style={styles.container} overrideTheme>
      {/* Section Title */}
      <ThemedText
        variant="onSurface"
        style={styles.sectionTitle}
        size={ETextVariant.Size_04_Weight_500}
      >
        {t('leave.leaveRequest.summary.title')}
      </ThemedText>

      {/* Summary Container */}
      <ThemedView style={styles.summaryContainer} overrideTheme>
        {/* Total Days Requested */}
        <ThemedView style={styles.summaryRow}>
          <ThemedText
            variant="onSurface"
            style={styles.labelText}
            size={ETextVariant.Size_03_Weight_400}
          >
            {t('leave.leaveRequest.summary.totalDays')}
          </ThemedText>
          <ThemedText
            variant="onSurface"
            style={styles.valueText}
            size={ETextVariant.Size_03_Weight_500}
          >
            {totalDaysRequested} {t('leave.leaveRequest.summary.days')}
          </ThemedText>
        </ThemedView>

        {/* Separator Line */}
        <ThemedView style={styles.separator} overrideTheme />

        {/* Days Left After Leave */}
        <ThemedView style={styles.summaryRow}>
          <ThemedText
            variant="onSurface"
            style={styles.labelText}
            size={ETextVariant.Size_03_Weight_400}
          >
            {t('leave.leaveRequest.summary.daysLeftAfterLeave')}
          </ThemedText>
          <ThemedText
            variant="onSurface"
            style={styles.valueText}
            size={ETextVariant.Size_03_Weight_500}
          >
            {daysLeftAfterLeave} {t('leave.leaveRequest.summary.days')}
          </ThemedText>
        </ThemedView>
      </ThemedView>
    </ThemedView>
  );
};

const createStyles = (colors: ColorScheme, isRTL: boolean) =>
  StyleSheet.create({
    container: {
      marginBottom: HPX(24),
    },
    sectionTitle: {
      color: colors.GRAY,
      marginBottom: HPX(12),
    },
    summaryContainer: {
      backgroundColor: colors.BACKGROUND,
      borderRadius: SPACE.RADIUS.DEFAULT,
      overflow: 'hidden',
    },
    summaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: HPX(12),
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
    },
    labelText: {
      color: colors.BASE_TEXT,
    },
    valueText: {
      color: colors.BASE_TEXT,
    },
    separator: {
      height: 1,
      backgroundColor: colors.BORDER_OUTLINE,
      marginHorizontal: WPX(4),
    },
  });
