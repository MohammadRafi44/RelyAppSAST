import React from 'react';
import { ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { ScreenHeader, ThemedButton, ThemedView } from '@core/components';
import { ThemedText } from '@core/components/ThemedText';
import WrapperScreen from '@core/components/WrapperScreen';
import { useAppLocalization, useAppTheme } from '@core/hooks';
import { ETextVariant } from '@core/visuals/app_fonts';
import { LeaveType } from '@features/leaveManagement/types/leave_types';
import { LeaveDateInput } from '../components/LeaveDateInput';
import { LeaveDateSelection } from '../components/LeaveDateSelection';
import { AddCommentsSection } from '../components/AddCommentsSection';
import { LeaveSummarySection } from '../components/LeaveSummarySection';
import SickLeaveAttachment from '../components/SickLeaveAttachment';
import PictureBottomSheet from '@core/components/PictureBottomSheet';
import { createLeaveRequestStyles } from '../styles/leaveRequestScreenStyles';
import useLeaveRequestScreenLogic from '../../hooks/useLeaveRequestScreenLogic';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

interface LeaveRequestScreenProps {
  route?: {
    params?: {
      leaveType: LeaveType;
    };
  };
}

const LeaveRequestScreen: React.FC<LeaveRequestScreenProps> = ({ route }) => {
  const { t } = useAppLocalization();
  const { colors } = useAppTheme();
  const styles = createLeaveRequestStyles(colors);

  const leaveType = route?.params?.leaveType || 'annual';

  const {
    startDate,
    endDate,
    comments,
    focusedInput,
    canRequestLeave,
    hasSickAttachment,
    setHasSickAttachment,
    screenTitle,
    dateSelectionTitles,
    requestedDays,
    daysLeftAfterLeave,
    shouldShowSummary,
    requiresSickAttachment,
    startDateBottomSheetRef,
    endDateBottomSheetRef,
    handleStartDatePress,
    handleEndDatePress,
    handleStartDateSelect,
    handleEndDateSelect,
    handleStartDateClose,
    handleEndDateClose,
    handleRequestLeave,
    handleCommentsChange,
    handleCancel,
    shouldShowComments,
    formatDate,
    attachmentBottomSheetRef,
    handleOpenPicker,
    handleCameraPress,
    handleGalleryPress,
    handleFilesPress,
    selectedImage,
    isSelecting,
    clearSelectedImage,
  } = useLeaveRequestScreenLogic({ leaveType });

  // Attachment state is managed in the hook

  return (
    <WrapperScreen style={styles.container}>
      <KeyboardAwareScrollView
        contentContainerStyle={styles.scrollContentContainer}
      >
        {/* Header */}
        <ScreenHeader title={screenTitle} />

        {/* Leave Dates Section */}
        <ThemedView style={styles.leaveDatesSection} overrideTheme>
          <ThemedText
            variant="onSurface"
            style={styles.sectionTitle}
            size={ETextVariant.Size_04_Weight_500}
          >
            {t('leave.leaveRequest.leaveDates')}
          </ThemedText>

          {/* Start Date Input */}
          <LeaveDateInput
            label={t('leave.leaveRequest.whenLeaving')}
            placeholder={t('leave.leaveRequest.whenLeaving')}
            value={formatDate(startDate)}
            onPress={handleStartDatePress}
            isFocused={focusedInput === 'start'}
          />

          {/* End Date Input */}
          <LeaveDateInput
            label={t('leave.leaveRequest.whenComingBack')}
            placeholder={t('leave.leaveRequest.whenComingBack')}
            value={formatDate(endDate)}
            onPress={handleEndDatePress}
            isFocused={focusedInput === 'end'}
          />
          {/* Add Comments Section - Conditional */}
          {shouldShowComments && (
            <AddCommentsSection
              value={comments}
              onChangeText={handleCommentsChange}
              maxLength={500}
              multiline={true}
              numberOfLines={4}
            />
          )}
          {shouldShowSummary && (
            <LeaveSummarySection
              totalDaysRequested={requestedDays}
              daysLeftAfterLeave={daysLeftAfterLeave!}
            />
          )}
          {requiresSickAttachment && (
            <SickLeaveAttachment
              required
              onOpenPicker={handleOpenPicker}
              selectedImage={selectedImage as any}
              isSelecting={isSelecting}
              clearSelectedImage={clearSelectedImage}
              onAttachmentChange={setHasSickAttachment}
            />
          )}
        </ThemedView>

        {/* Action Buttons */}
        <ThemedView style={styles.buttonContainer} overrideTheme>
          <ThemedButton
            text={t('leave.leaveRequest.requestLeave')}
            onPress={handleRequestLeave}
            disabled={
              !canRequestLeave || (requiresSickAttachment && !hasSickAttachment)
            }
            style={styles.requestButton}
          />

          <ThemedButton
            variant="ghost"
            text={t('leave.leaveRequest.cancelRequest')}
            onPress={handleCancel}
            textStyle={styles.cancelButtonText}
            style={styles.cancelButton}
          />
        </ThemedView>
      </KeyboardAwareScrollView>

      {/* Date Selection Bottom Sheets */}
      <LeaveDateSelection
        bottomSheetRef={startDateBottomSheetRef}
        onDateSelect={handleStartDateSelect}
        onClose={handleStartDateClose}
        title={dateSelectionTitles.start}
        selectedDate={startDate}
      />

      <LeaveDateSelection
        bottomSheetRef={endDateBottomSheetRef}
        onDateSelect={handleEndDateSelect}
        onClose={handleEndDateClose}
        title={dateSelectionTitles.end}
        selectedDate={endDate}
        minDate={startDate || new Date().toISOString().split('T')[0]}
      />

      <PictureBottomSheet
        bottomSheetRef={attachmentBottomSheetRef}
        onCameraPress={handleCameraPress}
        onGalleryPress={handleGalleryPress}
        onFilesPress={handleFilesPress}
        onDrivePress={() => {}}
        isSelecting={isSelecting}
      />
    </WrapperScreen>
  );
};

export default LeaveRequestScreen;
