import React from 'react';
import { StyleSheet } from 'react-native';
import { ThemedView } from '@core/components/ThemedView';
import { ThemedText } from '@core/components/ThemedText';
import { useAppTheme } from '@core/hooks/useAppTheme';
import { useAppLocalization } from '@core/hooks/useAppLocalization';
import { WPX, HPX } from '@core/config/ui_config';
import { ETextVariant } from '@core/visuals/app_fonts';
import { ColorScheme } from '@core/visuals/colors';
import { SPACE } from '@utils/designConstants';

export const PastLeaveEmptyState: React.FC = () => {
  const { colors } = useAppTheme();
  const { t } = useAppLocalization();
  const styles = createStyles(colors);

  return (
    <ThemedView style={styles.container} overrideTheme>
      <ThemedText
        variant="onSurface"
        style={styles.message}
        size={ETextVariant.Size_02_Weight_400}
      >
        {t('leave.pastLeave.emptyStateMessage')}
      </ThemedText>
    </ThemedView>
  );
};

const createStyles = (colors: ColorScheme) =>
  StyleSheet.create({
    container: {
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.BACKGROUND,
      borderRadius: SPACE.RADIUS.DEFAULT,
      paddingHorizontal: SPACE.HORIZONTAL.SCREEN_SPACING,
      height: HPX(84),
      borderWidth: 1,
      borderColor: colors.BORDER_OUTLINE,
    },
    message: {
      color: colors.GRAY,
    },
  });
