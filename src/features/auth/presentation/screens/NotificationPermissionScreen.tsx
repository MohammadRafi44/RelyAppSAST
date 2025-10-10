import React from 'react';
import WrapperScreen from '@component/WrapperScreen';
import ArrowBack from '@component/ArrowBack';
import NotificationIcon from '@assets/svgs/NotificationIcon.svg';
import { useAppTheme, useAppLocalization } from '@core/hooks';
import { useNotificationPermissionsScreenLogic } from '../../hooks/useNotificationPermissionsScreenLogic';
import { createNotificationPermissionsScreenStyles } from '../styles/notificationPermissionsStyles';
import { ThemedView } from '@component/ThemedView';
import { ThemedButton } from '@component/ThemedButton';
import { ThemedText } from '@component/ThemedText';
import Dialog from '@core/components/Dialog';
import { ETextVariant } from '@visuals/app_fonts';

export const NotificationPermissionsScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { isRTL } = useAppLocalization();
  const {
    t,
    showSettingsDialog,
    handleNotificationPermission,
    handleOpenSettings,
    handleCancelSettings,
  } = useNotificationPermissionsScreenLogic();

  const { IconSize, styles } = createNotificationPermissionsScreenStyles(
    colors,
    isRTL,
  );

  return (
    <WrapperScreen style={styles.container}>
      <ArrowBack />
      <ThemedView style={styles.content}>
        <>
          <NotificationIcon width={IconSize.width} height={IconSize.height} />
          <ThemedText
            variant="onSurface"
            style={styles.title}
            size={ETextVariant.Size_07_Weight_500}
          >
            {t('notificationPermissions.title')}
          </ThemedText>
          <ThemedText
            variant="onSurfaceVariant"
            style={styles.subtitle}
            size={ETextVariant.Size_03_Weight_400}
          >
            {t('notificationPermissions.subtitle')}
          </ThemedText>
        </>
      </ThemedView>
      <ThemedButton
        style={styles.bottomButton}
        text={t('notificationPermissions.cta')}
        onPress={handleNotificationPermission}
      />

      {/* Custom Dialog for Settings */}
      <Dialog
        visible={showSettingsDialog}
        title={t('notificationPermissions.requiredTitle')}
        description={t('notificationPermissions.requiredBody')}
        buttons={[
          // {
          //   text: t('common.cancel'),
          //   onPress: handleCancelSettings,
          // },
          {
            text: t('notificationPermissions.openSettings'),
            onPress: handleOpenSettings,
          },
        ]}
        onBackdropPress={handleCancelSettings}
      />
    </WrapperScreen>
  );
};
