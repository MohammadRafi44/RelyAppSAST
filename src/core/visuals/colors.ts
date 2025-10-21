// Base color palette - these remain consistent across themes
export const baseColors = {
  // Primary
  PRIMARY: '#DE0090',
  PRIMARY10: '#84320F',
  PRIMARY20: '#84320F',
  PRIMARY30: '#471900',
  PRIMARY40: '#C1502D',
  PRIMARY50: '#FE7758',
  PRIMARY60: '#FE7758',
  PRIMARY70: '#FE7758',
  PRIMARY80: '#FFB6AB',
  PRIMARY85: '#FFEEFF',
  PRIMARY90: '#FFDFDB',
  PRIMARY95: '#FFF3F2',
  PRIMARY100: '#FFF3F2',

  // Accent
  ACCENT0: '#151631',
  ACCENT10: '#151631',
  ACCENT20: '#151631',
  ACCENT30: '#151631',
  ACCENT40: '#0E197B',
  ACCENT50: '#0028E2',
  ACCENT60: '#4670F9',
  ACCENT70: '#9EC0FF',
  ACCENT80: '#D9EAFF',
  ACCENT90: '#F0F7FF',
  ACCENT95: '#F0F7FF',
  ACCENT100: '#F0F7FF',

  // Success
  SUCCESS: '#006D4C',
  SUCCESS0: '#07642E',
  SUCCESS10: '#07642E',
  SUCCESS20: '#16A044',
  SUCCESS30: '#16A044',
  SUCCESS40: '#16A044',
  SUCCESS50: '#50C470',
  SUCCESS60: '#50C470',
  SUCCESS70: '#7CDA94',
  SUCCESS80: '#A8E5B8',
  SUCCESS90: '#D4F0DC',
  SUCCESS95: '#E5F7EF',
  SUCCESS100: '#F5FFF7',

  // Warning
  WARNING0: '#8F5F00',
  WARNING10: '#8F5F00',
  WARNING20: '#FC9505',
  WARNING30: '#FC9505',
  WARNING40: '#FC9505',
  WARNING50: '#FFBD66',
  WARNING60: '#FFBD66',
  WARNING70: '#FFD18A',
  WARNING80: '#FFE5AE',
  WARNING90: '#FFF8D2',
  WARNING95: '#FFFAEB',
  WARNING100: '#FFFDF5',

  // Error
  ERROR: '#AA2B12',
  ERROR0: '#8D210B',
  ERROR10: '#8D210B',
  ERROR20: '#E23424',
  ERROR30: '#E23424',
  ERROR40: '#E23424',
  ERROR45: '#FF6B6B',
  ERROR50: '#F86865',
  ERROR60: '#F86865',
  ERROR70: '#FA908F',
  ERROR80: '#FBB8B9',
  ERROR85: '#FFDDDB',
  ERROR90: '#FCE0E0',
  ERROR95: '#FFF0F0',
  ERROR100: '#FFF7F7',

  // Info
  INFO0: '#151631',
  INFO10: '#151631',
  INFO20: '#151631',
  INFO30: '#151631',
  INFO40: '#0E197B',
  INFO50: '#0028E2',
  INFO60: '#4670F9',
  INFO70: '#9EC0FF',
  INFO80: '#D9EAFF',
  INFO90: '#F0F7FF',
  INFO95: '#F0F7FF',
  INFO100: '#F0F7FF',

  // Teal
  TEAL0: '#07642E',
  TEAL10: '#07642E',
  TEAL20: '#16A044',
  TEAL30: '#16A044',
  TEAL40: '#16A044',
  TEAL50: '#50C470',
  TEAL60: '#50C470',
  TEAL70: '#7CDA94',
  TEAL80: '#A8E5B8',
  TEAL90: '#D4F0DC',
  TEAL95: '#E9FBED',
  TEAL100: '#F5FFF7',

  // Custom
  LAVENDER_BLOOM: '#E0B0F2',
  LOWER_LEFT_BLOOM: '#D7A9F0',
  BOTTOM_BLOOM: '#E9CFF9',
  RIGHT_BOTTOM_BLOOM: '#F3A0D8',
  DEEP_PURPLE: '#30004F',
  PROGRESS_COLOR: '#2EA0B0',
  TEAL_BLUE: '#2EA0B0',
  LIGHT_AQUA: '#E8FBFC',
  LIGHT_AQUA_2: '#93D3DA',
  NEUTRAL_GRAY: '#656A70',
  MUTED_VIOLET_GRAY: '#948D9B',
  GOLDEN_AMBER: '#C08906',
  DARK_AMBER: '#906A04',
  DIVIDER_COLOR: '#EAE8ED',
  SOFT_LAVENDER: '#EAE8ED',
  GREEN_AMBER: '#009162',
  GREEN_AMBER_LIGHT: '#A3D6C0',
  PASTEL_PINK: '#FFF7FF',

  //Transparent
  TRANSPARENT: 'transparent',
};

// Light theme colors
export const lightColors = {
  ...baseColors,

  // Background colors
  BACKGROUND: '#FFFFFF',
  SURFACE: '#F8F9FA',
  SURFACE_VARIANT: '#F1F3F4',
  SURFACE_CONTAINER: '#F6F0FA',

  // Deep Purple variants for light theme
  DEEP_PURPLE_LIGHT: '#4A0066',
  DEEP_PURPLE_MEDIUM: '#30004F',
  DEEP_PURPLE_DARK: '#1F0033',
  SURFACE_CONTAINER_LIGHT: '#F6F0FA',
  ON_SECONDARY_VARIANT: '#19151A99',

  // Text colors
  ON_BACKGROUND: '#1A1A1A',
  BASE_TEXT: '#19151A',
  ON_SURFACE: '#1A1A1A',
  ON_SURFACE_VARIANT: '#5F6368',
  ON_PRIMARY: '#FFFFFF',
  ON_SECONDARY: '#FFFFFF',
  GRAY: '#625B68',
  GRAY_MODAL: '#EFEDF2',
  WARNING_BORDER: '#FDCB7F',
  WARNING_BG: '#FFF6D7',

  // Neutral colors for light theme
  NEUTRAL0: '#151631',
  NEUTRAL10: '#151631',
  NEUTRAL20: '#34385C',
  NEUTRAL30: '#34385C',
  NEUTRAL40: '#5F6586',
  NEUTRAL50: '#5F6586',
  NEUTRAL60: '#959BB1',
  NEUTRAL70: '#959BB1',
  NEUTRAL80: '#C9CDDB',
  NEUTRAL90: '#E5E9EF',
  NEUTRAL95: '#F5F7FA',
  NEUTRAL100: '#FFFFFF',

  // Border colors
  OUTLINE: '#E0E0E0',
  OUTLINE_VARIANT: '#F0F0F0',
  BORDER_OUTLINE: '#F0EBF5',

  // Shadow colors
  SHADOW: 'rgba(0, 0, 0, 0.1)',
  SHADOW_VARIANT: 'rgba(0, 0, 0, 0.05)',

  // Overlay colors
  BLACK: '#000000',
  BLACK5: 'rgba(0, 0, 0, 0.05)',
  BLACK10: 'rgba(0, 0, 0, 0.1)',
  BLACK20: 'rgba(0, 0, 0, 0.2)',
  BLACK30: 'rgba(0, 0, 0, 0.3)',
  BLACK40: 'rgba(0, 0, 0, 0.4)',
  BLACK50: 'rgba(0, 0, 0, 0.5)',
  BLACK60: 'rgba(0, 0, 0, 0.6)',
  BLACK70: 'rgba(0, 0, 0, 0.7)',
  BLACK80: 'rgba(0, 0, 0, 0.8)',
  BLACK90: 'rgba(0, 0, 0, 0.9)',

  WHITE: '#FFFFFF',
  WHITE5: 'rgba(255, 255, 255, 0.05)',
  WHITE10: 'rgba(255, 255, 255, 0.1)',
  WHITE20: 'rgba(255, 255, 255, 0.2)',
  WHITE30: 'rgba(255, 255, 255, 0.3)',
  WHITE40: 'rgba(255, 255, 255, 0.4)',
  WHITE50: 'rgba(255, 255, 255, 0.5)',
  WHITE60: 'rgba(255, 255, 255, 0.6)',
  WHITE70: 'rgba(255, 255, 255, 0.7)',
  WHITE80: 'rgba(255, 255, 255, 0.8)',
  WHITE90: 'rgba(255, 255, 255, 0.9)',
};

// Dark theme colors
export const darkColors = {
  ...baseColors,

  // Background colors
  BACKGROUND: '#0A0A0A',
  SURFACE: '#1A1A1A',
  SURFACE_VARIANT: '#2A2A2A',
  SURFACE_CONTAINER: '#1E1E1E',

  // Deep Purple variants for dark theme
  DEEP_PURPLE_LIGHT: '#5C0080',
  DEEP_PURPLE_MEDIUM: '#4A0066',
  DEEP_PURPLE_DARK: '#30004F',
  SURFACE_CONTAINER_LIGHT: '#F6F0FA',
  // Text colors
  ON_BACKGROUND: '#FFFFFF',
  BASE_TEXT: '#FFFFFF',
  ON_SURFACE: '#FFFFFF',
  ON_SURFACE_VARIANT: '#B0B0B0',
  ON_PRIMARY: '#FFFFFF',
  ON_SECONDARY: '#FFFFFF',
  ON_SECONDARY_VARIANT: '#E0E0E0',
  GRAY: '#625B68',
  GRAY_MODAL: '#EFEDF2',
  WARNING_BORDER: '#FDCB7F',
  WARNING_BG: '#FFF6D7',

  // Neutral colors for dark theme
  NEUTRAL0: '#FFFFFF',
  NEUTRAL10: '#F0F0F0',
  NEUTRAL20: '#E0E0E0',
  NEUTRAL30: '#D0D0D0',
  NEUTRAL40: '#B0B0B0',
  NEUTRAL50: '#909090',
  NEUTRAL60: '#707070',
  NEUTRAL70: '#505050',
  NEUTRAL80: '#404040',
  NEUTRAL90: '#303030',
  NEUTRAL95: '#202020',
  NEUTRAL100: '#151631',

  // Border colors
  OUTLINE: '#404040',
  OUTLINE_VARIANT: '#2A2A2A',

  // Shadow colors
  SHADOW: 'rgba(0, 0, 0, 0.3)',
  SHADOW_VARIANT: 'rgba(0, 0, 0, 0.2)',

  // Overlay colors
  BLACK: '#000000',
  BLACK5: 'rgba(0, 0, 0, 0.05)',
  BLACK10: 'rgba(0, 0, 0, 0.1)',
  BLACK20: 'rgba(0, 0, 0, 0.2)',
  BLACK30: 'rgba(0, 0, 0, 0.3)',
  BLACK40: 'rgba(0, 0, 0, 0.4)',
  BLACK50: 'rgba(0, 0, 0, 0.5)',
  BLACK60: 'rgba(0, 0, 0, 0.6)',
  BLACK70: 'rgba(0, 0, 0, 0.7)',
  BLACK80: 'rgba(0, 0, 0, 0.8)',
  BLACK90: 'rgba(0, 0, 0, 0.9)',

  WHITE: '#FFFFFF',
  WHITE5: 'rgba(255, 255, 255, 0.05)',
  WHITE10: 'rgba(255, 255, 255, 0.1)',
  WHITE20: 'rgba(255, 255, 255, 0.2)',
  WHITE30: 'rgba(255, 255, 255, 0.3)',
  WHITE40: 'rgba(255, 255, 255, 0.4)',
  WHITE50: 'rgba(255, 255, 255, 0.5)',
  WHITE60: 'rgba(255, 255, 255, 0.6)',
  WHITE70: 'rgba(255, 255, 255, 0.7)',
  WHITE80: 'rgba(255, 255, 255, 0.8)',
  WHITE90: 'rgba(255, 255, 255, 0.9)',
};

// Theme type definitions
export type Theme = 'light' | 'dark';
export type ColorScheme = typeof lightColors;

// Theme configuration
export const themeConfig = {
  light: lightColors,
  dark: darkColors,
} as const;

// Default export for backward compatibility
export default lightColors;
