import React from 'react';
import { FlatList } from 'react-native';
import {
  RequestTypeCard,
  ScreenHeader,
  ThemedButton,
  ThemedView,
} from '@core/components';
import WrapperScreen from '@core/components/WrapperScreen';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { createLeaveTypeSelectionStyles } from '../styles/leaveTypeSelectionScreenStyles';
import useLeaveTypeSelectionScreenLogic from '../../hooks/useLeaveTypeSelectionScreenLogic';
import {
  PlaneIcon,
  SickLeaveIcon,
  UnpaidLeaveIcon,
  CompassionateLeaveIcon,
  MaternityLeaveIcon,
} from '@assets/svgs';

const LeaveTypeSelectionScreen: React.FC = () => {
  const { t } = useAppLocalization();
  const { colors } = useAppTheme();
  const styles = createLeaveTypeSelectionStyles(colors);

  const {
    selectedLeaveType,
    leaveTypes,
    handleLeaveTypeSelect,
    handleContinue,
    handleCancel,
  } = useLeaveTypeSelectionScreenLogic();

  const renderLeaveTypeItem = ({ item }: { item: string }) => {
    const title = t(`leave.leaveTypes.${item}`);
    let isSelected = selectedLeaveType === item;
    const iconColor = isSelected ? colors.PRIMARY : colors.BASE_TEXT;

    const icon =
      item === 'annual' ? (
        <PlaneIcon color={iconColor} />
      ) : item === 'sick' ? (
        <SickLeaveIcon color={iconColor} />
      ) : item === 'unpaid' ? (
        <UnpaidLeaveIcon color={iconColor} />
      ) : item === 'compassionate' ? (
        <CompassionateLeaveIcon color={iconColor} />
      ) : item === 'maternity' ? (
        <MaternityLeaveIcon color={iconColor} />
      ) : (
        <PlaneIcon color={iconColor} />
      );

    return (
      <RequestTypeCard
        title={title}
        icon={icon}
        isSelected={isSelected}
        onPress={() => handleLeaveTypeSelect(item as any)}
      />
    );
  };

  return (
    <WrapperScreen style={styles.container}>
      <ThemedView style={styles.contentContainer} overrideTheme>
        {/* Header */}
        <ScreenHeader title={t('leave.leaveTypeSelection.title')} />

        {/* Leave Type Grid */}
        <ThemedView style={styles.gridWrapper} overrideTheme>
          <FlatList
            data={leaveTypes}
            renderItem={renderLeaveTypeItem}
            keyExtractor={item => item}
            numColumns={2}
            showsVerticalScrollIndicator={false}
            columnWrapperStyle={styles.row}
          />
        </ThemedView>

        {/* Action Buttons */}
        <ThemedView style={styles.buttonContainer} overrideTheme>
          <ThemedButton
            text={t('leave.leaveTypeSelection.continue')}
            onPress={handleContinue}
            disabled={!selectedLeaveType}
            style={styles.continueButton}
          />

          <ThemedButton
            variant="ghost"
            text={t('leave.leaveTypeSelection.cancelRequest')}
            onPress={handleCancel}
            textStyle={styles.cancelButtonText}
            style={styles.cancelButton}
          />
        </ThemedView>
      </ThemedView>
    </WrapperScreen>
  );
};

export default LeaveTypeSelectionScreen;
