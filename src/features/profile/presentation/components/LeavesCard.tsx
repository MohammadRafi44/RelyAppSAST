import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ThemedText, ThemedView } from '@core/components';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { createLeavesCardStyles } from '../styles/LeavesCardStyles';
import { RedirectIconComp } from './RedirectIcon';

interface LeavesCardProps {
  onPress?: () => void;
  approvedDays?: number;
  pendingDays?: number;
  daysOffLeft?: number;
  totalDaysOff?: number;
}

export const LeavesCard: React.FC<LeavesCardProps> = ({
  onPress,
  approvedDays = 10,
  pendingDays = 3,
  daysOffLeft = 17,
  totalDaysOff = 30,
}) => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createLeavesCardStyles(colors, isRTL);

  const progressPercentage = ((totalDaysOff - daysOffLeft) / totalDaysOff) * 100;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Card Header */}
      <ThemedView style={styles.cardHeader}>
        <ThemedText variant="onSurface" style={styles.cardTitle}>
          {t('profile.leaves.title', 'Leaves')}
        </ThemedText>
        <RedirectIconComp/>
      </ThemedView>

      {/* Summary Stats */}
      <View style={styles.summaryContainer}>
        <View style={styles.statItem}>
          <ThemedText variant="onSurface" style={styles.statNumber}>
            {approvedDays}
          </ThemedText>
          <ThemedText variant="onSurface" style={styles.statLabel}>
            {t('profile.leaves.daysApproved', 'Days approved')}
          </ThemedText>
        </View>

        <View style={styles.divider} />

        <View style={styles.statItem}>
          <ThemedText variant="onSurface" style={[styles.statNumber, { color: colors.WARNING50 }]}>
            {pendingDays}
          </ThemedText>
          <ThemedText variant="onSurface" style={styles.statLabel}>
            {t('profile.leaves.daysPending', 'Days pending')}
          </ThemedText>
        </View>
      </View>

      {/* Progress Section */}
      <View style={styles.progressSection}>
        <View style={styles.progressContainer}>
          <View style={styles.progressCircle}>
            <View style={styles.progressInner}>
              <ThemedText variant="onSurface" style={styles.progressText}>
                {daysOffLeft}
              </ThemedText>
            </View>
            <View
              style={[
                styles.progressArc,
                {
                  transform: [{ rotate: `${progressPercentage * 3.6}deg` }],
                },
              ]}
            />
          </View>
          <View style={styles.progressTextContainer}>
            <ThemedText variant="onSurface" style={styles.progressDescription}>
              {t('profile.leaves.daysOffLeft', { count: daysOffLeft })}
            </ThemedText>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
