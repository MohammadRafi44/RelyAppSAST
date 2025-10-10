import React from 'react';
import { ScrollView, TouchableOpacity, Platform } from 'react-native';
import WrapperScreen from '@component/WrapperScreen';
import ArrowBack from '@component/ArrowBack';
import { ThemedText } from '@component/ThemedText';
import { ThemedView } from '@component/ThemedView';
import { ThemedButton } from '@component/ThemedButton';
import Dialog from '@component/Dialog';
import { usePermissionsScreenLogic } from '../../hooks/usePermissionsScreenLogic';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { createPermissionsScreenStyles } from '../styles/permissionsScreenStyles';
import { ETextVariant } from '@visuals/app_fonts';

export const PermissionsScreen: React.FC = () => {
  const { colors, isDark } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const {
    items,
    showLocationSettingsDialog,
    showBiometricDialog,
    showErrorDialog,
    dialogContent,
    handleLocationPermission,
    handleBiometricPermission,
    confirmEnableBiometric,
    declineEnableBiometric,
    handleOpenSettings,
    handleCancelSettings,
    setShowLocationSettingsDialog,
    setShowBiometricDialog,
    setShowErrorDialog,
    handleContinue,
  } = usePermissionsScreenLogic();
  const { styles } = createPermissionsScreenStyles(colors, isRTL, isDark);

  return (
    <WrapperScreen style={styles.container}>
      {/* Header */}
      <ArrowBack />
      <ThemedText variant="onSurface" style={styles.headerTitle} size={ETextVariant.Size_07_Weight_500}>
        {t('permissions.title')}
      </ThemedText>

      {/* Permission List */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <ThemedView style={styles.card}>
          {items.map((item, idx) => {
            const IconComponent = item.icon;
            const handlePress = () => {
              if (item.id === 'location') {
                handleLocationPermission();
              } else if (item.id === 'biometric') {
                handleBiometricPermission();
              }
            };

            return (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.7}
                onPress={handlePress}
              >
                <ThemedView
                  style={[
                    styles.listItem,
                    idx !== items.length - 1 && styles.listItemBorder,
                  ]}
                >
                  <ThemedView style={styles.iconBg}>
                    <IconComponent />
                  </ThemedView>
                  <ThemedView style={styles.texts}>
                    <ThemedText variant="onSurface" style={styles.itemTitle} size={ETextVariant.Size_03_Weight_500}>
                      {t(item.titleKey)}
                    </ThemedText>
                    <ThemedText
                      variant="onSurfaceVariant"
                      style={styles.itemSubtitle}
                      size={ETextVariant.Size_02_Weight_400}
                    >
                      {t(item.subtitleKey)}
                    </ThemedText>
                  </ThemedView>
                </ThemedView>
              </TouchableOpacity>
            );
          })}
        </ThemedView>
      </ScrollView>

      {/* CTA */}
      <ThemedButton
        style={styles.bottomButton}
        text={t('permissions.continue')}
        onPress={handleContinue}
      />

      {/* Location Settings Dialog */}
      <Dialog
        visible={showLocationSettingsDialog}
        title={t('permissions.location.requiredTitle')}
        description={`${t('permissions.location.requiredDescription')}\n\n${Platform.OS === 'ios' 
          ? 'Go to Settings > Privacy & Security > Location Services > [App Name] and enable location access.'
          : 'Go to Settings > Apps > [App Name] > Permissions > Location and enable location access.'
        }`}
        buttons={[
          {
            text: t('common.cancel'),
            onPress: handleCancelSettings,
          },
          {
            text: t('permissions.location.openSettings'),
            onPress: handleOpenSettings,
          },
        ]}
        onBackdropPress={handleCancelSettings}
      />

      {/* Biometric Dialog: Enable / Not Now */}
      <Dialog
        visible={showBiometricDialog}
        title={dialogContent.title}
        description={dialogContent.description}
        buttons={[
          { text: t('permissions.biometric.notNow'), onPress: declineEnableBiometric },
          { text: t('permissions.biometric.enable'), onPress: confirmEnableBiometric },
        ]}
        onBackdropPress={() => setShowBiometricDialog(false)}
      />

      {/* Error Dialog */}
      <Dialog
        visible={showErrorDialog}
        title={dialogContent.title}
        description={dialogContent.description}
        buttons={[
          { text: t('common.close'), onPress: () => setShowErrorDialog(false) },
        ]}
        onBackdropPress={() => setShowErrorDialog(false)}
      />
    </WrapperScreen>
  );
};
