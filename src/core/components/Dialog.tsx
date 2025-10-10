import React from 'react';
import {
  Modal,
  TouchableOpacity,
  StyleSheet,
  GestureResponderEvent,
  I18nManager,
} from 'react-native';
import { ThemedView } from './ThemedView';
import { ThemedText } from './ThemedText';
import { useAppTheme } from '@core/hooks';
import {
  _scaleBorderRadius,
  _scaleFontSize,
  _scaleHeight,
  _scaleWidth,
} from '@config/ui_config';
import app_fonts from '@visuals/app_fonts';
import { ColorScheme } from '@visuals/colors';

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
 * Simple and clean Dialog Component
 *
 * Features:
 * - Automatic theme adaptation
 * - RTL support
 * - Clean typography hierarchy
 * - Minimal styling approach
 */
const Dialog: React.FC<DialogProps> = ({
  visible,
  title,
  description,
  buttons,
  onBackdropPress,
}) => {
  const { colors } = useAppTheme();
  const isRTL = I18nManager.isRTL;
  const styles = createDialogStyles(colors, isRTL);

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
        onPress={onBackdropPress}
      >
        {/* Dialog Card */}
        <ThemedView variant="surface" style={styles.dialogCard}>
          <TouchableOpacity
            activeOpacity={1}
            onPress={e => e.stopPropagation()}
            style={styles.dialogContent}
          >
            {/* Content Section */}
            <ThemedView style={styles.content}>
              {/* Title */}
              <ThemedText variant="onSurface" style={styles.title}>
                {title}
              </ThemedText>

              {/* Description */}
              {description && (
                <ThemedText
                  variant="onSurfaceVariant"
                  style={styles.description}
                >
                  {description}
                </ThemedText>
              )}
            </ThemedView>

            {/* Actions Section */}
            <ThemedView style={styles.actions}>
              {buttons.map((button, index) => (
                <TouchableOpacity
                  key={index}
                  style={[styles.button, index > 0 && styles.buttonSpacing]}
                  onPress={button.onPress}
                  activeOpacity={0.7}
                >
                  <ThemedText
                    customColor={colors.PRIMARY}
                    style={styles.buttonText}
                  >
                    {button.text}
                  </ThemedText>
                </TouchableOpacity>
              ))}
            </ThemedView>
          </TouchableOpacity>
        </ThemedView>
      </TouchableOpacity>
    </Modal>
  );
};

const createDialogStyles = (colors: ColorScheme, isRTL: boolean) => {
  return StyleSheet.create({
    backdrop: {
      flex: 1,
      backgroundColor: colors.BLACK50,
      justifyContent: 'center',
      alignItems: 'center',
    },
    dialogCard: {
      width: '100%',
      maxWidth: _scaleWidth(85),
      borderRadius: _scaleBorderRadius(5),
      shadowColor: colors.BLACK,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 8,
      elevation: 8,
    },
    dialogContent: {
      width: '100%',
    },
    content: {
      padding: _scaleWidth(6),
      gap: _scaleHeight(3),
      backgroundColor: colors.SURFACE,
      borderTopLeftRadius: _scaleBorderRadius(3),
      borderTopRightRadius: _scaleBorderRadius(3),
      overflow: 'hidden',
    },
    title: {
      fontFamily: app_fonts.bold,
      fontSize: _scaleFontSize(2.7),
      lineHeight: _scaleFontSize(3),
      marginBottom: _scaleHeight(1),
      textAlign: isRTL ? 'right' : 'left',
    },
    description: {
      fontFamily: app_fonts.regular,
      fontSize: _scaleFontSize(2),
      lineHeight: _scaleFontSize(2.5),
      opacity: 0.8,
      marginBottom: _scaleHeight(2),
      textAlign: isRTL ? 'right' : 'left',
    },
    actions: {
      flexDirection: 'row',
      justifyContent: isRTL ? 'flex-start' : 'flex-end',
      alignItems: 'center',
      paddingHorizontal: _scaleWidth(6),
      paddingTop: _scaleHeight(1.5),
      paddingBottom: _scaleHeight(2.5),
      backgroundColor: colors.SURFACE,
      borderBottomLeftRadius: _scaleBorderRadius(3),
      borderBottomRightRadius: _scaleBorderRadius(3),
      overflow: 'hidden',
    },
    button: {
      alignItems: 'center',
    },
    buttonSpacing: {
      marginLeft: _scaleWidth(4),
    },
    buttonText: {
      fontFamily: app_fonts.medium,
      fontSize: _scaleFontSize(2),
      textAlign: 'center',
    },
  });
};

export default Dialog;
