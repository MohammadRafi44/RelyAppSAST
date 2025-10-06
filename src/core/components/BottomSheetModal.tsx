import { WPX } from '@config/ui_config';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetModal as BottomSheetM,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import { ColorScheme } from '@visuals/colors';
import React, { ReactNode } from 'react';
import { Dimensions, StyleSheet } from 'react-native';

interface Props {
  bottomSheetRef: React.RefObject<BottomSheetM>;
  onButtonPress?: () => void;
  children: ReactNode;
}

export const BottomSheetModal: React.FC<Props> = ({
  bottomSheetRef,
  children,
}) => {
  const { colors } = useAppTheme();
  const styles = createInfoBottomSheetStyles(colors);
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
      backdropComponent={renderBackdrop}
      enablePanDownToClose
      index={-1}
      snapPoints={['90%']}
      enableDynamicSizing={true}
      backgroundStyle={styles.bottomSheetBackgroundStyle}
      containerStyle={styles.bottomSheetContainerStyle}
      handleIndicatorStyle={styles.handleIndicatorStyles}
    >
      <BottomSheetView style={styles.content}>{children}</BottomSheetView>
    </BottomSheet>
  );
};

export const createInfoBottomSheetStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    content: {
      flex: 1,
      height: Dimensions.get('window').height * 0.9,
    },
    bottomSheetBackgroundStyle: {},
    bottomSheetContainerStyle: {},
    handleIndicatorStyles: {
      backgroundColor: colors.OUTLINE,
      width: WPX(40),
    },
  });
