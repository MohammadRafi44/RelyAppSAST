
//GlobalErrorsError
import { ThemedButton } from '@component/ThemedButton';
import { ThemedView } from '@component/ThemedView';
import ArrowBack from '@component/ArrowBack';
import WrapperScreen from '@component/WrapperScreen';
import colors from '@visuals/colors';
import { useAppLocalization } from '@core/hooks';

import { TechnicalErrorIcon, NetworkErrorIcon } from '@assets/svgs'

import React from 'react';
import { StyleSheet } from 'react-native';
import { ThemedText } from '@component/ThemedText';
import { SPACE } from '@utils/designConstants';



interface GlobalErrorsParams {
  issueType: 'technical' | 'network'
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
    onButtonPress = () => { },
  } = route?.params || {};

  // Get localized text based on issue type, with fallback to custom params
  const localizedTitle = title || t(`globalErrors.${issueType}.title`);
  const localizedSubtitle = subtitle || t(`globalErrors.${issueType}.subtitle`);
  const localizedButtonText = buttonText || t(`globalErrors.${issueType}.buttonText`);

  let ImageComponent = issueType === 'technical' ? TechnicalErrorIcon : NetworkErrorIcon;
  return (
    <WrapperScreen style={styles.container}>
      <ArrowBack />
      <ThemedView style={styles.content}>
        <ImageComponent />
        <ThemedView style={styles.textBlock}>
          <ThemedText size={"Size_07_Weight_500"} style={styles.title}>{localizedTitle}</ThemedText>
          <ThemedText size={"Size_03_Weight_400"} style={styles.subtitle}>{localizedSubtitle}</ThemedText>
        </ThemedView>
      </ThemedView>
      <ThemedButton text={localizedButtonText} onPress={onButtonPress} />
    </WrapperScreen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: SPACE.HORIZONTAL.DEFAULT
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 32,
    backgroundColor: colors.TRANSPARENT,
    paddingHorizontal: SPACE.HORIZONTAL.DEFAULT,
  },
  textBlock: {
    gap: 8,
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
});

export default GlobalErrors;
