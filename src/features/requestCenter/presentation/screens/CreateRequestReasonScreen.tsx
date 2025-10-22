import { useAppLocalization, useAppTheme } from '@core/hooks';
import React from 'react';
import { ThemedView, ScreenHeader, WrapperScreen } from '@component';
import { ETextVariant } from '@visuals/app_fonts';

export const CreateRequestReasonScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { t } = useAppLocalization();

  return (
    <WrapperScreen>
      <ThemedView style={{ flex: 1, padding: 20 }} overrideTheme>
        <ScreenHeader title="Please, let us know why do you want to resign" />
      </ThemedView>
    </WrapperScreen>
  );
};

export default CreateRequestReasonScreen;
