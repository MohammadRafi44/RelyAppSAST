import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, Modal, FlatList } from 'react-native';
import { ThemedView } from '@core/components/ThemedView';
import { ThemedText } from '@core/components/ThemedText';
import { useAppTheme } from '@core/hooks/useAppTheme';
import { useAppLocalization } from '@core/hooks/useAppLocalization';
import { WPX, HPX } from '@core/config/ui_config';
import { ETextVariant } from '@core/visuals/app_fonts';
import { ColorScheme } from '@core/visuals/colors';
import { SPACE } from '@utils/designConstants';
import { DropdownIcon } from '@assets/svgs';

interface YearDropdownProps {
  selectedYear: string;
  onYearSelect: (year: string) => void;
}

export const YearDropdown: React.FC<YearDropdownProps> = ({
  selectedYear,
  onYearSelect,
}) => {
  const { colors } = useAppTheme();
  const { isRTL } = useAppLocalization();
  const styles = createStyles(colors, isRTL);
  const [isVisible, setIsVisible] = useState(false);

  // Generate years from 2020 to 2030
  const years = Array.from({ length: 11 }, (_, i) => (2020 + i).toString());

  const handleYearPress = (year: string) => {
    onYearSelect(year);
    setIsVisible(false);
  };

  const renderYearItem = ({ item }: { item: string }) => (
    <TouchableOpacity
      style={[
        styles.yearItem,
        item === selectedYear && styles.selectedYearItem,
      ]}
      onPress={() => handleYearPress(item)}
    >
      <ThemedText
        variant="onSurface"
        style={[
          styles.yearItemText,
          item === selectedYear && styles.selectedYearItemText,
        ]}
        size={ETextVariant.Size_04_Weight_400}
      >
        {item}
      </ThemedText>
    </TouchableOpacity>
  );

  return (
    <>
      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => setIsVisible(true)}
        activeOpacity={0.7}
      >
        <ThemedText
          variant="onSurface"
          style={styles.yearText}
          size={ETextVariant.Size_04_Weight_400}
        >
          {selectedYear}
        </ThemedText>
        <DropdownIcon color={colors.GRAY} />
      </TouchableOpacity>

      <Modal
        visible={isVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setIsVisible(false)}
        >
          <ThemedView style={styles.modalContent} overrideTheme>
            <FlatList
              data={years}
              keyExtractor={item => item}
              renderItem={renderYearItem}
              showsVerticalScrollIndicator={false}
              style={styles.yearList}
            />
          </ThemedView>
        </TouchableOpacity>
      </Modal>
    </>
  );
};

const createStyles = (colors: ColorScheme, isRTL: boolean) =>
  StyleSheet.create({
    dropdown: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: colors.BACKGROUND,
      borderWidth: 1,
      borderColor: colors.BORDER_OUTLINE,
      borderRadius: WPX(8),
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      height: HPX(62),
    },
    yearText: {
      color: colors.BASE_TEXT,
    },
    dropdownIcon: {
      fontSize: WPX(12),
      color: colors.BASE_TEXT,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: colors.BLACK50,
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContent: {
      backgroundColor: colors.BACKGROUND,
      borderRadius: WPX(12),
      maxHeight: HPX(300),
      width: '70%',
      shadowColor: colors.SHADOW,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
      overflow: 'hidden',
    },
    yearList: {
      maxHeight: HPX(300),
    },
    yearItem: {
      paddingHorizontal: WPX(16),
      paddingVertical: HPX(12),
      borderBottomWidth: 1,
      borderBottomColor: colors.BORDER_OUTLINE,
    },
    selectedYearItem: {
      backgroundColor: colors.PRIMARY,
    },
    yearItemText: {
      color: colors.BASE_TEXT,
      textAlign: 'center',
    },
    selectedYearItemText: {
      color: colors.ON_PRIMARY,
    },
  });
