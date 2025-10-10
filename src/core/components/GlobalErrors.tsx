//GlobalErrorsError
import ArrowBack from '@component/ArrowBack';
import { ThemedButton } from '@component/ThemedButton';
import { ThemedView } from '@component/ThemedView';
import WrapperScreen from '@component/WrapperScreen';
import { useAppLocalization } from '@core/hooks';
import colors from '@visuals/colors';

import { NetworkErrorIcon, TechnicalErrorIcon } from '@assets/svgs';

import { ThemedText } from '@component/ThemedText';
import { HPX } from '@config/ui_config';
import { SPACE } from '@utils/designConstants';
import { ETextVariant } from '@visuals/app_fonts';
import React from 'react';
import { StyleSheet } from 'react-native';

interface GlobalErrorsParams {
  issueType: 'technical' | 'network';
  title?: string;
  subtitle?: string;
  buttonText?: string;
  onButtonPress?: () => void;
}

interface GlobalErrorsProps {
  navigation?: any;
  route?: {
    params?: GlobalErrorsParams;
  };
}

const GlobalErrors: React.FC<GlobalErrorsProps> = ({ route }) => {
  const { t } = useAppLocalization();

  const {
    issueType = 'technical',
    title,
    subtitle,
    buttonText,
    onButtonPress = () => {},
  } = route?.params || {};

  // Get localized text based on issue type, with fallback to custom params
  const localizedTitle = title || t(`globalErrors.${issueType}.title`);
  const localizedSubtitle = subtitle || t(`globalErrors.${issueType}.subtitle`);
  const localizedButtonText =
    buttonText || t(`globalErrors.${issueType}.buttonText`);

  let ImageComponent =
    issueType === 'technical' ? TechnicalErrorIcon : NetworkErrorIcon;
  return (
    <WrapperScreen style={styles.container}>
      <ArrowBack />
      <ThemedView style={styles.content}>
        <ImageComponent />
        <ThemedView style={styles.textBlock}>
          <ThemedText
            size={ETextVariant.Size_07_Weight_500}
            style={styles.title}
          >
            {localizedTitle}
          </ThemedText>
          <ThemedText
            size={ETextVariant.Size_03_Weight_400}
            style={styles.subtitle}
          >
            {localizedSubtitle}
          </ThemedText>
        </ThemedView>
      </ThemedView>
      <ThemedButton
        style={styles.button}
        text={localizedButtonText}
        onPress={onButtonPress}
      />
    </WrapperScreen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SPACE.HORIZONTAL.DEFAULT,
    paddingVertical: SPACE.VERTICAL.CONTAINER_SPACING,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: HPX(32),
    backgroundColor: colors.TRANSPARENT,
    paddingHorizontal: SPACE.HORIZONTAL.DEFAULT,
  },
  textBlock: {
    gap: SPACE.VERTICAL.CONTAINER_SPACING,
    backgroundColor: colors.TRANSPARENT,
  },
  title: {
    color: colors.ON_SURFACE,
    textAlign: 'center',
    marginBottom: SPACE.VERTICAL.DEFAULT,
  },
  subtitle: {
    color: colors.GRAY,
    textAlign: 'center',
  },
  button: {
    marginVertical: SPACE.VERTICAL.CONTAINER_SPACING,
  },
});

export default GlobalErrors;
