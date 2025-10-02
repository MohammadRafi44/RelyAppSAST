import { FaqIcon } from '@assets/svgs';
import { ThemedText, ThemedView } from '@core/components';
import { _scaleFontSize, _scaleWidth } from '@core/config/ui_config';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { ColorScheme } from '@core/visuals/colors';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

interface ScreenHeaderProps {
  onBackPress: () => void;
  onHelpPress: () => void;
  title?: string;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  onBackPress,
  onHelpPress,
  title,
}) => {
  const { colors } = useAppTheme();
  const { isRTL } = useAppLocalization();
  const styles = createScreenHeaderStyles(colors, isRTL);

  return (
    <ThemedView style={styles.outerContainer}>
      <ThemedView style={styles.container} overrideTheme>
        <TouchableOpacity style={styles.backButton} onPress={onBackPress}>
          <Icon
            name={isRTL ? 'arrow-forward' : 'arrow-back'}
            size={styles.backIcon.fontSize}
            color={colors.ON_BACKGROUND}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.helpButton} onPress={onHelpPress}>
          <FaqIcon
            color={styles.helpIcon.color}
            width={styles.helpIcon.fontSize}
            height={styles.helpIcon.fontSize}
          />
        </TouchableOpacity>
      </ThemedView>
      <ThemedText style={styles.titleStyle}>{title}</ThemedText>
    </ThemedView>
  );
};

const createScreenHeaderStyles = (colors: ColorScheme, isRTL: boolean) => {
  return StyleSheet.create({
    outerContainer: {
      backgroundColor: colors.SURFACE_VARIANT,
    },
    container: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },

    backButton: {
      width: _scaleWidth(8),
      height: _scaleWidth(8),
      justifyContent: 'center',
      alignItems: 'center',
    },

    backIcon: {
      fontSize: _scaleFontSize(4),
    },

    helpButton: {
      width: _scaleWidth(8),
      height: _scaleWidth(8),
      justifyContent: 'center',
      alignItems: 'center',
    },

    helpIcon: {
      fontSize: _scaleFontSize(4),
      color: colors.ON_BACKGROUND,
    },
    titleStyle: {
      fontSize: _scaleFontSize(3),
      lineHeight: _scaleFontSize(8),
    },
  });
};
