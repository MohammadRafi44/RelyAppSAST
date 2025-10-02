import React from 'react';
import { TouchableOpacity } from 'react-native';
import { ThemedText, ThemedView } from '@core/components';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { createProfileDataItemStyles } from '../styles';
import EvilIcons from 'react-native-vector-icons/EvilIcons';

interface ProfileDataItemProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  onPress: () => void;
}

export const ProfileDataItem: React.FC<ProfileDataItemProps> = ({
  icon,
  title,
  subtitle,
  onPress,
}) => {
  const { colors } = useAppTheme();
  const { isRTL } = useAppLocalization();
  const styles = createProfileDataItemStyles(colors, isRTL);

  return (
    <ThemedView style={styles.container}>
      <TouchableOpacity style={styles.touchableContainer} onPress={onPress}>
        <ThemedView style={styles.iconContainer} overrideTheme>
          {icon}
        </ThemedView>
        
        <ThemedView style={styles.contentContainer} overrideTheme>
          <ThemedText style={styles.title}>{title}</ThemedText>
          <ThemedText style={styles.subtitle}>{subtitle}</ThemedText>
        </ThemedView>
        
        <ThemedText style={styles.arrow}>
          <EvilIcons name={isRTL?'chevron-left':'chevron-right'} size={styles.arrowIcon.fontSize} color={colors.ON_SURFACE_VARIANT}/>
        </ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
};
