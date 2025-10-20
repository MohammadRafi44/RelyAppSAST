import React, { useState, forwardRef, useImperativeHandle } from 'react';
import { TouchableOpacity } from 'react-native';
import DatePicker, { useDefaultStyles } from 'react-native-ui-datepicker';
import dayjs from 'dayjs';
import { ThemedText, ThemedView } from '@component';
import { useAppTheme } from '@core/hooks';
import { HPX, WPX } from '@core/config/ui_config';
import { FONT } from '@visuals/typography';
import { SPACE } from '@utils/designConstants';

interface CustomDatePickerInputProps {
  label: string;
  placeholder?: string;
  value?: string;
  onChange: (date: string) => void;
  error?: string;
  minimumDate?: Date;
  maximumDate?: Date;
}

export interface CustomDatePickerInputRef {
  focus: () => void;
  blur: () => void;
}

export const CustomDatePickerInput = forwardRef<
  CustomDatePickerInputRef,
  CustomDatePickerInputProps
>(
  (
    {
      label,
      placeholder = 'Select Date',
      value,
      onChange,
      error,
      minimumDate: _minimumDate,
      maximumDate: _maximumDate,
    },
    ref,
  ) => {
    const { colors } = useAppTheme();
    const [showPicker, setShowPicker] = useState(false);
    const styles = createCustomDatePickerInputStyles(colors);
    const defaultStyles = useDefaultStyles();

    useImperativeHandle(ref, () => ({
      focus: () => setShowPicker(true),
      blur: () => setShowPicker(false),
    }));

    const handleDateChange = (params: { date: any }) => {
      if (params.date) {
        const selectedDate = dayjs(params.date).format('YYYY-MM-DD');
        onChange(selectedDate);
        setShowPicker(false);
      }
    };

    const formatDisplayDate = (dateString?: string) => {
      if (!dateString) return placeholder;
      try {
        return dayjs(dateString).format('DD MMM YYYY');
      } catch {
        return dateString;
      }
    };

    return (
      <ThemedView style={styles.container} overrideTheme>
        <ThemedView style={styles.inputWrapper} overrideTheme>
          {label && <ThemedText style={styles.label}>{label}</ThemedText>}
          <ThemedView
            style={[styles.input, error && styles.inputError]}
            overrideTheme
          >
            <TouchableOpacity
              onPress={() => setShowPicker(!showPicker)}
              style={styles.touchableText}
              activeOpacity={0.7}
            >
              <ThemedText
                variant={value ? 'onBackground' : 'onSurfaceVariant'}
                style={styles.inputText}
              >
                {formatDisplayDate(value)}
              </ThemedText>
            </TouchableOpacity>
          </ThemedView>
        </ThemedView>

        <ThemedView style={styles.errorContainer} overrideTheme>
          {error && <ThemedText style={styles.errorText}>{error}</ThemedText>}
        </ThemedView>

        {/* Calendar Popup */}
        {showPicker && (
          <ThemedView style={styles.calendarContainer} overrideTheme>
            <DatePicker
              mode="single"
              date={value ? dayjs(value).toDate() : new Date()}
              onChange={handleDateChange}
              styles={{
                ...defaultStyles,
                selected: { backgroundColor: colors.PRIMARY },
                selected_label: { color: colors.ON_PRIMARY },
              }}
            />
          </ThemedView>
        )}
      </ThemedView>
    );
  },
);

const createCustomDatePickerInputStyles = (colors: any) => ({
  container: {
    marginBottom: SPACE.VERTICAL.LIST_SPACING,
  },
  inputWrapper: {
    position: 'relative' as const,
  },
  label: {
    position: 'absolute' as const,
    left: WPX(8),
    top: HPX(6),
    fontSize: FONT.Size_01_Weight_400.fontSize,
    fontFamily: FONT.Size_01_Weight_400.fontFamily,
    fontWeight: FONT.Size_01_Weight_400.fontWeight,
    color: colors.ON_SURFACE_VARIANT,
    backgroundColor: colors.BACKGROUND,
    paddingHorizontal: WPX(8),
    zIndex: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.OUTLINE,
    borderRadius: WPX(12),
    paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
    height: HPX(62),
    justifyContent: 'center',
    backgroundColor: colors.BACKGROUND,
  },
  inputError: {
    borderColor: colors.ERROR50,
  },
  touchableText: {
    flex: 1,
    justifyContent: 'center' as const,
  },
  inputText: {
    fontSize: FONT.Size_04_Weight_400.fontSize,
    fontFamily: FONT.Size_04_Weight_400.fontFamily,
    fontWeight: FONT.Size_04_Weight_400.fontWeight,
  },
  errorContainer: {
    height: HPX(22),
    justifyContent: 'flex-start' as const,
    paddingTop: HPX(1),
  },
  errorText: {
    fontSize: FONT.Size_02_Weight_400.fontSize,
    fontFamily: FONT.Size_02_Weight_400.fontFamily,
    color: colors.ERROR50,
    marginLeft: WPX(4),
  },
  calendarContainer: {
    marginTop: HPX(10),
    backgroundColor: colors.BACKGROUND,
    borderRadius: WPX(12),
    padding: SPACE.HORIZONTAL.SCREEN_SPACING,
    shadowColor: colors.BLACK,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
    borderWidth: 1,
    borderColor: colors.OUTLINE,
  },
});
