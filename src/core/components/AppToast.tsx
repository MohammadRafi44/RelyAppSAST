import React from 'react';
import { View, Text } from 'react-native';
import Toast, { BaseToastProps } from 'react-native-toast-message';
import { SuccessGreenIcon, ErrorIcon } from '../assets/svgs';
import { baseColors } from '@visuals/colors';

type ToastType = 'success' | 'error' | 'info';

interface CustomToastProps extends BaseToastProps {
  type: ToastType;
  text1?: string;
  text2?: string;
}

const toastContainerColors = {
  success: baseColors.SUCCESS95,
  error: baseColors.ERROR85,
  info: baseColors.ACCENT95,
};

const toastTextColors = {
    success: baseColors.SUCCESS,
    error: baseColors.ERROR,
    info: baseColors.ACCENT20,
  };

const ToastView = ({ text1, text2, type }: CustomToastProps) => {
  const renderIcon = () => {
    if (type === 'success') {
      return <SuccessGreenIcon width={25} height={25} style={{ marginRight: 10 }} />;
    } else if (type === 'error') {
      return <ErrorIcon width={25} height={25} style={{ marginRight: 10 }} />;
    } else if (type === 'info') {
      return <ErrorIcon width={25} height={25} style={{ marginRight: 10 }} />;
    }
    return null;
  };

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: toastContainerColors[type],
        borderRadius: 12,
        paddingVertical: 15,
        paddingHorizontal: 15,
        marginHorizontal: 20,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 0,
      }}
    >
      {renderIcon()}
      <View style={{ flex: 1 }}>
        <Text style={{ color: toastTextColors[type], fontWeight: '500',fontSize: 12  }}>{text1}</Text>
        {text2 ? (
          <Text style={{ color: toastTextColors[type], opacity: 0.9, fontSize: 12 }}>
            {text2}
          </Text>
        ) : null}
      </View>
    </View>
  );
};

const AppToast = () => {
  const toastConfig = {
    success: (props: CustomToastProps) => (
      <ToastView {...props} type="success" />
    ),
    error: (props: CustomToastProps) => (
      <ToastView {...props} type="error" />
    ),
    info: (props: CustomToastProps) => (
      <ToastView {...props} type="info" />
    ),
  };

  return <Toast config={toastConfig as any} position="bottom" />;
};

export default AppToast;
