import { RedirectIcon } from '@assets/svgs';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import React from 'react';
import { TouchableOpacity } from 'react-native';
import { createRedirectIconStyles } from '../styles/RedirectIconStyles';

interface RedirectIconProps {
  onPress?: () => void;
}

export const RedirectIconComp: React.FC<RedirectIconProps> = ({ onPress }) => {
  const { colors, isDark } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createRedirectIconStyles(colors, isRTL);
  return (
    <TouchableOpacity
      style={styles.expandIcon}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <RedirectIcon
        width={styles.redirectIconSize.fontSize}
        height={styles.redirectIconSize.fontSize}
        color={isDark ? colors.PRIMARY : colors.DEEP_PURPLE}
      />
    </TouchableOpacity>
  );
};
