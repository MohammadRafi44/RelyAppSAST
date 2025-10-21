import { CloseIcon } from '@assets/svgs';
import { ThemedButton } from '@component/ThemedButton';
import { ThemedText } from '@component/ThemedText';
import { ThemedView } from '@component/ThemedView';
import { HPX, WPX } from '@config/ui_config';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import { SPACE } from '@utils/designConstants';
import { ETextVariant } from '@visuals/app_fonts';
import { ColorScheme } from '@visuals/colors';
import React from 'react';
import { StyleSheet } from 'react-native';

interface Props {
  bottomSheetRef: React.RefObject<BottomSheetModal | null>;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  showCloseIcon?: boolean;
  confirmLabel?: string;
  cancelLabel?: string;
}

const ConfirmationSheet: React.FC<Props> = ({
  bottomSheetRef,
  title,
  message,
  onConfirm,
  onCancel,
  showCloseIcon = true,
  confirmLabel = 'Yes',
  cancelLabel = 'No',
}) => {
  const { colors } = useAppTheme();
  const { isRTL } = useAppLocalization();
  const styles = createConfirmationSheetStyles(colors, isRTL);

  const closeSheet = () => {
    bottomSheetRef.current?.dismiss();
  };

  const renderBackdrop = (props: any) => (
    <BottomSheetBackdrop
      {...props}
      disappearsOnIndex={-1}
      appearsOnIndex={0}
      opacity={0.5}
    />
  );

  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      backdropComponent={renderBackdrop}
      enablePanDownToClose
      enableDynamicSizing
      backgroundStyle={styles.bottomSheetBackgroundStyle}
      handleIndicatorStyle={styles.handleIndicatorStyles}
    >
      <BottomSheetView style={styles.content}>
        {showCloseIcon && (
          <ThemedView style={styles.closeIconContainer} overrideTheme>
            <CloseIcon color={colors.GRAY} onPress={closeSheet} />
          </ThemedView>
        )}

        <ThemedText style={styles.title} size={ETextVariant.Size_06_Weight_500}>
          {title}
        </ThemedText>

        <ThemedText
          style={styles.message}
          variant="onSurfaceVariant"
          size={ETextVariant.Size_03_Weight_400}
        >
          {message}
        </ThemedText>

        <ThemedView style={styles.buttonColumn} overrideTheme>
          <ThemedButton
            text={confirmLabel}
            onPress={() => {
              onConfirm?.();
              closeSheet();
            }}
          />
          <ThemedButton
            text={cancelLabel}
            onPress={() => {
              onCancel?.();
              closeSheet();
            }}
            variant="outline"
            textStyle={styles.cancelButtonText}
            style={styles.cancelButton}
          />
        </ThemedView>
      </BottomSheetView>
    </BottomSheetModal>
  );
};

export default ConfirmationSheet;

export const createConfirmationSheetStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
) =>
  StyleSheet.create({
    content: {
      paddingHorizontal: SPACE.VERTICAL.CONTAINER_SPACING,
    },
    closeIconContainer: {
      backgroundColor: colors.SURFACE_CONTAINER_LIGHT,
      width: WPX(30),
      height: HPX(30),
      borderRadius: WPX(15),
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'flex-end',
    },
    title: {
      marginBottom: HPX(12),
      textAlign: isRTL ? 'right' : 'left',
    },
    message: {
      marginBottom: SPACE.VERTICAL.CONTAINER_SPACING,
      textAlign: isRTL ? 'right' : 'left',
    },
    bottomSheetBackgroundStyle: {
      backgroundColor: colors.BACKGROUND,
    },
    handleIndicatorStyles: {
      backgroundColor: colors.OUTLINE,
      width: WPX(32),
      height: HPX(3),
    },
    buttonColumn: {
      gap: SPACE.VERTICAL.CONTAINER_SPACING,
    },
    cancelButtonText: {
      color: colors.PRIMARY,
    },
    cancelButton: {
      borderWidth: 0,
    },
  });
