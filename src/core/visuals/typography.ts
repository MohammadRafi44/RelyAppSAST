import { _fontPX } from '@config/ui_config';
import { TextStyle } from 'react-native';
import app_fonts from './app_fonts';

export interface IThemeFontType {
  fontSize: number;
  fontWeight: TextStyle['fontWeight'];
  fontFamily:string
}

export interface IThemeFonts {
  Size_01_Weight_400: IThemeFontType;
  Size_01_Weight_500: IThemeFontType;
  Size_02_Weight_400: IThemeFontType;
  Size_02_Weight_500: IThemeFontType;
  Size_03_Weight_400: IThemeFontType;
  Size_03_Weight_500: IThemeFontType;
  Size_04_Weight_400: IThemeFontType;
  Size_04_Weight_500: IThemeFontType;
  Size_05_Weight_400: IThemeFontType;
  Size_05_Weight_500: IThemeFontType;
  Size_06_Weight_400: IThemeFontType;
  Size_06_Weight_500: IThemeFontType;
  Size_07_Weight_400: IThemeFontType;
  Size_07_Weight_500: IThemeFontType;
  Size_08_Weight_400: IThemeFontType;
  Size_08_Weight_500: IThemeFontType;
}

export const FONT: IThemeFonts = {
  Size_01_Weight_400: { fontSize: _fontPX(11),fontFamily: app_fonts.regular, fontWeight: '400' },
  Size_01_Weight_500: { fontSize: _fontPX(11),fontFamily: app_fonts.medium, fontWeight: '500' },

  Size_02_Weight_400: { fontSize: _fontPX(12), fontFamily: app_fonts.regular, fontWeight: '400' },
  Size_02_Weight_500: { fontSize: _fontPX(12), fontFamily: app_fonts.medium, fontWeight: '500' },

  Size_03_Weight_400: { fontSize: _fontPX(14), fontFamily: app_fonts.regular, fontWeight: '400' },
  Size_03_Weight_500: { fontSize: _fontPX(14), fontFamily: app_fonts.medium, fontWeight: '500' },

  Size_04_Weight_400: { fontSize: _fontPX(15), fontFamily: app_fonts.regular, fontWeight: '400' },
  Size_04_Weight_500: { fontSize: _fontPX(15), fontFamily: app_fonts.medium, fontWeight: '500' },

  Size_05_Weight_400: { fontSize: _fontPX(17), fontFamily: app_fonts.regular, fontWeight: '400' },
  Size_05_Weight_500: { fontSize: _fontPX(17), fontFamily: app_fonts.medium, fontWeight: '500' },

  Size_06_Weight_400: { fontSize: _fontPX(22), fontFamily: app_fonts.regular, fontWeight: '400' },
  Size_06_Weight_500: { fontSize: _fontPX(22), fontFamily: app_fonts.medium, fontWeight: '500' },

  Size_07_Weight_400: { fontSize: _fontPX(26), fontFamily: app_fonts.regular, fontWeight: '400' },
  Size_07_Weight_500: { fontSize: _fontPX(26), fontFamily: app_fonts.medium, fontWeight: '500' },

  Size_08_Weight_400: { fontSize: _fontPX(32), fontFamily: app_fonts.regular, fontWeight: '400' },
  Size_08_Weight_500: { fontSize: _fontPX(32), fontFamily: app_fonts.medium, fontWeight: '500' },
};
