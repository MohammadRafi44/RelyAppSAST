import React from 'react';
import { StyleSheet, TextInput } from 'react-native';
import { ThemedView } from '@core/components/ThemedView';
import { ThemedText } from '@core/components/ThemedText';
import { useAppTheme } from '@core/hooks/useAppTheme';
import { useAppLocalization } from '@core/hooks/useAppLocalization';
import { WPX, HPX } from '@core/config/ui_config';
import { ETextVariant } from '@core/visuals/app_fonts';
import { ColorScheme } from '@core/visuals/colors';
import { SPACE } from '@utils/designConstants';
import { FONT } from '@core/visuals/typography';

interface AddCommentsSectionProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  maxLength?: number;
  multiline?: boolean;
  numberOfLines?: number;
}

export const AddCommentsSection: React.FC<AddCommentsSectionProps> = ({
  value,
  onChangeText,
  placeholder,
  maxLength = 200,
  multiline = true,
  numberOfLines = 4,
}) => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const styles = createStyles(colors, isRTL);

  return (
    <ThemedView style={styles.container} overrideTheme>
      {/* Section Title */}
      <ThemedText
        variant="onSurface"
        style={styles.sectionTitle}
        size={ETextVariant.Size_04_Weight_500}
      >
        {t('leave.leaveRequest.addComments.title')}
      </ThemedText>

      {/* Comments Input */}
      <ThemedView style={styles.inputContainer} overrideTheme>
        <TextInput
          style={[styles.textInput, { textAlign: isRTL ? 'right' : 'left' }]}
          value={value}
          onChangeText={onChangeText}
          placeholder={
            placeholder || t('leave.leaveRequest.addComments.placeholder')
          }
          placeholderTextColor={colors.GRAY}
          multiline={multiline}
          numberOfLines={numberOfLines}
          maxLength={maxLength}
          textAlignVertical="top"
        />
      </ThemedView>
    </ThemedView>
  );
};

const createStyles = (colors: ColorScheme, isRTL: boolean) =>
  StyleSheet.create({
    container: {
      marginBottom: HPX(24),
    },
    sectionTitle: {
      color: colors.GRAY,
      marginBottom: HPX(12),
    },
    inputContainer: {
      backgroundColor: colors.BACKGROUND,
      borderRadius: SPACE.RADIUS.DEFAULT,
      borderWidth: 1,
      borderColor: colors.BORDER_OUTLINE,
      paddingHorizontal: WPX(16),
      paddingVertical: HPX(10),
      minHeight: HPX(123),
    },
    textInput: {
      color: colors.BASE_TEXT,
      fontSize: FONT.Size_04_Weight_400.fontSize,
      fontFamily: FONT.Size_04_Weight_400.fontFamily,
      flex: 1,
      minHeight: HPX(76),
    },
  });
