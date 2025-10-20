import React from 'react';
import { Dropdown } from 'react-native-element-dropdown';
import { useAppTheme } from '@core/hooks';
import { SPACE } from '@utils/designConstants';
import { FONT } from '@visuals/typography';
import { HPX, WPX } from '@config/ui_config';
import { ThemedText, ThemedView } from '@component';

interface DropdownItem {
  label: string;
  value: string;
}

interface ElementDropdownProps {
  placeholder: string;
  value: string;
  onSelect: (item: DropdownItem) => void;
  error?: string;
  data: DropdownItem[];
  disabled?: boolean;
  ref?: React.RefObject<any>;
}

const ThemedDropdown: React.FC<ElementDropdownProps> = ({
  ref,
  placeholder,
  value,
  onSelect,
  error,
  data,
  disabled = false,
}) => {
  const { colors } = useAppTheme();

  const styles = {
    container: {
      marginBottom: SPACE.VERTICAL.LIST_SPACING,
    },
    errorContainer: {
      height: HPX(22),
      justifyContent: 'flex-start' as const,
      paddingTop: HPX(1),
    },
    dropdown: {
      height: HPX(62),
      borderColor: error ? colors.ERROR50 : colors.OUTLINE,
      borderWidth: 1,
      borderRadius: WPX(12),
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      backgroundColor: disabled ? colors.SURFACE_VARIANT : colors.BACKGROUND,
    },
    placeholderStyle: {
      fontSize: FONT.Size_03_Weight_400.fontSize,
      fontFamily: FONT.Size_03_Weight_400.fontFamily,
      color: colors.ON_SURFACE_VARIANT,
    },
    selectedTextStyle: {
      fontSize: FONT.Size_03_Weight_400.fontSize,
      fontFamily: FONT.Size_03_Weight_400.fontFamily,
      color: colors.ON_BACKGROUND,
    },
    inputSearchStyle: {
      height: HPX(50),
      fontSize: FONT.Size_03_Weight_400.fontSize,
      fontFamily: FONT.Size_03_Weight_400.fontFamily,
      color: colors.ON_BACKGROUND,
      backgroundColor: colors.SURFACE,
      borderRadius: WPX(8),
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
    },
    iconStyle: {
      width: WPX(20),
      height: HPX(20),
    },
    item: {
      padding: HPX(16),
      flexDirection: 'row' as const,
      justifyContent: 'space-between' as const,
      alignItems: 'center' as const,
    },
    textItem: {
      flex: 1,
      fontSize: FONT.Size_03_Weight_400.fontSize,
      fontFamily: FONT.Size_03_Weight_400.fontFamily,
      color: colors.ON_BACKGROUND,
    },
    errorText: {
      fontSize: FONT.Size_02_Weight_400.fontSize,
      fontFamily: FONT.Size_02_Weight_400.fontFamily,
      color: colors.ERROR50,
      marginTop: HPX(8),
    },
    label: {
      fontSize: FONT.Size_02_Weight_500.fontSize,
      fontFamily: FONT.Size_02_Weight_500.fontFamily,
      color: error ? colors.ERROR50 : colors.ON_SURFACE_VARIANT,
      marginBottom: HPX(8),
    },
  };

  return (
    <ThemedView style={styles.container} overrideTheme>
      <Dropdown
        ref={ref}
        style={styles.dropdown}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        data={data}
        search
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={placeholder}
        searchPlaceholder="Search..."
        value={value}
        onChange={onSelect}
        disable={disabled}
        renderItem={(item: DropdownItem) => (
          <ThemedView style={styles.item} overrideTheme>
            <ThemedText style={styles.textItem}>{item.label}</ThemedText>
          </ThemedView>
        )}
      />
      <ThemedView style={styles.errorContainer} overrideTheme>
        {error && <ThemedText style={styles.errorText}>{error}</ThemedText>}
      </ThemedView>
    </ThemedView>
  );
};

export default ThemedDropdown;
