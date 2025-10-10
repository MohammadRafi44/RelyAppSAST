import { ThemedText, ThemedView } from '@core/components';
import { useAppTheme } from '@core/hooks';
import { RootState } from '@core/state/root_reducer';
import FastImage from '@d11/react-native-fast-image';
import React from 'react';
import { ActivityIndicator } from 'react-native';
import { useSelector } from 'react-redux';
import { useGetProfilePictureQuery } from '../../services/profile_controller';
import { createProfileAvatarStyles } from '../styles/ProfileAvatarStyles';

interface ProfileAvatarProps {
  name: string;
  size: number;
  avatarBackgroundColor?: string;
  isUploading?: boolean;
}

export const ProfileAvatar: React.FC<ProfileAvatarProps> = ({
  name,
  size,
  avatarBackgroundColor,
  isUploading = false, // Upload indicator
}) => {
  const { colors } = useAppTheme();
  const styles = createProfileAvatarStyles(colors);
  // TODO: Needs to be updated to the actual employee number
  const employeeNumber =
    '00020000000EACED00057708000110D932AAE7DF0000004AACED00057372000D6A6176612E73716C2E4461746514FA46683F3566970200007872000E6A6176612E7574696C2E44617465686A81014B597419030000787077080000019954F8900078';
  const {
    data: profilePictureData,
    isLoading,
    error,
  } = useGetProfilePictureQuery({ employeeNumber });
  const profilePictureUri = useSelector(
    (state: RootState) => state.auth.profileImage,
  );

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

  // Show profile picture from API if available, otherwise show initials
  const avatarContent = profilePictureUri ? (
    <FastImage
      source={{ uri: profilePictureUri }}
      style={[
        styles.avatarImage,
        {
          width: avatarSize,
          height: avatarSize,
          borderRadius: avatarSize / 2,
        },
      ]}
    />
  ) : (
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

  return (
    <ThemedView overrideTheme>
      {avatarContent}
      {isUploading && (
        <ThemedView
          style={[
            styles.uploadingOverlay,
            {
              width: avatarSize,
              height: avatarSize,
              borderRadius: avatarSize / 2,
            },
          ]}
          overrideTheme
        >
          <ActivityIndicator size="small" color={colors.PRIMARY} />
        </ThemedView>
      )}
    </ThemedView>
  );
};
