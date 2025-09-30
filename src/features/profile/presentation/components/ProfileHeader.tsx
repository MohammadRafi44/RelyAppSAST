import { BellIcon } from '@assets/svgs';
import { ThemedText, ThemedView } from '@core/components';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createProfileHeaderStyles } from '../styles/ProfileHeaderStyles';

interface ProfileHeaderProps {
  onNotificationPress?: () => void;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  onNotificationPress,
}) => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createProfileHeaderStyles(colors, isRTL);

  return (
    <LinearGradient
      colors={[colors.BACKGROUND, colors.LAVENDER_BLOOM]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.gradientContainer}
    >
      {/* Title and Notification */}
      <ThemedView style={styles.titleContainer} overrideTheme={true}>
        <ThemedText variant="onBackground" style={styles.title}>
          {t('profile.title', 'My profile')}
        </ThemedText>

        <TouchableOpacity
          style={styles.notificationButton}
          onPress={onNotificationPress}
          activeOpacity={0.7}
        >
          <ThemedView style={styles.notificationIcon} overrideTheme={true}>
            <BellIcon
              width={styles.bellIcon.fontSize}
              height={styles.bellIcon.fontSize}
              color={colors.ON_BACKGROUND}
            />
            <ThemedView style={styles.notificationDot} overrideTheme={true} />
          </ThemedView>
        </TouchableOpacity>
      </ThemedView>
    </LinearGradient>
  );
};
