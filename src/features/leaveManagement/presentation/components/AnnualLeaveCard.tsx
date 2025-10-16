import { ClockIcon, PlaneIcon, RefreshIcon } from '@assets/svgs';
import { ThemedText } from '@core/components/ThemedText';
import { ThemedView } from '@core/components/ThemedView';
import { HPX, WPX } from '@core/config/ui_config';
import { useAppLocalization } from '@core/hooks/useAppLocalization';
import { useAppTheme } from '@core/hooks/useAppTheme';
import { SPACE } from '@core/utils/designConstants';
import { ETextVariant } from '@visuals/app_fonts';
import { ColorScheme } from '@visuals/colors';
import React from 'react';
import { StyleSheet } from 'react-native';

interface AnnualLeaveCardProps {
  daysLeft: number;
  daysPending: number;
  daysUsed: number;
  totalDays: number;
}

export const AnnualLeaveCard: React.FC<AnnualLeaveCardProps> = ({
  daysLeft,
  daysPending,
  daysUsed,
  totalDays,
}) => {
  const { colors } = useAppTheme();
  const { t } = useAppLocalization();
  const styles = createStyles(colors);

  const progressPercentage = (daysUsed / totalDays) * 100;
  const pendingPercentage = (daysPending / totalDays) * 100;

  return (
    <ThemedView style={styles.container} overrideTheme>
      {/* Row 1: Icon + Days Left + Status Column */}
      <ThemedView style={styles.firstRow} overrideTheme>
        {/* Left side - Days left with icon */}
        <ThemedView style={styles.leftSection} overrideTheme>
          <ThemedView style={styles.iconContainer} overrideTheme>
            <PlaneIcon color={colors.TEAL_BLUE} />
          </ThemedView>
          <ThemedView style={styles.daysLeftContainer} overrideTheme>
            <ThemedText
              style={styles.daysLeftNumber}
              size={ETextVariant.Size_08_Weight_500}
            >
              {daysLeft}
            </ThemedText>
            <ThemedText
              variant="onSurfaceVariant"
              style={styles.daysLeftText}
              size={ETextVariant.Size_02_Weight_400}
            >
              {t('leave.daysLeft')}
            </ThemedText>
          </ThemedView>
        </ThemedView>

        {/* Right side - Status details in column */}
        <ThemedView style={styles.statusColumn} overrideTheme>
          <ThemedView style={styles.statusItem} overrideTheme>
            <ThemedView style={styles.pendingIconContainer}>
              <ClockIcon color={colors.GOLDEN_AMBER} />
            </ThemedView>
            <ThemedView style={styles.statusTextContainer}>
              <ThemedText
                variant="onSurface"
                style={styles.statusTextNumber}
                size={ETextVariant.Size_04_Weight_400}
              >
                {daysPending}
              </ThemedText>
              <ThemedText
                variant="onSurface"
                style={styles.statusText}
                size={ETextVariant.Size_02_Weight_400}
              >
                {t('leave.daysPending')}
              </ThemedText>
            </ThemedView>
          </ThemedView>
          <ThemedView style={styles.statusItem} overrideTheme>
            <ThemedView style={styles.usedIconContainerContainer}>
              <RefreshIcon color={colors.GRAY} />
            </ThemedView>
            <ThemedView style={styles.statusTextContainer}>
              <ThemedText
                variant="onSurface"
                style={styles.statusTextNumber}
                size={ETextVariant.Size_04_Weight_400}
              >
                {daysUsed}
              </ThemedText>
              <ThemedText
                variant="onSurface"
                style={styles.statusText}
                size={ETextVariant.Size_02_Weight_400}
              >
                {t('leave.daysUsed')}
              </ThemedText>
            </ThemedView>
          </ThemedView>
        </ThemedView>
      </ThemedView>

      {/* Row 2: Progress bar */}
      <ThemedView style={styles.progressBarContainer}>
        <ThemedView style={styles.progressBar}>
          <ThemedView
            style={[styles.progressUsed, { width: `${progressPercentage}%` }]}
          />
          <ThemedView
            style={[styles.progressPending, { width: `${pendingPercentage}%` }]}
          />
          <ThemedView
            style={[
              styles.progressRemaining,
              { width: `${100 - progressPercentage - pendingPercentage}%` },
            ]}
          />
        </ThemedView>
      </ThemedView>

      {/* Row 3: Total days info */}
      <ThemedText
        variant="onSurfaceVariant"
        style={styles.totalDaysText}
        size={ETextVariant.Size_01_Weight_400}
      >
        {t('leave.totalDaysPerYear', { total: totalDays })}
      </ThemedText>
    </ThemedView>
  );
};

const createStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    container: {
      borderWidth: 1,
      borderColor: colors.BORDER_OUTLINE,
      borderRadius: WPX(12),
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      paddingVertical: HPX(14),
      backgroundColor: colors.BACKGROUND,
      marginTop: HPX(12),
    },
    firstRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: HPX(12),
    },
    leftSection: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    daysLeftContainer: {
      marginLeft: WPX(12),
      alignItems: 'flex-start',
    },
    statusColumn: {
      justifyContent: 'center',
    },
    statusTextContainer: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      gap: WPX(4),
    },
    statusTextNumber: {
      color: colors.BASE_TEXT,
    },
    iconContainer: {
      width: WPX(40),
      height: WPX(40),
      borderRadius: WPX(20),
      marginRight: WPX(20),
      backgroundColor: colors.LIGHT_AQUA,
      justifyContent: 'center',
      alignItems: 'center',
    },
    daysLeftNumber: {
      color: colors.BASE_TEXT,
    },
    daysLeftText: {
      color: colors.NEUTRAL_GRAY,
    },
    statusItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: HPX(4),
    },
    pendingIconContainer: {
      width: WPX(21),
      height: WPX(21),
      borderRadius: WPX(10.5),
      backgroundColor: colors.WARNING_BG,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: WPX(8),
    },
    usedIconContainerContainer: {
      width: WPX(21),
      height: WPX(21),
      borderRadius: WPX(10.5),
      backgroundColor: colors.SOFT_LAVENDER,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: WPX(8),
    },
    statusText: {
      color: colors.BASE_TEXT,
    },
    progressBarContainer: {
      marginBottom: HPX(12),
    },
    progressBar: {
      height: HPX(10),
      backgroundColor: colors.SURFACE_VARIANT,
      borderRadius: WPX(10),
      flexDirection: 'row',
      overflow: 'hidden',
    },
    progressUsed: {
      backgroundColor: colors.TEAL_BLUE,
      height: '100%',
    },
    progressPending: {
      backgroundColor: colors.WARNING50,
      height: '100%',
    },
    progressRemaining: {
      backgroundColor: colors.SURFACE_VARIANT,
      height: '100%',
    },
    totalDaysText: {
      color: colors.GRAY,
    },
  });
