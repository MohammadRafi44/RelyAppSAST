import Toast from 'react-native-simple-toast';
import { StylesIOS } from 'react-native-simple-toast/lib/typescript/NativeSimpleToast';
import DeviceInfo from 'react-native-device-info';


export const showToast = (
  message: string = "",
  duration: number = Toast.SHORT,
  options: StylesIOS = {}
): void => {
  Toast.show(message, duration ?? Toast.SHORT, options);
};

export const getDeviceUniqueId = async (): Promise<string> => {
  try {
    const uniqueId = await DeviceInfo.getUniqueId();
    return uniqueId;
  } catch (error) {
    console.error('Error getting device unique ID:', error);
    // Fallback to a random string if device ID fails
    return `device-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
};
