import {
  _scaleBorderRadius,
  _scaleFontSize,
  _scaleHeight,
  _scaleWidth,
} from '@config/ui_config';
import { useAppTheme } from '@core/hooks';
import app_fonts from '@visuals/app_fonts';
import { ColorScheme } from '@visuals/colors';
import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  GestureResponderEvent,
  I18nManager,
} from 'react-native';

export interface DialogButton {
  text: string;
  onPress: (event: GestureResponderEvent) => void;
}

export interface DialogProps {
  visible: boolean;
  title: string;
  description?: string;
  buttons: DialogButton[];
  onBackdropPress?: () => void;
}

/**
 * Global Dialog Component
 *
 * Example Usage:
 * <Dialog
 *   visible={true}
 *   title={t('employeeId.title')}
 *   description={t('employeeId.subtitle')}
 *   buttons={[
 *     { text: t('common.close'), onPress: () => {} },
 *     { text: t('common.open'), onPress: () => {} },
 *   ]}
 *   onBackdropPress={() => setVisible(false)}
 * />
 */
const Dialog: React.FC<DialogProps> = ({
  visible,
  title,
  description,
  buttons,
  onBackdropPress,
}) => {
  const { colors } = useAppTheme(); // get colors from theme
  const styles = createDialogStyles(colors); // create styles dynamically

  const handleBackdropPress = () => {
    if (onBackdropPress) onBackdropPress();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      {/* Backdrop */}
      <TouchableOpacity
        style={styles.backdrop}
        activeOpacity={1}
        onPress={handleBackdropPress}
      >
        {/* Dialog Container */}
        <View style={styles.dialogContainer}>
          <TouchableOpacity
            style={styles.dialog}
            activeOpacity={1}
            onPress={e => e.stopPropagation()} // Prevent closing on dialog press
          >
            {/* Title & Description */}
            <View style={styles.contentContainer}>
              <Text style={styles.title}>{title}</Text>
              {description ? (
                <Text style={styles.description}>{description}</Text>
              ) : null}
            </View>

            {/* Buttons */}
            <View style={styles.actionsContainer}>
              <View style={styles.buttonsContainer}>
                {buttons.map((button, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.button}
                    onPress={button.onPress}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.buttonText}>{button.text}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

const createDialogStyles = (
  colors: ColorScheme,
  isRTL: boolean = I18nManager.isRTL,
) => {
  const styles = StyleSheet.create({
    backdrop: {
      flex: 1,
      backgroundColor: colors.BLACK50,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: _scaleWidth(6),
    },
    dialogContainer: {
      width: '100%',
      maxWidth: _scaleWidth(78), // ~312
      justifyContent: 'center',
      alignItems: 'center',
    },
    dialog: {
      backgroundColor: colors.SURFACE,
      borderRadius: _scaleBorderRadius(3.25), // ~26
      width: '100%',
      shadowColor: colors.SHADOW,
      shadowOffset: { width: 0, height: _scaleHeight(1) },
      shadowOpacity: 0.12,
      shadowRadius: 16,
      elevation: 8,
    },
    contentContainer: {
      alignItems: 'center',
      alignSelf: 'stretch',
      gap: _scaleHeight(1.75), // ~14
      paddingHorizontal: _scaleWidth(6),
      paddingTop: _scaleHeight(2),
      paddingBottom: 0,
    },
    title: {
      fontFamily: app_fonts.bold,
      fontSize: _scaleFontSize(4.5), // ~20
      lineHeight: _scaleFontSize(6.3), // ~28
      color: colors.ON_SURFACE,
      textAlign: isRTL ? 'right' : 'left',
      alignSelf: 'stretch',
    },
    description: {
      fontFamily: app_fonts.regular,
      fontSize: _scaleFontSize(3.2), // ~14
      lineHeight: _scaleFontSize(4.4), // ~19
      letterSpacing: 0.2,
      color: colors.ON_SURFACE_VARIANT,
      textAlign: isRTL ? 'right' : 'left',
      alignSelf: 'stretch',
    },
    actionsContainer: {
      alignItems: 'flex-end',
      alignSelf: 'stretch',
    },
    buttonsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: _scaleWidth(2), // ~8
      paddingHorizontal: _scaleWidth(5), // ~20
      paddingVertical: _scaleHeight(1.5), // ~12
      paddingLeft: _scaleWidth(2), // ~8
    },
    button: {
      justifyContent: 'center',
      alignItems: 'center',
      gap: _scaleWidth(2),
      paddingHorizontal: _scaleWidth(3), // ~12
      paddingVertical: _scaleHeight(1.2), // ~10
      borderRadius: _scaleBorderRadius(50),
      minWidth: _scaleWidth(15), // ~60
      backgroundColor: 'transparent',
    },
    buttonText: {
      fontFamily: app_fonts.medium,
      fontSize: _scaleFontSize(3.2), // ~14
      lineHeight: _scaleFontSize(4.5), // ~20
      letterSpacing: 0.1,
      textAlign: 'center',
      color: colors.PRIMARY,
    },
  });
  return styles;
};
export default Dialog;
