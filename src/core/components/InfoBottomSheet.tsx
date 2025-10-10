import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import React from 'react';
import { StyleSheet } from 'react-native';
import { ThemedButton } from '@component/ThemedButton';
import { ThemedText } from '@component/ThemedText';
import app_fonts from '@visuals/app_fonts';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { ColorScheme } from '@visuals/colors';
import { _scaleFontSize, _scaleHeight } from '@config/ui_config';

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
  const { colors } = useAppTheme();
  const { isRTL } = useAppLocalization();
  const styles = createInfoBottomSheetStyles(colors, isRTL);
  const renderBackdrop = (props: any) => (
    <BottomSheetBackdrop
      {...props}
      disappearsOnIndex={-1}
      appearsOnIndex={0}
      opacity={0.5}
    />
  );

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={-1}
      backdropComponent={renderBackdrop}
      enablePanDownToClose
      enableDynamicSizing={true}
      backgroundStyle={styles.bottomSheetBackgroundStyle}
      containerStyle={styles.bottomSheetContainerStyle}
      handleIndicatorStyle={styles.handleIndicatorStyles}

    >
      <BottomSheetView style={styles.content}>
        <ThemedText style={styles.title}>{title}</ThemedText>
        <ThemedText style={styles.message} variant="onSurfaceVariant">
          {message}
        </ThemedText>
        <ThemedButton text={buttonLabel} onPress={onButtonPress} />
      </BottomSheetView>
    </BottomSheet>
  );
};

export default InfoBottomSheet;

export const createInfoBottomSheetStyles = (
  colors: ColorScheme,
  isRTL: boolean = false,
) =>
  StyleSheet.create({
    content: {
      padding: _scaleHeight(2),
      paddingBottom:_scaleHeight(5),
      justifyContent: 'space-between',
    },
    title: {
      fontSize: _scaleFontSize(3),
      fontFamily: app_fonts.medium,
      marginBottom: _scaleHeight(2),
      textAlign:isRTL?'right':'left'
    },
    message: {
      fontSize: _scaleFontSize(2),
      marginBottom: _scaleHeight(4),
      textAlign:isRTL?'right':'left'
    },
    bottomSheetBackgroundStyle:{
        backgroundColor:colors.BACKGROUND
    },
    bottomSheetContainerStyle:{
      // paddingBottom:_scaleHeight(10)
    },
    handleIndicatorStyles:{
        backgroundColor:colors.OUTLINE,
        width:'15%'
    },
  });
