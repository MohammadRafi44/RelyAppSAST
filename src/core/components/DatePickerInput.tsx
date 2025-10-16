import React, { useState } from 'react';
import { TouchableOpacity, Platform, Text } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { ThemedText, ThemedView } from './index';
import { HPX, WPX } from '@core/config/ui_config';
import { useAppTheme } from '@core/hooks';
import { SPACE } from '@utils/designConstants';
import { FONT } from '@visuals/typography';

interface DatePickerInputProps {
  value: string;
  onChange: (date: string) => void;
  placeholder?: string;
  label?: string;
  maximumDate?: Date;
  minimumDate?: Date;
  error?: string;
  disabled?: boolean;
}

export const DatePickerInput: React.FC<DatePickerInputProps> = ({
  value,
  onChange,
  placeholder = 'Select date',
  label,
  maximumDate,
  minimumDate,
  error,
  disabled = false,
}) => {
  const { colors } = useAppTheme();
  const [showPicker, setShowPicker] = useState(false);
  const styles = createDatePickerInputStyles(colors);

  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowPicker(false);
    }

    if (selectedDate) {
      const formattedDate = selectedDate.toISOString().split('T')[0];
      onChange(formattedDate);

      // ✅ Close picker on iOS too after selection
      if (Platform.OS === 'ios') {
        setShowPicker(false);
      }
    } else if (Platform.OS === 'ios' && event.type === 'dismissed') {
      // ✅ Handle cancel on iOS
      setShowPicker(false);
    }
  };

  const formatDisplayDate = (dateString: string) => {
    if (!dateString) return placeholder;
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString();
    } catch {
      return dateString;
    }
  };

  const openPicker = () => {
    if (!disabled) {
      setShowPicker(true);
    }
  };

  return (
    <ThemedView style={styles.container} overrideTheme>
      <ThemedView style={styles.inputWrapper} overrideTheme>
        {label && <ThemedText style={styles.label}>{label}</ThemedText>}
        <TouchableOpacity
          onPress={openPicker}
          disabled={disabled}
          style={[
            styles.input,
            error && styles.inputError,
            disabled && styles.inputDisabled,
          ]}
        >
          <ThemedText
            variant={value ? 'onBackground' : 'onSurfaceVariant'}
            style={styles.inputText}
          >
            {formatDisplayDate(value)}
          </ThemedText>
        </TouchableOpacity>
      </ThemedView>

      <ThemedView style={styles.errorContainer} overrideTheme>
        {error && <Text style={styles.errorText}>{error}</Text>}
      </ThemedView>

      {showPicker && (
        <DateTimePicker
          value={value ? new Date(value) : new Date()}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleDateChange}
          maximumDate={maximumDate}
          minimumDate={minimumDate}
        />
      )}
    </ThemedView>
  );
};

const createDatePickerInputStyles = (colors: any) => ({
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
  inputDisabled: {
    backgroundColor: colors.SURFACE_VARIANT,
    opacity: 0.6,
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
});
