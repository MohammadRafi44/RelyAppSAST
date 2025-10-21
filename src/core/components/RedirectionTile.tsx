import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { ThemedView } from '@core/components/ThemedView';
import { ThemedText } from '@core/components/ThemedText';
import { useAppTheme } from '@core/hooks/useAppTheme';
import { WPX, HPX } from '@core/config/ui_config';
import { LeftIcon, RightIcon } from '@assets/svgs';
import { useAppLocalization } from '@core/hooks/useAppLocalization';
import { ColorScheme } from '@core/visuals/colors';
import { SPACE } from '@core/utils/designConstants';
import { ETextVariant } from '@core/visuals/app_fonts';

interface RedirectionTileProps {
  icon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  rightIconPress?: () => void;
  iconBackgroundColor?: string;
  title: string;
  subtitle?: string;
  onPress?: () => void;
}

export const RedirectionTile: React.FC<RedirectionTileProps> = ({
  icon,
  rightIcon,
  rightIconPress,
  iconBackgroundColor,
  title,
  subtitle,
  onPress,
}) => {
  const { colors } = useAppTheme();
  const { isRTL } = useAppLocalization();
  const styles = createStyles(colors, isRTL);

  const ArrowIcon = isRTL ? LeftIcon : RightIcon;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={styles.container}
    >
      <ThemedView style={styles.content}>
        {icon && (
          <ThemedView
            style={[
              styles.iconContainer,
              iconBackgroundColor && { backgroundColor: iconBackgroundColor },
            ]}
          >
            {icon}
          </ThemedView>
        )}

        <ThemedView style={styles.textContainer}>
          <ThemedText
            variant="onSurface"
            style={styles.title}
            size={ETextVariant.Size_04_Weight_500}
          >
            {title}
          </ThemedText>
          {subtitle && (
            <ThemedText
              variant="onSurfaceVariant"
              style={styles.subtitle}
              size={ETextVariant.Size_01_Weight_400}
            >
              {subtitle}
            </ThemedText>
          )}
        </ThemedView>

        {!rightIcon ? (
          <ArrowIcon color={colors.MUTED_VIOLET_GRAY} />
        ) : (
          <TouchableOpacity onPress={rightIconPress}>
            {rightIcon}
          </TouchableOpacity>
        )}
      </ThemedView>
    </TouchableOpacity>
  );
};

const createStyles = (colors: ColorScheme, isRTL: boolean) =>
  StyleSheet.create({
    container: {
      borderRadius: SPACE.RADIUS.CONTAINER_RADIUS,
      borderWidth: 1,
      borderColor: colors.BORDER_OUTLINE,
      backgroundColor: colors.BACKGROUND,
      paddingHorizontal: WPX(12),
      paddingVertical: HPX(10),
      marginBottom: HPX(8),
    },
    content: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      alignItems: 'center',
    },
    iconContainer: {
      width: WPX(42),
      height: WPX(42),
      borderRadius: WPX(21),
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: isRTL ? 0 : WPX(12),
      marginLeft: isRTL ? WPX(12) : 0,
    },
    textContainer: {
      flex: 1,
    },
    title: {
      color: colors.BASE_TEXT,
      marginBottom: HPX(2),
    },
    subtitle: {
      color: colors.GRAY,
    },
  });
