import { ThemedText } from '@core/components/ThemedText';
import { ThemedView } from '@core/components/ThemedView';
import { HPX, WPX } from '@core/config/ui_config';
import { useAppLocalization } from '@core/hooks/useAppLocalization';
import { useAppTheme } from '@core/hooks/useAppTheme';
import { ETextVariant } from '@core/visuals/app_fonts';
import { ColorScheme } from '@core/visuals/colors';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

interface StatusBannerProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  backgroundColor?: string;
  dividerColor?: string;
  borderColor?: string;
  remarks?: {
    label: string;
    content: string;
  };
  onPress?: () => void;
}

export const StatusBanner: React.FC<StatusBannerProps> = ({
  title,
  subtitle,
  icon,
  rightIcon,
  backgroundColor,
  borderColor,
  dividerColor,
  remarks,
  onPress,
}) => {
  const { colors } = useAppTheme();
  const { isRTL } = useAppLocalization();
  const styles = createStyles(colors, isRTL);

  const BannerContent = () => (
    <ThemedView
      style={[
        styles.container,
        backgroundColor && { backgroundColor },
        borderColor && { borderWidth: 1, borderColor },
      ]}
      overrideTheme
    >
      <ThemedView style={styles.content} overrideTheme>
        {/* Icon Section */}
        {icon && (
          <ThemedView style={styles.iconContainer} overrideTheme>
            {icon}
          </ThemedView>
        )}

        {/* Text Content Section */}
        <ThemedView style={styles.textContainer} overrideTheme>
          {/* Title */}
          <ThemedText
            variant="onSurface"
            style={styles.title}
            size={ETextVariant.Size_04_Weight_500}
          >
            {title}
          </ThemedText>

          {/* Subtitle */}
          {subtitle && (
            <ThemedText
              variant="onSurfaceVariant"
              style={styles.subtitle}
              size={ETextVariant.Size_02_Weight_400}
            >
              {subtitle}
            </ThemedText>
          )}
        </ThemedView>

        {/* Right Icon Section */}
        {rightIcon && (
          <ThemedView style={styles.rightIconContainer} overrideTheme>
            {rightIcon}
          </ThemedView>
        )}
      </ThemedView>

      {/* Divider (full width) */}
      {remarks && (
        <ThemedView
          style={[
            styles.fullWidthDivider,
            dividerColor && { backgroundColor: dividerColor },
          ]}
          overrideTheme
        />
      )}

      {/* Remarks Section */}
      {remarks && (
        <ThemedView style={styles.remarksContainer} overrideTheme>
          <ThemedText
            variant="onSurfaceVariant"
            style={styles.remarksLabel}
            size={ETextVariant.Size_01_Weight_400}
          >
            {remarks.label}
          </ThemedText>
          <ThemedText
            variant="onSurface"
            style={styles.remarksContent}
            size={ETextVariant.Size_02_Weight_400}
          >
            {remarks.content}
          </ThemedText>
        </ThemedView>
      )}
    </ThemedView>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        <BannerContent />
      </TouchableOpacity>
    );
  }

  return <BannerContent />;
};

const createStyles = (colors: ColorScheme, isRTL: boolean) =>
  StyleSheet.create({
    container: {
      borderRadius: WPX(12),
      paddingHorizontal: WPX(16),
      paddingVertical: HPX(10),
      marginBottom: HPX(16),
      backgroundColor: colors.ERROR90, // Default light red background
    },
    content: {
      flexDirection: isRTL ? 'row-reverse' : 'row',
      alignItems: 'flex-start',
    },
    iconContainer: {
      marginRight: isRTL ? 0 : WPX(12),
      marginLeft: isRTL ? WPX(12) : 0,
      alignSelf: 'center',
    },
    textContainer: {
      flex: 1,
    },
    rightIconContainer: {
      marginLeft: isRTL ? 0 : WPX(12),
      marginRight: isRTL ? WPX(12) : 0,
      alignSelf: 'center',
    },
    title: {
      color: colors.BASE_TEXT,
      marginBottom: HPX(4),
      textAlign: isRTL ? 'right' : 'left',
    },
    subtitle: {
      color: colors.BASE_TEXT,
      textAlign: isRTL ? 'right' : 'left',
    },
    fullWidthDivider: {
      height: StyleSheet.hairlineWidth,
      backgroundColor: colors.NEUTRAL_GRAY,
      marginTop: HPX(8),
      marginBottom: HPX(8),
      alignSelf: 'stretch', // full width inside parent
    },
    remarksContainer: {
      marginTop: HPX(4),
    },
    remarksLabel: {
      color: colors.GRAY,
      marginBottom: HPX(4),
      textAlign: isRTL ? 'right' : 'left',
    },
    remarksContent: {
      color: colors.BASE_TEXT,
      textAlign: isRTL ? 'right' : 'left',
      lineHeight: WPX(20),
    },
  });
