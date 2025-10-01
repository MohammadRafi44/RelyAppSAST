import React from 'react';
import { TouchableOpacity } from 'react-native';
import { ThemedText, ThemedView } from '@core/components';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { createRosterCardStyles } from '../styles/RosterCardStyles';
import { RedirectIconComp } from './RedirectIconComp';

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
      <ThemedView style={styles.cardHeader} overrideTheme>
        <ThemedText variant="onSurface" style={styles.cardTitle}>
          {t('profile.roster.title', 'Roster')}
        </ThemedText>
        <RedirectIconComp />
      </ThemedView>

      {/* Shift Details */}
      <ThemedView style={styles.shiftDetails} overrideTheme>
        <ThemedText variant="onSurface" style={styles.shiftTime}>
          {t('profile.roster.shiftTime', shiftTime)}
        </ThemedText>
        <ThemedText variant="onSurfaceVariant" style={styles.shiftLocation}>
          {t('profile.roster.location', location)}
        </ThemedText>
      </ThemedView>

      {/* Divider */}
      <ThemedView style={styles.divider} overrideTheme />

      {/* Day Off Info */}
      <ThemedView style={styles.dayOffContainer} overrideTheme>
        <ThemedText variant="onSurfaceVariant" style={styles.dayOffText}>
          {t('profile.roster.dayOff', dayOff)}
        </ThemedText>
      </ThemedView>
    </TouchableOpacity>
  );
};
