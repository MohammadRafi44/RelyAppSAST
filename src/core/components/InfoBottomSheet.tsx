import { ThemedButton } from '@component/ThemedButton';
import { ThemedText } from '@component/ThemedText';
import { HPX } from '@config/ui_config';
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
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Props {
  bottomSheetRef: React.RefObject<BottomSheetModal>;
  title: string;
  message: string;
  onButtonPress?: () => void;
  buttonLabel?: string;
}

const InfoBottomSheet: React.FC<Props> = ({
  bottomSheetRef,
  title,
  message,
  onButtonPress,
  buttonLabel = 'OK',
}) => {
  const { bottom } = useSafeAreaInsets();
  const { colors } = useAppTheme();
  const { isRTL } = useAppLocalization();
  const styles = createInfoBottomSheetStyles(colors, isRTL, bottom);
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
      enableDynamicSizing={true}
      backgroundStyle={styles.bottomSheetBackgroundStyle}
      containerStyle={styles.bottomSheetContainerStyle}
      handleIndicatorStyle={styles.handleIndicatorStyles}
    >
      <BottomSheetView style={styles.content}>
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
        <ThemedButton
          text={buttonLabel}
          onPress={onButtonPress}
          style={styles.button}
        />
      </BottomSheetView>
    </BottomSheetModal>
  );
};

export default InfoBottomSheet;

export const createInfoBottomSheetStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
  bottom: number = 0,
) =>
  StyleSheet.create({
    content: {
      padding: SPACE.VERTICAL.CONTAINER_SPACING,
      paddingBottom: SPACE.VERTICAL.CONTAINER_SPACING + bottom,
      justifyContent: 'space-between',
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
    bottomSheetContainerStyle: {
      // paddingBottom:_scaleHeight(10)
    },
    handleIndicatorStyles: {
      backgroundColor: colors.OUTLINE,
      width: '15%',
    },
    button: {
      marginVertical: SPACE.VERTICAL.CONTAINER_SPACING,
    },
  });
