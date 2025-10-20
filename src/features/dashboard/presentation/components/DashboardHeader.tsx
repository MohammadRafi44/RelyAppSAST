import { BellIcon } from '@assets/svgs';
import { ThemedText, ThemedView } from '@core/components';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createDashboardHeaderStyles } from '../styles/DashboardHeaderStyles';

interface DashboardHeaderProps {
  onNotificationPress?: () => void;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  onNotificationPress,
}) => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createDashboardHeaderStyles(colors, isRTL);

  return (
      <ThemedView style={styles.titleContainer} overrideTheme={true}>
        <ThemedText variant="onBackground" style={styles.title}>
          Hello 👋 Salem
        {/* {user.employeeDetails?.NameInfo.FirstName}{' '} */}
        {/* {user.employeeDetails?.NameInfo.LastName} 👋 */}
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
  );
};
