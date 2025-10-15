import React from 'react';
import { useLocalization } from '@core/contexts/LocalizationContext';
import { ThemedView } from '@component/ThemedView';
import { useAppTheme } from '@core/hooks';
import { createBenefitListStyles } from '../styles/benefitListStyles';
import { ThemedText } from '@component/ThemedText';
import { BellIcon, PayslipIcon, WorkIcon } from '@assets/svgs';
import { ETextVariant } from '@visuals/app_fonts';

const BenefitList = () => {
  const { t, isRTL } = useLocalization();
  const { colors, isDark } = useAppTheme();
  const styles = createBenefitListStyles(colors, isRTL);

  const features = [
    { id: 1, icon: WorkIcon, text: t('login.benefit1') },
    { id: 2, icon: PayslipIcon, text: t('login.benefit2') },
    { id: 3, icon: BellIcon, text: t('login.benefit3') },
  ];
  return (
    <ThemedView style={styles.container} overrideTheme={true}>
      {features.map(item => {
        const IconComponent = item.icon;
        return (
          <ThemedView key={item.id} style={styles.featureItem} overrideTheme>
            <ThemedView style={styles.iconContainer} overrideTheme>
              <IconComponent
                color={isDark ? colors.PRIMARY : colors.DEEP_PURPLE}
              />
            </ThemedView>
            <ThemedView style={styles.textContainer} overrideTheme>
              <ThemedText
                style={styles.text}
                size={ETextVariant.Size_03_Weight_500}
              >
                {item.text}
              </ThemedText>
            </ThemedView>
          </ThemedView>
        );
      })}
    </ThemedView>
  );
};

export default BenefitList;
