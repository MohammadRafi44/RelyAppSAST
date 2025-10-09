import {
  CameraIcon,
  DriveIcon,
  GalleryIcon,
  PaperClipIcon,
} from '@assets/svgs';
import { ThemedText, ThemedView } from '@core/components';
import { HPX, WPX } from '@core/config/ui_config';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { ETextVariant } from '@core/visuals/app_fonts';
import { ColorScheme } from '@core/visuals/colors';
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import { SPACE } from '@utils/designConstants';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { SvgProps } from 'react-native-svg';

interface ProfilePictureOption {
  id: string;
  label: string;
  icon: React.FC<SvgProps>;
  onPress: () => void;
}

interface Props {
  bottomSheetRef: React.RefObject<BottomSheet | null>;
  onCameraPress: () => void;
  onGalleryPress: () => void;
  onFilesPress: () => void;
  onDrivePress: () => void;
  isSelecting?: boolean;
}

const PictureBottomSheet: React.FC<Props> = ({
  bottomSheetRef,
  onCameraPress,
  onGalleryPress,
  onFilesPress,
  onDrivePress,
  isSelecting = false,
}) => {
  const { colors } = useAppTheme();
  const { t } = useAppLocalization();
  const styles = createPictureBottomSheetStyles(colors);

  const renderBackdrop = (props: any) => (
    <BottomSheetBackdrop
      {...props}
      disappearsOnIndex={-1}
      appearsOnIndex={0}
      opacity={0.5}
    />
  );

  const options: ProfilePictureOption[] = [
    {
      id: 'camera',
      label: t('profile.profilePicture.camera', 'Camera'),
      icon: CameraIcon,
      onPress: onCameraPress,
    },
    {
      id: 'gallery',
      label: t('profile.profilePicture.gallery', 'Gallery'),
      icon: GalleryIcon,
      onPress: onGalleryPress,
    },
    {
      id: 'files',
      label: t('profile.profilePicture.files', 'Files'),
      icon: PaperClipIcon,
      onPress: onFilesPress,
    },
    //This functionality is not implemented yet may add in future release
    // {
    //   id: 'drive',
    //   label: t('profile.profilePicture.drive', 'Drive'),
    //   icon: DriveIcon,
    //   onPress: onDrivePress,
    // },
  ];

  const renderOption = (option: ProfilePictureOption) => {
    const IconComponent = option.icon;
    return (
      <TouchableOpacity
        key={option.id}
        style={[styles.optionContainer, isSelecting && styles.optionDisabled]}
        onPress={isSelecting ? undefined : option.onPress}
        activeOpacity={isSelecting ? 1 : 0.7}
        disabled={isSelecting}
      >
        <ThemedView style={styles.iconContainer}>
          <IconComponent
            color={isSelecting ? colors.NEUTRAL60 : colors.ON_BACKGROUND}
          />
        </ThemedView>
        <ThemedText
          style={[
            styles.optionLabel,
            isSelecting && styles.optionLabelDisabled,
          ]}
          variant="onBackground"
          size={ETextVariant.Size_02_Weight_500}
        >
          {option.label}
        </ThemedText>
      </TouchableOpacity>
    );
  };

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={-1}
      backdropComponent={renderBackdrop}
      enablePanDownToClose
      enableDynamicSizing
      backgroundStyle={styles.bottomSheetBackgroundStyle}
      handleIndicatorStyle={styles.handleIndicatorStyles}
    >
      <BottomSheetView style={styles.content}>
        <ThemedView style={styles.optionsContainer} overrideTheme>
          {options.map(renderOption)}
        </ThemedView>
      </BottomSheetView>
    </BottomSheet>
  );
};

export default PictureBottomSheet;

export const createPictureBottomSheetStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    content: {
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      paddingVertical: SPACE.VERTICAL.CONTAINER_SPACING,
    },
    optionsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      alignItems: 'center',
    },
    optionContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      flex: 1,
    },
    iconContainer: {
      width: WPX(70),
      height: HPX(56),
      borderRadius: WPX(100),
      backgroundColor: colors.SURFACE_CONTAINER,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: SPACE.VERTICAL.CONTAINER_SPACING,
    },
    optionLabel: {
      textAlign: 'center',
    },
    optionDisabled: {
      opacity: 0.5,
    },
    optionLabelDisabled: {
      color: colors.NEUTRAL60,
    },
    bottomSheetBackgroundStyle: {
      backgroundColor: colors.BACKGROUND,
    },
    handleIndicatorStyles: {
      backgroundColor: colors.OUTLINE,
      width: '15%',
    },
  });
