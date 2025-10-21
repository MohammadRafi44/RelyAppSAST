import React from 'react';
import { TouchableOpacity } from 'react-native';
import { ThemedText, ThemedView } from '@core/components';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { createLeavesCardStyles } from '../styles/LeavesCardStyles';
import { RedirectIconComp } from './RedirectIconComp';

interface LeavesCardProps {
  onPress?: () => void;
  handleRedirectIcon?: () => void;
  approvedDays?: number;
  pendingDays?: number;
  daysOffLeft?: number;
  totalDaysOff?: number;
}

export const LeavesCard: React.FC<LeavesCardProps> = ({
  onPress,
  handleRedirectIcon,
  approvedDays = 10,
  pendingDays = 3,
  daysOffLeft = 17,
  totalDaysOff = 30,
}) => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createLeavesCardStyles(colors, isRTL);

  const progressPercentage =
    ((totalDaysOff - daysOffLeft) / totalDaysOff) * 100;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      {/* Card Header */}
      <ThemedView style={styles.cardHeader}>
        <ThemedText variant="onSurface" style={styles.cardTitle}>
          {t('profile.leaves.title', 'Leaves')}
        </ThemedText>
        <RedirectIconComp onPress={handleRedirectIcon} />
      </ThemedView>

      {/* Summary Stats */}
      <ThemedView style={styles.summaryContainer} overrideTheme>
        <ThemedView style={styles.statItem} overrideTheme>
          <ThemedText style={styles.statNumber}>{approvedDays}</ThemedText>
          <ThemedText style={styles.statLabel}>
            {t('profile.leaves.daysApproved', 'Days approved')}
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.divider} overrideTheme />

        <ThemedView style={styles.statItem} overrideTheme>
          <ThemedText
            variant="onSurface"
            style={[styles.statNumber, styles.statNumberPending]}
          >
            {pendingDays}
          </ThemedText>
          <ThemedText variant="onSurface" style={styles.statLabel}>
            {t('profile.leaves.daysPending', 'Days pending')}
          </ThemedText>
        </ThemedView>
      </ThemedView>

      {/* Horizontal Divider */}
      <ThemedView style={styles.horizontalDivider} />

      {/* Progress Section */}
      <ThemedView style={styles.progressSection} overrideTheme>
        <ThemedView style={styles.progressContainer} overrideTheme>
          <ThemedView style={styles.progressCircle} overrideTheme>
            <ThemedView style={styles.progressInner} overrideTheme>
              <ThemedText variant="onSurface" style={styles.progressText}>
                {daysOffLeft}
              </ThemedText>
            </ThemedView>
            <ThemedView
              style={[
                styles.progressArc,
                {
                  transform: [{ rotate: `${progressPercentage * 3.6}deg` }],
                },
              ]}
              overrideTheme
            />
          </ThemedView>
          <ThemedView style={styles.progressTextContainer} overrideTheme>
            <ThemedText variant="onSurface" style={styles.progressDescription}>
              {t('profile.leaves.youHave', { count: daysOffLeft })}
            </ThemedText>
            <ThemedText
              overrideTheme
              style={[styles.progressDescription, styles.daysOffText]}
            >
              {' '}
              {t('profile.leaves.daysOff', { count: daysOffLeft })}{' '}
            </ThemedText>
            <ThemedText variant="onSurface" style={styles.progressDescription}>
              {t('profile.leaves.leftToEnjoy', { count: daysOffLeft })}
            </ThemedText>
          </ThemedView>
        </ThemedView>
      </ThemedView>
    </TouchableOpacity>
  );
};
