import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ThemedText, ThemedView } from '@core/components';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { ETextVariant } from '@core/visuals/app_fonts';
import { ColorScheme } from '@core/visuals/colors';
import { HPX, WPX } from '@core/config/ui_config';
import { SPACE } from '@core/utils/designConstants';
import { InfoIcon, PaperClipIcon, TrashIcon, UploadIcon } from '@assets/svgs';
import { StatusBanner } from '@core/components/StatusBanner';
import { RedirectionTile } from '@core/components/RedirectionTile';
import { handleApiError } from '@core/utils/errorHandler';
import { isValidFileFormat, isValidFileSize } from '@utils/helper_functions';
import Svg, { Rect } from 'react-native-svg'; // ✅ SVG import

interface Props {
  required: boolean;
  onAttachmentChange?: (hasAttachment: boolean) => void;
  onOpenPicker: () => void;
  selectedImage?: {
    uri: string;
    type: string;
    name: string;
    size?: number;
    base64?: string;
  } | null;
  isSelecting: boolean;
  clearSelectedImage: () => void;
}

interface UploadedFile {
  name: string;
  size: number;
  type: string;
  uri: string;
  base64?: string;
}

export const SickLeaveAttachment: React.FC<Props> = ({
  required,
  onAttachmentChange,
  onOpenPicker,
  selectedImage,
  isSelecting,
  clearSelectedImage,
}) => {
  const { colors } = useAppTheme();
  const { t } = useAppLocalization();
  const styles = createStyles(colors);

  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);

  useEffect(() => {
    if (onAttachmentChange) onAttachmentChange(!!uploadedFile);
  }, [uploadedFile, onAttachmentChange]);

  useEffect(() => {
    if (!selectedImage) return;

    const fileName = selectedImage.name || `document_${Date.now()}.jpg`;
    if (!isValidFileFormat(fileName)) {
      handleApiError(
        { message: 'Invalid file format' },
        t(
          'leave.sick.attach.invalidFormat',
          'Supported file format(s): PNG, JPG/JPEG, GIF image or DOC/DOCX or PDF. Please select a valid file.',
        ),
      );
      clearSelectedImage();
      return;
    }

    const fileSize = selectedImage.size || 0;
    if (!isValidFileSize(fileSize)) {
      handleApiError(
        { message: 'File size too large' },
        t('leave.sick.attach.sizeExceeded', 'File size must be maximum 2MB.'),
      );
      clearSelectedImage();
      return;
    }

    setUploadedFile({
      name: fileName,
      size: fileSize,
      type: selectedImage.type || 'application/octet-stream',
      uri: selectedImage.uri,
      base64: selectedImage.base64,
    });
    clearSelectedImage();
  }, [selectedImage, clearSelectedImage, t]);

  const handleOpenPicker = useCallback(() => {
    onOpenPicker();
  }, [onOpenPicker]);

  const handleRemove = useCallback(() => {
    setUploadedFile(null);
  }, []);

  const infoTitle = useMemo(
    () =>
      t(
        'leave.sick.attach.info',
        'It is mandatory to upload a medical certificate verifying your illness.',
      ),
    [t],
  );

  return (
    <ThemedView style={styles.container} overrideTheme>
      <ThemedText
        variant="onSurface"
        style={styles.sectionTitle}
        size={ETextVariant.Size_04_Weight_500}
      >
        {t('leave.leaveRequest.attachFiles', 'Attach files')}
      </ThemedText>

      {/* Info banner */}
      {required && (
        <StatusBanner
          title={infoTitle}
          icon={<InfoIcon color={colors.TEAL_BLUE} />}
          backgroundColor={colors.LIGHT_AQUA}
          borderColor={colors.LIGHT_AQUA_2}
        />
      )}

      {/* Upload Box with SVG dashed border */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={handleOpenPicker}
        disabled={isSelecting}
        style={styles.touchArea}
      >
        <ThemedView style={styles.svgWrapper} overrideTheme>
          <Svg
            height="100%"
            width="100%"
            style={{ position: 'absolute', top: 0, left: 0 }}
          >
            <Rect
              x="1"
              y="1"
              width="98%"
              height="98%"
              rx={WPX(12)}
              ry={WPX(12)}
              stroke={colors.PRIMARY}
              strokeWidth="1.5"
              strokeDasharray="12,8" // dash length, gap
              fill={colors.BACKGROUND}
            />
          </Svg>

          <ThemedView style={styles.uploadContent} overrideTheme>
            <ThemedView style={styles.iconContainer} overrideTheme>
              <UploadIcon color={colors.PRIMARY} />
            </ThemedView>
            <ThemedText
              variant="onSurface"
              style={styles.uploadTitle}
              size={ETextVariant.Size_03_Weight_500}
            >
              {t('leave.sick.attach.cta', 'Tap to upload a file')}
            </ThemedText>
            <ThemedText
              variant="onSurfaceVariant"
              style={styles.uploadSubtitle}
              size={ETextVariant.Size_01_Weight_400}
            >
              {t(
                'leave.sick.attach.hint',
                'Only JPG, PNG, PDF, DOC. 2MB size max',
              )}
            </ThemedText>
          </ThemedView>
        </ThemedView>
      </TouchableOpacity>

      {/* Selected file card */}
      {uploadedFile && (
        <RedirectionTile
          title={uploadedFile.name}
          subtitle={''}
          iconBackgroundColor={colors.SURFACE_CONTAINER}
          icon={<PaperClipIcon color={colors.ON_BACKGROUND} />}
          rightIcon={<TrashIcon color={colors.PRIMARY} />}
          rightIconPress={handleRemove}
        />
      )}
    </ThemedView>
  );
};

const createStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    container: {
      marginTop: HPX(16),
      marginBottom: HPX(24),
    },
    sectionTitle: {
      color: colors.GRAY,
      marginBottom: HPX(12),
    },
    touchArea: {
      marginBottom: HPX(12),
      borderRadius: WPX(12),
      overflow: 'hidden',
    },
    svgWrapper: {
      height: HPX(110),
      borderRadius: WPX(12),
      justifyContent: 'center',
      alignItems: 'center',
    },
    uploadContent: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: HPX(6),
    },
    uploadTitle: {
      color: colors.PRIMARY,
      textAlign: 'center',
    },
    uploadSubtitle: {
      textAlign: 'center',
    },
    iconContainer: {
      width: WPX(42),
      height: HPX(42),
      borderRadius: WPX(21),
      backgroundColor: colors.PASTEL_PINK,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });

export default SickLeaveAttachment;
