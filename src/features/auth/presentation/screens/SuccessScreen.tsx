import React from 'react';
import { ScrollView } from 'react-native';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { ThemedText } from '@component/ThemedText';
import { ThemedView } from '@component/ThemedView';
import { ThemedButton } from '@component/ThemedButton';
import SuccessIcon from '@assets/svgs/SuccessIcon.svg';
import { createSuccessScreenStyles } from '../styles/successScreenStyle';
import { useSuccessScreenLogic } from '../../hooks/useSuccessScreenLogic';
import ScreenWrapper from '@component/ScreenWrapper';
import { ETextVariant } from '@visuals/app_fonts';

export const SuccessScreen: React.FC = () => {
  const { t } = useAppLocalization();
  const { colors } = useAppTheme();
  const { handleExplore } = useSuccessScreenLogic();

  const { styles } = createSuccessScreenStyles(colors);

  return (
    <ScreenWrapper>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <ThemedView style={styles.header}>
          <SuccessIcon />
          <ThemedText style={styles.title} size={ETextVariant.Size_08_Weight_500}>{t('success.title')}</ThemedText>
          <ThemedText style={styles.subtitle} size={ETextVariant.Size_04_Weight_400}>
            {t('success.subtitle')}
          </ThemedText>
        </ThemedView>

        <ThemedButton
          onPress={handleExplore}
          text={t('success.cta')}
          style={styles.bottomButton}
        />
      </ScrollView>
    </ScreenWrapper>
  );
};
