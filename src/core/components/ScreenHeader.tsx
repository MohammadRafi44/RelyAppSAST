import { ThemedText, ThemedView } from '@core/components';
import { _scaleFontSize, _scaleWidth, HPX } from '@core/config/ui_config';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { ColorScheme } from '@core/visuals/colors';
import { goBack } from '@routes/navigation_handler';
import { ETextVariant } from '@visuals/app_fonts';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

interface ScreenHeaderProps {
  onBackPress?: () => void;
  title?: string;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  onBackPress,
  title,
}) => {
  const { colors } = useAppTheme();
  const { isRTL } = useAppLocalization();
  const styles = createScreenHeaderStyles(colors, isRTL);
  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress();
    } else {
      goBack();
    }
  };

  return (
    <ThemedView style={styles.outerContainer}>
      <ThemedView style={styles.container} overrideTheme>
        <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
          <Icon
            name={isRTL ? 'arrow-forward' : 'arrow-back'}
            size={styles.backIcon.fontSize}
            color={colors.ON_BACKGROUND}
          />
        </TouchableOpacity>
      </ThemedView>
      {title && (
        <ThemedText
          size={ETextVariant.Size_07_Weight_500}
          style={styles.titleStyle}
        >
          {title}
        </ThemedText>
      )}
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
      marginTop: HPX(15),
    },
  });
};
