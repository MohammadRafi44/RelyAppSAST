import React from 'react';
import { Image } from 'react-native';
import { ThemedText, ThemedView } from '@core/components';
import { useAppTheme } from '@core/hooks';
import { createProfileAvatarStyles } from '../styles/ProfileAvatarStyles';

interface ProfileAvatarProps {
  name: string;
  size: number;
  imageUri?: string;
  avatarBackgroundColor?: string;
}

export const ProfileAvatar: React.FC<ProfileAvatarProps> = ({
  name,
  size,
  imageUri,
  avatarBackgroundColor,
}) => {
  const { colors } = useAppTheme();
  const styles = createProfileAvatarStyles(colors);

  // Generate initials from name
  const getInitials = (fullName: string): string => {
    return fullName
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2); // Take only first 2 initials
  };

  const initials = getInitials(name);
  const avatarSize = size;

  if (imageUri) {
    return (
      <Image
        source={{ uri: imageUri }}
        style={[
          styles.avatarImage,
          {
            width: avatarSize,
            height: avatarSize,
            borderRadius: avatarSize / 2,
          },
        ]}
      />
    );
  }

  return (
    <ThemedView
      style={[
        styles.avatarContainer,
        {
          width: avatarSize,
          height: avatarSize,
          borderRadius: avatarSize / 2,
          backgroundColor: avatarBackgroundColor || colors.PRIMARY,
        },
      ]}
    >
      <ThemedText
        variant="onPrimary"
        style={[styles.avatarText, { fontSize: avatarSize * 0.35 }]}
      >
        {initials}
      </ThemedText>
    </ThemedView>
  );
};
