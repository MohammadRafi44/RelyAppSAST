import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ThemedText } from '@core/components';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { createRosterCardStyles } from '../styles/RosterCardStyles';

interface RosterCardProps {
  onPress?: () => void;
  shiftTime?: string;
  location?: string;
  dayOff?: string;
}

export const RosterCard: React.FC<RosterCardProps> = ({
  onPress,
  shiftTime = '8 AM - 6 PM',
  location = 'At dubai mall',
  dayOff = 'Sundays are your day off, take a rest',
}) => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createRosterCardStyles(colors, isRTL);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Card Header */}
      <View style={styles.cardHeader}>
        <ThemedText variant="onSurface" style={styles.cardTitle}>
          {t('profile.roster.title', 'Roster')}
        </ThemedText>
        <View style={styles.expandIcon}>
          <ThemedText variant="onPrimary" style={styles.expandIconText}>
            ↗
          </ThemedText>
        </View>
      </View>

      {/* Shift Details */}
      <View style={styles.shiftDetails}>
        <ThemedText variant="onSurface" style={styles.shiftTime}>
          {t('profile.roster.shiftTime', shiftTime)}
        </ThemedText>
        <ThemedText variant="onSurfaceVariant" style={styles.shiftLocation}>
          {t('profile.roster.location', location)}
        </ThemedText>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Day Off Info */}
      <View style={styles.dayOffContainer}>
        <ThemedText variant="onSurfaceVariant" style={styles.dayOffText}>
          {t('profile.roster.dayOff', dayOff)}
        </ThemedText>
      </View>
    </TouchableOpacity>
  );
};
