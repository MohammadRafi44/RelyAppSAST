export default {
  light: 'SSTArabicLight',
  regular: 'SSTArabicRoman',
  medium: 'SSTArabicMedium',
  bold: 'SSTArabicBold',
};
export const ETextVariant = {
  Size_01_Weight_400: 'Size_01_Weight_400',
  Size_01_Weight_500: 'Size_01_Weight_500',
  Size_02_Weight_400: 'Size_02_Weight_400',
  Size_02_Weight_500: 'Size_02_Weight_500',
  Size_03_Weight_400: 'Size_03_Weight_400',
  Size_03_Weight_500: 'Size_03_Weight_500',
  Size_04_Weight_400: 'Size_04_Weight_400',
  Size_04_Weight_500: 'Size_04_Weight_500',
  Size_05_Weight_400: 'Size_05_Weight_400',
  Size_05_Weight_500: 'Size_05_Weight_500',
  Size_06_Weight_400: 'Size_06_Weight_400',
  Size_06_Weight_500: 'Size_06_Weight_500',
  Size_07_Weight_400: 'Size_07_Weight_400',
  Size_07_Weight_500: 'Size_07_Weight_500',
  Size_08_Weight_400: 'Size_08_Weight_400',
  Size_08_Weight_500: 'Size_08_Weight_500',
} as const;
export type ETextVariantKey = keyof typeof ETextVariant