import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { ThemedView } from '@core/components/ThemedView';
import { ThemedText } from '@core/components/ThemedText';
import { useAppTheme } from '@core/hooks/useAppTheme';
import { WPX, HPX } from '@core/config/ui_config';
import { ETextVariant } from '@core/visuals/app_fonts';
import { ColorScheme } from '@core/visuals/colors';
import { SPACE } from '@core/utils/designConstants';

interface RequestTypeCardProps {
  title: string;
  icon?: React.ReactNode;
  isSelected: boolean;
  onPress: () => void;
}

export const RequestTypeCard: React.FC<RequestTypeCardProps> = ({
  title,
  icon,
  isSelected,
  onPress,
}) => {
  const { colors } = useAppTheme();
  const styles = createStyles(colors, isSelected);

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <ThemedView style={styles.card} overrideTheme>
        {!!icon && (
          <ThemedView style={styles.iconContainer} overrideTheme>
            {icon}
          </ThemedView>
        )}
        <ThemedText
          variant="onSurface"
          style={styles.label}
          size={ETextVariant.Size_03_Weight_500}
          numberOfLines={2}
        >
          {title}
        </ThemedText>
      </ThemedView>
    </TouchableOpacity>
  );
};

const createStyles = (colors: ColorScheme, isSelected: boolean) =>
  StyleSheet.create({
    container: {
      flex: 1,
      marginVertical: WPX(8),
      maxWidth: '48%',
    },
    card: {
      backgroundColor: colors.BACKGROUND,
      borderRadius: SPACE.RADIUS.DEFAULT,
      borderWidth: 2,
      borderColor: isSelected ? colors.PRIMARY : colors.BORDER_OUTLINE,
      paddingVertical: HPX(20),
      paddingHorizontal: WPX(16),
      alignItems: 'center',
      justifyContent: 'center',
      height: HPX(120),
    },
    iconContainer: {
      marginBottom: HPX(12),
      width: WPX(42),
      height: WPX(42),
      borderRadius: WPX(21),
      backgroundColor: isSelected ? colors.PRIMARY85 : colors.SURFACE_CONTAINER,
      justifyContent: 'center',
      alignItems: 'center',
    },
    label: {
      color: isSelected ? colors.PRIMARY : colors.BASE_TEXT,
      textAlign: 'center',
    },
  });

export default RequestTypeCard;
