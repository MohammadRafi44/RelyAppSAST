import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ThemedText } from '@core/components';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { createJobPortalCardStyles } from '../styles/JobPortalCardStyles';

interface JobItem {
  id: string;
  title: string;
  jobId: string;
  onPress?: () => void;
}

interface JobPortalCardProps {
  onPress?: () => void;
  applicationsOpen?: number;
  jobs?: JobItem[];
}

const defaultJobs: JobItem[] = [
  {
    id: 'hotel-technician',
    title: 'Hotel technician',
    jobId: '712',
  },
  {
    id: 'lobby-technician',
    title: 'Lobby technician',
    jobId: '712',
  },
];

export const JobPortalCard: React.FC<JobPortalCardProps> = ({
  onPress,
  applicationsOpen = 2,
  jobs = defaultJobs,
}) => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createJobPortalCardStyles(colors, isRTL);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Card Header */}
      <View style={styles.cardHeader}>
        <ThemedText variant="onSurface" style={styles.cardTitle}>
          {t('profile.jobPortal.title', 'Job portal')}
        </ThemedText>
        <View style={styles.expandIcon}>
          <ThemedText variant="onPrimary" style={styles.expandIconText}>
            ↗
          </ThemedText>
        </View>
      </View>

      {/* Applications Open */}
      <View style={styles.applicationsContainer}>
        <ThemedText variant="onSurface" style={styles.applicationsText}>
          {t('profile.jobPortal.applicationsOpen', { count: applicationsOpen })}
        </ThemedText>
      </View>

      {/* Job Listings */}
      <View style={styles.jobsList}>
        {jobs.map((job, index) => (
          <TouchableOpacity
            key={job.id}
            style={[
              styles.jobItem,
              index === jobs.length - 1 && styles.lastJobItem,
            ]}
            onPress={job.onPress}
            activeOpacity={0.7}
          >
            <View style={styles.jobIcon}>
              <ThemedText variant="onPrimary" style={styles.iconText}>
                💼
              </ThemedText>
            </View>
            <View style={styles.jobDetails}>
              <ThemedText variant="onSurface" style={styles.jobTitle}>
                {t(`profile.jobPortal.${job.id}`, job.title)}
              </ThemedText>
              <ThemedText variant="onSurfaceVariant" style={styles.jobId}>
                {t('profile.jobPortal.jobId', { id: job.jobId })}
              </ThemedText>
            </View>
            <View style={styles.chevronIcon}>
              <ThemedText variant="onSurfaceVariant" style={styles.chevronText}>
                ›
              </ThemedText>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </TouchableOpacity>
  );
};
