import React from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import WrapperScreen from '@component/WrapperScreen';
import ArrowBack from '@component/ArrowBack';
import { ThemedText } from '@component/ThemedText';
import { ThemedView } from '@component/ThemedView';
import { ThemedButton } from '@component/ThemedButton';
import Dialog from '@component/Dialog';
import { usePermissionsScreenLogic } from '../../hooks/usePermissionsScreenLogic';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { createPermissionsScreenStyles } from '../styles/permissionsScreenStyles';

export const PermissionsScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { t, isRTL } = useAppLocalization();
  const {
    items,
    showBiometricDialog,
    showErrorDialog,
    dialogContent,
    handleLocationPermission,
    handleBiometricPermission,
    setShowBiometricDialog,
    setShowErrorDialog,
    handleContinue,
  } = usePermissionsScreenLogic();
  const { styles, IconSize } = createPermissionsScreenStyles(colors, isRTL);

  return (
    <WrapperScreen style={styles.container}>
      {/* Header */}
      <ArrowBack />
      <ThemedText style={styles.headerTitle}>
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
                  <View style={styles.iconBg}>
                    <IconComponent width={IconSize} height={IconSize} />
                  </View>
                  <View style={styles.texts}>
                    <ThemedText style={styles.itemTitle}>
                      {t(item.titleKey)}
                    </ThemedText>
                    <ThemedText style={styles.itemSubtitle}>
                      {t(item.subtitleKey)}
                    </ThemedText>
                  </View>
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

      {/* Biometric Dialog */}
      <Dialog
        visible={showBiometricDialog}
        title={dialogContent.title}
        description={dialogContent.description}
        buttons={[
          {
            text: t('common.close'),
            onPress: () => setShowBiometricDialog(false),
          },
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

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 16,
//   },
//   headerTitle: {
//     fontSize: 22,
//     fontWeight: '700',
//     marginTop: 12,
//     marginBottom: 24,
//   },
//   card: {
//     overflow: 'hidden',
//     borderRadius: _scaleBorderRadius(1),
//     borderWidth: 1,
//     borderBottomWidth: 1,
//   },
//   listItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     padding: 16,
//     backgroundColor: 'White',
//     borderColor: 'red',
//   },
//   listItemBorder: {
//     borderBottomWidth: 1,
//     borderBottomColor: '#eee',
//   },
//   iconBg: {
//     width: 42,
//     height: 42,
//     borderRadius: 8,
//     backgroundColor: '#f4f0fa',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: 16,
//   },
//   texts: {
//     flex: 1,
//   },
//   itemTitle: {
//     fontSize: 16,
//     fontWeight: '600',
//     marginBottom: 2,
//   },
//   itemSubtitle: {
//     fontSize: 14,
//     color: '#666',
//   },
//   bottomButton: {
//     marginHorizontal: _scaleWidth(1),
//     marginVertical: _scaleHeight(3),
//     alignItems: 'center',
//   },
// });
