import { CheckIcon } from '@assets/svgs';
import { ThemedButton } from '@component/ThemedButton';
import { ThemedText } from '@component/ThemedText';
import { ThemedView } from '@component/ThemedView';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import { ETextVariant } from '@visuals/app_fonts';
import React from 'react';
import { createSuccessSheetStyles } from '../styles/successSheetStyles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface SuccessSheetProps {
  bottomSheetRef: React.RefObject<BottomSheetModal | null>;
  title: string;
  subtitle?: string;
  onClose: () => void;
}

const SuccessSheet: React.FC<SuccessSheetProps> = ({
  bottomSheetRef,
  title,
  subtitle,
  onClose,
}) => {
  const { bottom } = useSafeAreaInsets();
  const { colors } = useAppTheme();
  const { isRTL, t } = useAppLocalization();
  const styles = createSuccessSheetStyles(colors, isRTL, bottom);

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
      backgroundStyle={styles.bottomSheetBackground}
      handleIndicatorStyle={styles.handleIndicator}
    >
      <BottomSheetView style={styles.container}>
        <ThemedView style={styles.content} overrideTheme={true}>
          <ThemedView overrideTheme style={styles.checkIconContainer}>
            <CheckIcon color={colors.SUCCESS} />
          </ThemedView>
          <ThemedText
            style={styles.title}
            size={ETextVariant.Size_06_Weight_500}
          >
            {title}
          </ThemedText>
          {subtitle && (
            <ThemedText
              style={styles.subtitle}
              size={ETextVariant.Size_03_Weight_400}
            >
              {subtitle}
            </ThemedText>
          )}
          <ThemedButton
            text={t('emergencyContacts.close')}
            onPress={onClose}
            variant="primary"
            size="medium"
            style={styles.button}
          />
        </ThemedView>
      </BottomSheetView>
    </BottomSheetModal>
  );
};

export default SuccessSheet;
