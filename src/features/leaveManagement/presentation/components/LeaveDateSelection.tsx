import React, { useState, useCallback } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { ThemedView } from '@core/components/ThemedView';
import { ThemedText } from '@core/components/ThemedText';
import { useAppTheme } from '@core/hooks/useAppTheme';
import { useAppLocalization } from '@core/hooks/useAppLocalization';
import { WPX, HPX } from '@core/config/ui_config';
import { ETextVariant } from '@core/visuals/app_fonts';
import { ColorScheme } from '@core/visuals/colors';
import { Calendar } from 'react-native-calendars';
import { FONT } from '@core/visuals/typography';
import { LeftIcon, RightIcon, CloseIcon } from '@assets/svgs';
import {
  BottomSheetModal,
  BottomSheetBackdrop,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SPACE } from '@utils/designConstants';

interface LeaveDateSelectionProps {
  bottomSheetRef: React.RefObject<BottomSheetModal | null>;
  onDateSelect: (date: string) => void;
  onClose?: () => void;
  title: string;
  selectedDate?: string;
  minDate?: string;
}

export const LeaveDateSelection: React.FC<LeaveDateSelectionProps> = ({
  bottomSheetRef,
  onDateSelect,
  onClose,
  title,
  selectedDate,
  minDate,
}) => {
  const { colors } = useAppTheme();
  const { t } = useAppLocalization();
  const { isRTL } = useAppLocalization();
  const { bottom } = useSafeAreaInsets();
  const styles = createStyles(colors, isRTL, bottom);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const handleDatePress = (day: any) => {
    onDateSelect(day.dateString);
    bottomSheetRef.current?.dismiss();
  };

  const handleMonthChange = (month: any) => {
    setCurrentMonth(new Date(month.year, month.month - 1));
  };

  const handleClose = useCallback(() => {
    bottomSheetRef.current?.dismiss();
    onClose?.();
  }, [bottomSheetRef, onClose]);

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
      />
    ),
    [],
  );

  const renderArrow = (direction: 'left' | 'right') => {
    const Icon = direction === 'left' ? LeftIcon : RightIcon;
    return <Icon color={colors.MUTED_VIOLET_GRAY} />;
  };

  // Marked dates for calendar
  const markedDates = {
    [selectedDate || '']: {
      selected: true,
      selectedColor: colors.PRIMARY,
      customStyles: {
        text: {
          color: colors.ON_PRIMARY,
        },
      },
    },
  };

  // Disable previous dates - use provided minDate or default to today
  const effectiveMinDate = minDate || new Date().toISOString().split('T')[0];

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
        <ThemedView style={styles.content} overrideTheme>
          {/* Header */}
          <ThemedView style={styles.header} overrideTheme>
            <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
              <CloseIcon color={colors.ON_SURFACE_VARIANT} />
            </TouchableOpacity>
            <ThemedText
              variant="onSurface"
              style={styles.title}
              size={ETextVariant.Size_06_Weight_500}
            >
              {title}
            </ThemedText>
          </ThemedView>

          {/* Calendar */}
          <ThemedView style={styles.calendarContainer} overrideTheme>
            <Calendar
              current={currentMonth.toISOString().split('T')[0]}
              markingType="custom"
              markedDates={markedDates}
              onDayPress={handleDatePress}
              onMonthChange={handleMonthChange}
              monthFormat="MMMM yyyy"
              hideExtraDays={true}
              firstDay={1}
              enableSwipeMonths={true}
              minDate={effectiveMinDate}
              theme={
                {
                  backgroundColor: colors.BACKGROUND,
                  calendarBackground: colors.BACKGROUND,
                  textSectionTitleColor: colors.BASE_TEXT,
                  selectedDayBackgroundColor: colors.PRIMARY,
                  selectedDayTextColor: colors.ON_PRIMARY,
                  todayTextColor: colors.PRIMARY,
                  dayTextColor: colors.BASE_TEXT,
                  textDisabledColor: colors.MUTED_VIOLET_GRAY,
                  dotColor: colors.PRIMARY,
                  selectedDotColor: colors.ON_PRIMARY,
                  arrowColor: colors.BASE_TEXT,
                  monthTextColor: colors.BASE_TEXT,
                  indicatorColor: colors.PRIMARY,
                  textDayFontFamily: FONT.Size_04_Weight_400.fontFamily,
                  textDayStyle: {
                    marginTop: 0,
                  },
                  textMonthFontFamily: FONT.Size_04_Weight_500.fontFamily,
                  textDayHeaderFontFamily: FONT.Size_04_Weight_500.fontFamily,
                  textDayFontWeight: FONT.Size_04_Weight_400.fontWeight,
                  textMonthFontWeight: FONT.Size_04_Weight_500.fontWeight,
                  textDayHeaderFontWeight: FONT.Size_04_Weight_500.fontWeight,
                  'stylesheet.calendar.header': {
                    header: styles.calendarHeaderStyle,
                    monthText: styles.monthTextStyle,
                  },
                } as any
              }
              style={styles.calendar}
              renderArrow={renderArrow}
            />
          </ThemedView>

          {/* Legend */}
          <ThemedView style={styles.legend} overrideTheme>
            <ThemedView style={styles.legendItem} overrideTheme>
              <ThemedView style={styles.legendDotUpcoming} overrideTheme />
              <ThemedText
                variant="onSurface"
                style={styles.legendText}
                size={ETextVariant.Size_02_Weight_400}
              >
                {t('leave.calendar.upcoming')}
              </ThemedText>
            </ThemedView>
            <ThemedView style={styles.legendItem} overrideTheme>
              <ThemedView style={styles.legendDotPending} overrideTheme />
              <ThemedText
                variant="onSurface"
                style={styles.legendText}
                size={ETextVariant.Size_02_Weight_400}
              >
                {t('leave.calendar.pending')}
              </ThemedText>
            </ThemedView>
            <ThemedView style={styles.legendItem} overrideTheme>
              <ThemedView style={styles.legendDotNotAvailable} overrideTheme />
              <ThemedText
                variant="onSurface"
                style={styles.legendText}
                size={ETextVariant.Size_02_Weight_400}
              >
                {t('leave.calendar.notAvailable')}
              </ThemedText>
            </ThemedView>
          </ThemedView>
        </ThemedView>
      </BottomSheetView>
    </BottomSheetModal>
  );
};

const createStyles = (colors: ColorScheme, isRTL: boolean, bottom: number) =>
  StyleSheet.create({
    bottomSheetBackground: {
      backgroundColor: colors.BACKGROUND,
    },
    handleIndicator: {
      backgroundColor: colors.NEUTRAL_GRAY,
    },
    container: {
      flex: 1,
      paddingBottom: bottom,
    },
    content: {
      flex: 1,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
    },
    header: {
      justifyContent: 'space-between',
      marginBottom: HPX(32),
    },
    title: {
      color: colors.BASE_TEXT,
      flex: 1,
      width: '80%',
    },
    monthTextStyle: {
      fontSize: FONT.Size_04_Weight_500.fontSize,
      fontFamily: FONT.Size_04_Weight_500.fontFamily,
      fontWeight: FONT.Size_04_Weight_500.fontWeight,
      color: colors.BASE_TEXT,
    },
    closeButton: {
      alignSelf: 'flex-end',
    },
    calendarContainer: {
      borderRadius: WPX(12),
      backgroundColor: colors.BACKGROUND,
      borderWidth: 1,
      borderColor: colors.BORDER_OUTLINE,
      overflow: 'hidden',
      marginBottom: HPX(16),
    },
    calendarHeaderStyle: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: HPX(6),
      alignItems: 'center',
      backgroundColor: colors.SURFACE_CONTAINER,
      borderRadius: WPX(12),
      height: HPX(36),
    },
    calendar: {
      borderRadius: WPX(12),
    },
    legend: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: WPX(16),
      marginBottom: HPX(8),
    },
    legendItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: WPX(6),
    },
    legendDotUpcoming: {
      width: WPX(12),
      height: WPX(12),
      borderRadius: WPX(6),
      borderColor: colors.SUCCESS50,
      borderWidth: 1,
    },
    legendDotPending: {
      width: WPX(12),
      height: WPX(12),
      borderRadius: WPX(10),
      backgroundColor: colors.WARNING_BG,
      borderColor: colors.WARNING_BORDER,
      borderWidth: 1,
    },
    legendDotNotAvailable: {
      width: WPX(12),
      height: WPX(12),
      borderRadius: WPX(10),
      backgroundColor: colors.BACKGROUND,
      borderColor: colors.BORDER_OUTLINE,
      borderWidth: 1,
    },
    legendText: {
      color: colors.ON_SURFACE_VARIANT,
    },
  });
