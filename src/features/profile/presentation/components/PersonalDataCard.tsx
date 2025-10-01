import {
  EmergencyIcon,
  HealthIcon,
  RedirectIcon,
  UserIcon,
} from '@core/assets/svgs';
import { ThemedText, ThemedView } from '@core/components';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import React from 'react';
import { TouchableOpacity } from 'react-native';
import { createPersonalDataCardStyles } from '../styles/PersonalDataCardStyles';
import { ProfileAvatar } from './ProfileAvatar';
import { RedirectIconComp } from './RedirectIconComp';

interface PersonalDataCardProps {
  onPress?: () => void;
  onPersonalDetailsPress?: () => void;
  onHealthInsurancePress?: () => void;
  onEmergencyContactPress?: () => void;
}

export const PersonalDataCard: React.FC<PersonalDataCardProps> = ({
  onPress,
  onPersonalDetailsPress,
  onHealthInsurancePress,
  onEmergencyContactPress,
}) => {
  const { colors, isDark } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createPersonalDataCardStyles(colors, isRTL);

  return (
    <ThemedView style={styles.card}>
      {/* Card Header */}
      <ThemedView style={styles.cardHeader}>
        <ThemedText variant="onSurface" style={styles.cardTitle}>
          {t('profile.personalData.title', 'Personal data')}
        </ThemedText>
        <RedirectIconComp/>
      </ThemedView>

      {/* Profile Info */}
      <ThemedView style={styles.profileInfo} overrideTheme={true}>
        <ThemedView style={styles.profileImageContainer} overrideTheme={true}>
          <ProfileAvatar
            name={t('profile.personalData.name', 'Salem Haddad')}
            size={styles.profileImage.width}
          />
        </ThemedView>
        <ThemedView style={styles.profileDetails} overrideTheme={true}>
          <ThemedText variant="onSurface" style={styles.profileName}>
            {t('profile.personalData.name', 'Salem Haddad')}
          </ThemedText>
          <ThemedText variant="onSurfaceVariant" style={styles.profileRole}>
            {t('profile.personalData.role', 'Technician')}
          </ThemedText>
        </ThemedView>
      </ThemedView>

      {/* Separator Line */}
      <ThemedView style={styles.separator} />

      {/* Details List */}
      <ThemedView style={styles.detailsList}>
        <ThemedView style={styles.detailsRow} overrideTheme={true}>
          <TouchableOpacity
            style={styles.detailItem}
            onPress={onPersonalDetailsPress}
            activeOpacity={0.7}
          >
            <ThemedView style={styles.detailIcon} overrideTheme={true}>
              <UserIcon
                width={styles.iconSize.fontSize}
                height={styles.iconSize.fontSize}
                color={isDark ? colors.PRIMARY : colors.DEEP_PURPLE}
              />
            </ThemedView>
            <ThemedText variant="onSurfaceVariant" style={styles.detailText}>
              {t('profile.personalData.personalDetails', 'Personal details')}
            </ThemedText>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.detailItem}
            onPress={onHealthInsurancePress}
            activeOpacity={0.7}
          >
            <ThemedView style={styles.detailIcon} overrideTheme={true}>
              <HealthIcon
                width={styles.iconSize.fontSize}
                height={styles.iconSize.fontSize}
                color={isDark ? colors.PRIMARY : colors.DEEP_PURPLE}
              />
            </ThemedView>
            <ThemedText variant="onSurfaceVariant" style={styles.detailText}>
              {t('profile.personalData.healthInsurance', 'Health insurance')}
            </ThemedText>
          </TouchableOpacity>
        </ThemedView>

        <TouchableOpacity
          style={styles.detailItem}
          onPress={onEmergencyContactPress}
          activeOpacity={0.7}
        >
          <ThemedView style={styles.detailIcon} overrideTheme={true}>
            <EmergencyIcon
              width={styles.iconSize.fontSize}
              height={styles.iconSize.fontSize}
              color={isDark ? colors.PRIMARY : colors.DEEP_PURPLE}
            />
          </ThemedView>
          <ThemedText variant="onSurfaceVariant" style={styles.detailText}>
            {t('profile.personalData.emergencyContact', 'Emergency contact')}
          </ThemedText>
        </TouchableOpacity>
      </ThemedView>
    </ThemedView>
  );
};
