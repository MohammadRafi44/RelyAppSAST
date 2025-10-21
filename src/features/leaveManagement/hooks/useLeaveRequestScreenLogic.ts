import { useCallback, useMemo, useRef, useState } from 'react';
import { LeaveType } from '../types/leave_types';
import { navigate } from '@routes/navigation_handler';
import routes from '@routes/routes';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import BottomSheet from '@gorhom/bottom-sheet';
import { useAppLocalization, useImageSelection } from '@core/hooks';

interface LeaveRequestScreenLogicProps {
  leaveType: LeaveType;
}

const useLeaveRequestScreenLogic = ({
  leaveType,
}: LeaveRequestScreenLogicProps) => {
  const { t } = useAppLocalization();
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [comments, setComments] = useState<string>('');
  const [focusedInput, setFocusedInput] = useState<'start' | 'end' | null>(
    null,
  );
  const [hasSickAttachment, setHasSickAttachment] = useState<boolean>(false);

  // Bottom sheet refs
  const startDateBottomSheetRef = useRef<BottomSheetModal>(null);
  const endDateBottomSheetRef = useRef<BottomSheetModal>(null);

  // Picture picker bottom sheet (screen-level)
  const attachmentBottomSheetRef = useRef<BottomSheet | null>(null);
  const {
    selectedImage,
    isSelecting,
    selectFromCamera,
    selectFromGallery,
    selectFromFiles,
    clearSelectedImage,
  } = useImageSelection();

  const handleStartDatePress = () => {
    setFocusedInput('start');
    startDateBottomSheetRef.current?.present();
  };

  const handleEndDatePress = () => {
    setFocusedInput('end');
    endDateBottomSheetRef.current?.present();
  };

  const handleStartDateSelect = (date: string) => {
    setStartDate(date);
    // If end date is selected and is before the new start date, clear it
    if (endDate && new Date(date) >= new Date(endDate)) {
      setEndDate('');
    }
    setFocusedInput(null);
  };

  const handleEndDateSelect = (date: string) => {
    // Only allow end date if it's after start date
    if (!startDate || new Date(date) > new Date(startDate)) {
      setEndDate(date);
    }
    setFocusedInput(null);
  };

  const handleStartDateClose = () => {
    setFocusedInput(null);
  };

  const handleEndDateClose = () => {
    setFocusedInput(null);
  };

  const handleRequestLeave = () => {
    if (startDate && endDate) {
      // TODO: Submit leave request
      console.log('Submit leave request:', {
        leaveType,
        startDate,
        endDate,
        comments,
      });
      // Navigate back to overview or success screen
      navigate(routes.LEAVE_OVERVIEW_SCREEN);
    }
  };

  const handleCommentsChange = (text: string) => {
    setComments(text);
  };

  const handleCancel = () => {
    // Navigate back to previous screen
    navigate(routes.LEAVE_TYPE_SELECTION_SCREEN);
  };

  // Derived values
  const requestedDays = useMemo(() => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const msPerDay = 1000 * 60 * 60 * 24;
    const diff = Math.round((end.getTime() - start.getTime()) / msPerDay) + 1;
    return Math.max(diff, 0);
  }, [startDate, endDate]);

  const baseAllowance = useMemo(() => {
    if (leaveType === 'annual') return 21;
    if (leaveType === 'compassionate') return 10;
    return undefined;
  }, [leaveType]);

  const daysLeftAfterLeave = useMemo(() => {
    if (baseAllowance === undefined) return undefined;
    return Math.max(baseAllowance - requestedDays, 0);
  }, [baseAllowance, requestedDays]);

  const shouldShowSummary = useMemo(() => {
    return (
      (leaveType === 'annual' || leaveType === 'compassionate') &&
      requestedDays > 0 &&
      daysLeftAfterLeave !== undefined
    );
  }, [leaveType, requestedDays, daysLeftAfterLeave]);

  const requiresSickAttachment = useMemo(() => {
    return leaveType === 'sick' && requestedDays > 1;
  }, [leaveType, requestedDays]);

  const canRequestLeave =
    !!(startDate && endDate) && (!requiresSickAttachment || hasSickAttachment);

  // Bottom sheet helpers (exposed to screen)
  const handleOpenPicker = useCallback(() => {
    attachmentBottomSheetRef.current?.expand?.();
  }, []);

  const handleCameraPress = useCallback(async () => {
    await selectFromCamera();
    attachmentBottomSheetRef.current?.close?.();
  }, [selectFromCamera]);

  const handleGalleryPress = useCallback(async () => {
    await selectFromGallery();
    attachmentBottomSheetRef.current?.close?.();
  }, [selectFromGallery]);

  const handleFilesPress = useCallback(async () => {
    await selectFromFiles();
    attachmentBottomSheetRef.current?.close?.();
  }, [selectFromFiles]);

  // UI strings
  const screenTitle = useMemo(() => {
    return `${t(`leave.leaveTypes.${leaveType}`)} ${t(
      'leave.leaveRequest.title',
    )}`;
  }, [t, leaveType]);

  const dateSelectionTitles = useMemo(() => {
    const leaveTypeText = t(`leave.leaveTypes.${leaveType}`);
    return {
      start: t('leave.leaveRequest.dateSelectionTitles.start', {
        leaveType: leaveTypeText.toLowerCase(),
      }),
      end: t('leave.leaveRequest.dateSelectionTitles.end', {
        leaveType: leaveTypeText.toLowerCase(),
      }),
    } as const;
  }, [t, leaveType]);

  const shouldShowComments = useMemo(() => {
    return ['maternity', 'unpaid', 'compassionate', 'annual'].includes(
      leaveType,
    );
  }, [leaveType]);

  const formatDate = useCallback((dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  }, []);

  return {
    startDate,
    endDate,
    comments,
    focusedInput,
    canRequestLeave,
    requestedDays,
    daysLeftAfterLeave,
    shouldShowSummary,
    requiresSickAttachment,
    hasSickAttachment,
    setHasSickAttachment,
    startDateBottomSheetRef,
    endDateBottomSheetRef,
    attachmentBottomSheetRef,
    handleStartDatePress,
    handleEndDatePress,
    handleStartDateSelect,
    handleEndDateSelect,
    handleStartDateClose,
    handleEndDateClose,
    handleRequestLeave,
    handleCommentsChange,
    handleCancel,
    // Picker control
    handleOpenPicker,
    handleCameraPress,
    handleGalleryPress,
    handleFilesPress,
    // Image selection state for child component
    selectedImage,
    isSelecting,
    clearSelectedImage,
    // UI strings/helpers
    screenTitle,
    dateSelectionTitles,
    shouldShowComments,
    formatDate,
  };
};

export default useLeaveRequestScreenLogic;
