import React from 'react';
import { TouchableOpacity } from 'react-native';
import { ThemedText, ThemedView } from '@core/components';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { createJobPortalCardStyles } from '../styles/JobPortalCardStyles';
import { RedirectIconComp } from './RedirectIconComp';
import { BriefCaseIcon } from '@assets/svgs';
import EvilIcons from 'react-native-vector-icons/EvilIcons';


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
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      {/* Card Header */}
      <ThemedView style={styles.cardHeader} overrideTheme>
        <ThemedText variant="onSurface" style={styles.cardTitle}>
          {t('profile.jobPortal.title', 'Job portal')}
        </ThemedText>
        <RedirectIconComp />
      </ThemedView>

      {/* Applications Open */}
      <ThemedView style={styles.applicationsContainer} overrideTheme>
        <ThemedText variant="onSurface" style={styles.applicationsTextCount}>
          {applicationsOpen}
        </ThemedText>
        <ThemedText variant="onSurface" style={styles.applicationsText}>
          {t('profile.jobPortal.applicationsOpen', { count: applicationsOpen })}
        </ThemedText>
      </ThemedView>

      {/* Job Listings */}
      <ThemedView style={styles.jobsList} overrideTheme>
        {jobs.map((job, index) => (
          <TouchableOpacity
            key={job.id}
            style={styles.jobItem}
            onPress={job.onPress}
            activeOpacity={0.7}
          >
            <ThemedView style={styles.jobIcon} overrideTheme>
              <BriefCaseIcon
                width={styles.briefCaseIcon.fontSize}
                height={styles.briefCaseIcon.fontSize}
                color={colors.WARNING0}
              />
            </ThemedView>
            <ThemedView style={styles.jobDetails} overrideTheme>
              <ThemedText variant="onSurface" style={styles.jobTitle}>
                {t(`profile.jobPortal.${job.id}`, job.title)}
              </ThemedText>
              <ThemedText variant="onSurfaceVariant" style={styles.jobId}>
                {t('profile.jobPortal.jobId', { id: job.jobId })}
              </ThemedText>
            </ThemedView>
            <ThemedView style={styles.chevronIcon} overrideTheme>
              <EvilIcons name={isRTL?'chevron-left':'chevron-right'} size={styles.rightIconSize.fontSize} color={colors.ON_SURFACE_VARIANT}/>
            </ThemedView>
          </TouchableOpacity>
        ))}
      </ThemedView>
    </TouchableOpacity>
  );
};
