import Toast from 'react-native-simple-toast';
import { StylesIOS } from 'react-native-simple-toast/lib/typescript/NativeSimpleToast';


export const showToast = (
  message: string = "",
  duration: number = Toast.SHORT,
  options: StylesIOS = {}
): void => {
  Toast.show(message, duration ?? Toast.SHORT, options);
};
