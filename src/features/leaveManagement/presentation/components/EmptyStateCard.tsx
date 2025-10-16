import React from 'react';
import { StyleSheet } from 'react-native';
import { ThemedView } from '@core/components/ThemedView';
import { ThemedText } from '@core/components/ThemedText';
import { useAppTheme } from '@core/hooks/useAppTheme';
import { WPX, HPX } from '@core/config/ui_config';
import { ETextVariant } from '@visuals/app_fonts';

interface EmptyStateCardProps {
  message: string;
}

export const EmptyStateCard: React.FC<EmptyStateCardProps> = ({ message }) => {
  const { colors } = useAppTheme();
  const styles = createStyles(colors);

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.message} size={ETextVariant.Size_02_Weight_400}>
        {message}
      </ThemedText>
    </ThemedView>
  );
};

const createStyles = (colors: any) =>
  StyleSheet.create({
    container: {
      borderRadius: WPX(12),
      padding: WPX(20),
      marginBottom: HPX(12),
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: HPX(84),
      borderWidth: 1,
      borderColor: colors.BORDER_OUTLINE,
    },
    message: {
      textAlign: 'center',
      color: colors.GRAY,
    },
  });
