import React from 'react';
import { ScrollView, ActivityIndicator } from 'react-native';
import {
  ScreenHeader,
  ThemedView,
  ThemedButton,
  StatusBanner,
} from '@core/components';
import { ThemedText } from '@core/components/ThemedText';
import WrapperScreen from '@core/components/WrapperScreen';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { ETextVariant } from '@visuals/app_fonts';
import { BigClockIcon, CheckIcon, ErrorIcon, RightIcon } from '@assets/svgs';
import { LeaveDetailsInfoCard } from '../components';
import useLeaveDetailsScreenLogic from '../../hooks/useLeaveDetailsScreenLogic';
import { createLeaveDetailsStyles } from '../styles/leaveDetailsScreenStyles';
import { LeaveDetails } from '../../types/leave_types';

interface LeaveDetailsScreenProps {
  route?: {
    params?: {
      leaveId?: string;
      leaveData?: LeaveDetails;
    };
  };
}

const LeaveDetailsScreen: React.FC<LeaveDetailsScreenProps> = ({ route }) => {
  const { t, isRTL } = useAppLocalization();
  const { colors } = useAppTheme();
  const styles = createLeaveDetailsStyles(colors, isRTL);

  const {
    leaveData,
    isLoading,
    screenTitle,
    statusMessage,
    shouldShowEditButton,
    shouldShowDaysLeftAfterLeave,
    handleCancelRequest,
    handleEditRequest,
    handleGoBack,
  } = useLeaveDetailsScreenLogic({
    leaveId: route?.params?.leaveId,
    initialLeaveData: route?.params?.leaveData,
  });

  const getStatusConfig = () => {
    switch (leaveData.status) {
      case 'pending':
        return {
          backgroundColor: colors.WARNING_BG,
          borderColor: colors.GOLDEN_AMBER,
          icon: <BigClockIcon color={colors.WARNING0} />,
        };
      case 'approved':
        return {
          backgroundColor: colors.SUCCESS90,
          borderColor: colors.SUCCESS50,
          icon: <CheckIcon color={colors.SUCCESS} />,
        };
      case 'rejected':
        return {
          backgroundColor: colors.ERROR90,
          borderColor: colors.ERROR50,
          icon: <ErrorIcon color={colors.ERROR} />,
        };
      case 'cancelled':
        return {
          backgroundColor: colors.NEUTRAL_GRAY,
          borderColor: colors.GRAY,
          icon: <ErrorIcon color={colors.GRAY} />,
        };
      default:
        return {
          backgroundColor: colors.WARNING_BG,
          borderColor: colors.GOLDEN_AMBER,
          icon: <BigClockIcon color={colors.WARNING0} />,
        };
    }
  };

  const statusConfig = getStatusConfig();

  if (isLoading) {
    return (
      <WrapperScreen style={styles.container}>
        <ScreenHeader title={screenTitle} onBackPress={handleGoBack} />
        <ThemedView style={styles.loadingContainer} overrideTheme>
          <ActivityIndicator size="large" color={colors.PRIMARY} />
          <ThemedText
            variant="onSurfaceVariant"
            size={ETextVariant.Size_02_Weight_400}
            style={{ marginTop: 16 }}
          >
            {t('leave.loading')}
          </ThemedText>
        </ThemedView>
      </WrapperScreen>
    );
  }

  return (
    <WrapperScreen style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        {/* Header */}
        <ScreenHeader title={screenTitle} onBackPress={handleGoBack} />

        {/* Status Banner */}
        <ThemedView style={styles.statusBanner} overrideTheme>
          <StatusBanner
            borderColor={statusConfig.borderColor}
            title={statusMessage.message}
            subtitle={statusMessage.subMessage}
            icon={statusConfig.icon}
            backgroundColor={statusConfig.backgroundColor}
          />
        </ThemedView>

        {/* Leave Details Section */}
        <ThemedView style={styles.leaveDetailsSection} overrideTheme>
          <ThemedText
            variant="onSurface"
            style={styles.sectionTitle}
            size={ETextVariant.Size_04_Weight_500}
          >
            {t('leave.leaveDetails')}
          </ThemedText>
          <LeaveDetailsInfoCard
            leaveType={leaveData.leaveType}
            requestedDate={leaveData.requestedDate}
            startDate={leaveData.startDate}
            endDate={leaveData.endDate}
            totalDays={leaveData.totalDays}
            daysLeftAfterLeave={
              shouldShowDaysLeftAfterLeave
                ? leaveData.daysLeftAfterLeave
                : undefined
            }
          />
        </ThemedView>
        <ThemedView style={styles.actionButtons} overrideTheme>
          <ThemedButton
            text={t('leave.cancelRequest')}
            onPress={handleCancelRequest}
            style={styles.cancelButton}
            textStyle={styles.cancelButtonText}
            variant="outline"
          />
          <ThemedButton
            text={t('leave.editRequest')}
            variant="ghost"
            onPress={handleEditRequest}
            textStyle={styles.editButtonText}
          />
        </ThemedView>
      </ScrollView>
    </WrapperScreen>
  );
};

export default LeaveDetailsScreen;
