import { ThemedText } from '@component/ThemedText';
import { ThemedView } from '@component/ThemedView';
import { _fontPX, HPX, WPX } from '@config/ui_config';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { TextInput } from 'react-native';
import { SPACE } from '@utils/designConstants';
import { ColorScheme } from '@visuals/colors';
import { FONT } from '@visuals/typography';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, FlatList, Modal, TouchableOpacity } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { countries, Country } from '../../data/countries';

interface CountryDropdownProps {
  label: string;
  value: string;
  onSelect: (country: Country) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  style?: any;
}

const CountryDropdown: React.FC<CountryDropdownProps> = ({
  label,
  value,
  onSelect,
  placeholder = 'Select country',
  error,
  disabled = false,
  style,
}) => {
  const { colors, isDark } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createCountryDropdownStyles(colors, isRTL, isDark);

  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isFocused] = useState(false);
  const animatedValue = useRef(new Animated.Value(value ? 1 : 0)).current;

  const selectedCountry = countries.find(country => country.name === value);

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isFocused || value ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isFocused, value, animatedValue]);

  const filteredCountries = countries.filter(country =>
    country.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleSelect = (country: Country) => {
    onSelect(country.name as unknown as Country);
    setIsOpen(false);
    setSearchQuery('');
  };

  const labelStyle = {
    position: 'absolute' as const,
    left: WPX(8),
    top: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [HPX(20), HPX(6)],
    }),
    fontSize: animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: [
        FONT.Size_03_Weight_400.fontSize,
        FONT.Size_02_Weight_500.fontSize,
      ],
    }),
    color: error
      ? colors.ERROR50
      : isFocused
      ? colors.PRIMARY
      : colors.ON_SURFACE_VARIANT,
    backgroundColor: disabled ? colors.SURFACE_VARIANT : colors.BACKGROUND,
    paddingHorizontal: WPX(8),
    zIndex: 1,
  };

  return (
    <ThemedView style={[styles.container, style]} overrideTheme>
      <ThemedView style={styles.inputWrapper} overrideTheme>
        <Animated.Text style={labelStyle}>{label}</Animated.Text>
        <TouchableOpacity
          style={[
            styles.input,
            error && styles.inputError,
            disabled && styles.inputDisabled,
          ]}
          onPress={() => !disabled && setIsOpen(true)}
          disabled={disabled}
        >
          <ThemedText
            style={[
              styles.inputText,
              {
                color: disabled
                  ? colors.ON_SURFACE_VARIANT
                  : colors.ON_BACKGROUND,
              },
            ]}
            overrideTheme
          >
            {selectedCountry
              ? selectedCountry.name
              : isFocused
              ? placeholder
              : ''}
          </ThemedText>
          <FontAwesome
            name="angle-down"
            size={_fontPX(26)}
            color={colors.ON_SURFACE_VARIANT}
          />
        </TouchableOpacity>
      </ThemedView>

      <ThemedView style={styles.errorContainer} overrideTheme>
        {error && <ThemedText style={styles.errorText}>{error}</ThemedText>}
      </ThemedView>

      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setIsOpen(false)}
        >
          <ThemedView style={styles.modalContent} overrideTheme>
            <ThemedView style={styles.searchContainer} overrideTheme>
              <TextInput
                style={styles.searchInput}
                placeholder={t('emergencyContacts.searchCountries')}
                placeholderTextColor={colors.ON_SURFACE_VARIANT}
                value={searchQuery}
                onChangeText={setSearchQuery}
                autoFocus
              />
            </ThemedView>
            <FlatList
              data={filteredCountries}
              keyExtractor={item => item.code}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.countryItem,
                    selectedCountry?.code === item.code &&
                      styles.selectedCountryItem,
                  ]}
                  onPress={() => handleSelect(item)}
                >
                  <ThemedText
                    style={[
                      styles.countryName,
                      selectedCountry?.code === item.code &&
                        styles.selectedCountryName,
                    ]}
                    overrideTheme
                  >
                    {item.name}
                  </ThemedText>
                  <ThemedText
                    style={[
                      styles.countryPrefix,
                      selectedCountry?.code === item.code &&
                        styles.selectedCountryPrefix,
                    ]}
                    overrideTheme
                  >
                    {item.prefix}
                  </ThemedText>
                </TouchableOpacity>
              )}
              style={styles.countryList}
              showsVerticalScrollIndicator={false}
            />
          </ThemedView>
        </TouchableOpacity>
      </Modal>
    </ThemedView>
  );
};

export default CountryDropdown;

const createCountryDropdownStyles = (
  colors: ColorScheme,
  isRTL: boolean,
  isDark: boolean,
) => ({
  container: {
    marginBottom: SPACE.VERTICAL.LIST_SPACING,
  },
  inputWrapper: {
    position: 'relative' as const,
  },
  errorContainer: {
    height: HPX(22),
    justifyContent: 'flex-start' as const,
    paddingTop: HPX(1),
  },
  input: {
    borderWidth: 1,
    borderColor: colors.OUTLINE,
    borderRadius: WPX(12),
    paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
    height: HPX(62),
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    backgroundColor: colors.BACKGROUND,
  },
  inputError: {
    borderColor: colors.ERROR50,
  },
  inputDisabled: {
    backgroundColor: colors.SURFACE_VARIANT,
    borderColor: colors.OUTLINE,
  },
  inputText: {
    fontSize: FONT.Size_03_Weight_400.fontSize,
    fontFamily: FONT.Size_03_Weight_400.fontFamily,
    flex: 1,
  },
  errorText: {
    fontSize: FONT.Size_02_Weight_400.fontSize,
    fontFamily: FONT.Size_02_Weight_400.fontFamily,
    color: colors.ERROR50,
    marginTop: HPX(8),
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: isDark ? colors.WHITE50 : colors.BLACK50,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  },
  modalContent: {
    backgroundColor: colors.BACKGROUND,
    borderRadius: WPX(12),
    width: '90%' as const,
    maxHeight: '70%' as const,
    overflow: 'hidden' as const,
  },
  searchContainer: {
    padding: SPACE.HORIZONTAL.SCREEN_SPACING,
    borderBottomWidth: 1,
    borderBottomColor: colors.OUTLINE,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: colors.OUTLINE,
    borderRadius: HPX(12),
    paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
    height: HPX(62),
    fontSize: FONT.Size_03_Weight_400.fontSize,
    fontFamily: FONT.Size_03_Weight_400.fontFamily,
    color: colors.ON_BACKGROUND,
    backgroundColor: colors.SURFACE,
  },
  countryList: {
    maxHeight: HPX(300),
  },
  countryItem: {
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    alignItems: 'center' as const,
    paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
    height: HPX(62),
    borderBottomWidth: 1,
    borderBottomColor: colors.OUTLINE,
  },
  selectedCountryItem: {
    backgroundColor: colors.PRIMARY,
  },
  countryName: {
    fontSize: FONT.Size_03_Weight_400.fontSize,
    fontFamily: FONT.Size_03_Weight_400.fontFamily,
    color: colors.ON_BACKGROUND,
    flex: 1,
  },
  selectedCountryName: {
    color: colors.WHITE,
    fontFamily: FONT.Size_03_Weight_500.fontFamily,
  },
  countryPrefix: {
    fontSize: FONT.Size_03_Weight_400.fontSize,
    fontFamily: FONT.Size_03_Weight_400.fontFamily,
    color: colors.ON_SURFACE_VARIANT,
  },
  selectedCountryPrefix: {
    color: colors.WHITE,
    fontFamily: FONT.Size_03_Weight_500.fontFamily,
  },
});
