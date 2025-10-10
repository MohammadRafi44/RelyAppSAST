import { ThemedText } from '@component/ThemedText';
import { ThemedView } from '@component/ThemedView';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import {
  BottomSheetModal,
  BottomSheetBackdrop,
  BottomSheetScrollView,
} from '@gorhom/bottom-sheet';
import React from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import { createPolicySheetStyles } from '../styles/policySheetStyles';
import { ETextVariant } from '@visuals/app_fonts';
import { CloseIcon } from '@assets/svgs';

interface Props {
  bottomSheetRef: React.RefObject<BottomSheetModal>;
  title: string;
}

const PolicyBottomSheet: React.FC<Props> = ({ bottomSheetRef, title }) => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createPolicySheetStyles(colors, isRTL);
  const renderBackdrop = (props: any) => (
    <BottomSheetBackdrop
      {...props}
      disappearsOnIndex={-1}
      appearsOnIndex={0}
      opacity={0.5}
    />
  );

  const closeSheet = () => {
    if (bottomSheetRef.current) {
      bottomSheetRef.current.dismiss();
    }
  };

  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      backdropComponent={renderBackdrop}
      enablePanDownToClose
      snapPoints={['90%']}
      backgroundStyle={styles.bottomSheetBackgroundStyle}
      handleIndicatorStyle={styles.handleIndicatorStyles}
    >
      <ThemedView style={styles.container} overrideTheme>
        <ThemedView style={styles.header} overrideTheme>
          <CloseIcon color={colors.ON_SURFACE} onPress={closeSheet} />
          <ThemedText
            style={styles.sheetTitle}
            size={ETextVariant.Size_04_Weight_400}
          >
            {title}
          </ThemedText>
        </ThemedView>

        <BottomSheetScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContainer}
        >
          <ThemedText
            style={styles.heading}
            size={ETextVariant.Size_05_Weight_500}
          >
            {title}
          </ThemedText>

          <ThemedText
            style={styles.paragraph}
            size={ETextVariant.Size_02_Weight_400}
          >
            Al Ghurair (“the Company”) respects your privacy and is committed to
            protecting your personal data. This Privacy Policy explains how the
            Al Ghurair Rely App collects, uses, stores, and shares information
            when used by employees and supervisors.
          </ThemedText>

          <ThemedText
            style={styles.paragraph}
            size={ETextVariant.Size_02_Weight_400}
          >
            By accessing or using the App, you acknowledge and agree to the
            practices described in this Privacy Policy.
          </ThemedText>

          <ThemedText
            style={styles.sectionTitle}
            size={ETextVariant.Size_04_Weight_500}
          >
            1. Information We Collect
          </ThemedText>

          <ThemedText
            style={styles.paragraph}
            size={ETextVariant.Size_04_Weight_500}
          >
            The App may collect the following categories of information:
          </ThemedText>

          <ThemedView style={styles.listContainer} overrideTheme>
            {[
              'Personal Identification Data: name, profile photo, Emirates ID, passport number, date of birth, nationality, employee ID, and contact details.',

              'Employment Information: job title, date of hire, work location, shift roster, tasks assigned, and performance data.',

              'Attendance Data: daily check-ins, work hours, absences, and leave records.',

              'Salary Information: payslips, earnings, overtime, deductions, and salary certificates.',

              'Document Data: uploaded documents such as passport, visa, education certificates, driver’s license, work permits, insurance documents.',

              'Health Insurance Data: insurance provider, policy category, and card number.',

              'Emergency Contact Information: UAE-based and international emergency contacts provided by the employee.',

              'Device & Usage Data: log-in activity, device information, and notifications interaction.',
            ].map((item, idx) => (
              <ThemedView key={idx} style={styles.bulletRow} overrideTheme>
                <ThemedText style={styles.bullet}>{'\u2022'}</ThemedText>

                <ThemedText
                  style={styles.bulletText}
                  variant="onSurfaceVariant"
                  size={ETextVariant.Size_02_Weight_400}
                >
                  {item}
                </ThemedText>
              </ThemedView>
            ))}
          </ThemedView>
        </BottomSheetScrollView>
      </ThemedView>
    </BottomSheetModal>
  );
};

export default PolicyBottomSheet;
