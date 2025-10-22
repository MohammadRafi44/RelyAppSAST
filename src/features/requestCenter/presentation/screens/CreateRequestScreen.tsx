import { useAppLocalization, useAppTheme } from '@core/hooks';
import React from 'react';

import {
  ThemedView,
  ScreenHeader,
  WrapperScreen,
  RequestTypeCard,
  ThemedButton,
  InfoBottomSheet,
} from '@component';
import { ETextVariant } from '@visuals/app_fonts';
import { FlatList } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  BenefitsIcon,
  DutyIcon,
  GeneralIcon,
  IncidentIcon,
  LeavesIcon,
  OnboardingIcon,
  PayrollIcon,
  PerformanceIcon,
  RecruitmentIcon,
  ReqPassportIcon,
  WarningIcon,
  RelationsIcon,
  ResignationIcon,
} from '@assets/svgs';
import { TFunction } from 'i18next';
import { createRequestScreenStyles } from '../styles/CreateRequestScreenStyles';
import { useCreateRequestScreenLogic } from '../../hooks/useCreateRequestScreenLogic';
import { getCategories } from '../components/CategoryData';
import {
  RequestType,
  RequestTypeEnum,
} from '../../../requestCenter/types/request_types';
import ConfirmationSheet from '@component/ConfirmationSheet';
export const CreateRequestScreen: React.FC = () => {
  const { colors } = useAppTheme();
  const { t } = useAppLocalization();
  const styles = createRequestScreenStyles(colors);
  const sections = getCategories(t as TFunction<'translation'>);
  const categories = sections[0]?.Data?.Items || []; // Extract Items from API response

  const {
    handleBackPress,
    // handleDocumentPress,
    isLoadingDocument,
    selectedRequestType,
    // requestTypes,
    handleRequestTypeSelect,
    handleContinue,
    handleCancel,
    bottomSheetRef,
    handleBottomSheetContinue,
    handleBottomSheetCancel,
  } = useCreateRequestScreenLogic();

  const renderRequestTypeItem = ({ item }: { item: any }) => {
    const title = item.DisplayName; // Use DisplayName from API response
    let isSelected = selectedRequestType === item.SORCode;
    const iconColor = isSelected ? colors.PRIMARY : colors.BASE_TEXT;

    const icon =
      item.SORCode === RequestTypeEnum.PAYROLL_ISSUE ? (
        <PayrollIcon color={iconColor} />
      ) : item.SORCode === RequestTypeEnum.ONBOARDING_QUERIES ? (
        <OnboardingIcon color={iconColor} />
      ) : item.SORCode === RequestTypeEnum.GENERAL_QUERIES ? (
        <GeneralIcon color={iconColor} />
      ) : item.SORCode === RequestTypeEnum.BENEFITS_INQUIRIES ? (
        <BenefitsIcon color={iconColor} />
      ) : item.SORCode === RequestTypeEnum.ABSENCES ? (
        <LeavesIcon color={iconColor} />
      ) : item.SORCode === RequestTypeEnum.EMPLOYEE_RELATIONS ? (
        <RelationsIcon color={iconColor} />
      ) : item.SORCode === RequestTypeEnum.PERFORMANCE_MANAGEMENT ? (
        <PerformanceIcon color={iconColor} />
      ) : item.SORCode === RequestTypeEnum.LEARNING_DEVELOPMENT ? (
        <IncidentIcon color={iconColor} />
      ) : item.SORCode === RequestTypeEnum.RECRUITMENT_QUERIES ? (
        <RecruitmentIcon color={iconColor} />
      ) : item.SORCode === RequestTypeEnum.WORKPLACE_SAFETY ? (
        <IncidentIcon color={iconColor} />
      ) : item.SORCode === RequestTypeEnum.OFFBOARDING_QUERIES ? (
        <ResignationIcon color={iconColor} />
      ) : item.SORCode === RequestTypeEnum.POLICY_SOP_AND_GUIDELINES ? (
        <DutyIcon color={iconColor} />
      ) : null;

    return (
      <RequestTypeCard
        title={title}
        icon={icon}
        isSelected={isSelected}
        onPress={() => handleRequestTypeSelect(item.SORCode)}
      />
    );
  };

  return (
    <WrapperScreen style={styles.container}>
      <ThemedView style={styles.contentContainer} overrideTheme>
        {/* Header */}
        <ScreenHeader title={t('requestCenter.title')} />

        {/* Leave Type Grid */}
        <ThemedView style={styles.gridWrapper} overrideTheme>
          <FlatList
            data={categories}
            renderItem={renderRequestTypeItem}
            keyExtractor={item => item.Id.toString()}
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
            disabled={!selectedRequestType}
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

      {/* Bottom Sheet for Offboarding Queries */}
      <ConfirmationSheet
        bottomSheetRef={bottomSheetRef as React.RefObject<BottomSheetModal>}
        title={t('requestCenter.offboardingBottomSheet.title')}
        message={t('requestCenter.offboardingBottomSheet.message')}
        onConfirm={handleBottomSheetContinue}
        confirmLabel={t('requestCenter.offboardingBottomSheet.continue')}
        onCancel={handleBottomSheetCancel}
        cancelLabel={t('requestCenter.offboardingBottomSheet.cancel')}
      />
    </WrapperScreen>
  );
};

export default CreateRequestScreen;
