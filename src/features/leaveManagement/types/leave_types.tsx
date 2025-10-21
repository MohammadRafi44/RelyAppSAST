export type LeaveType =
  | 'annual'
  | 'sick'
  | 'unpaid'
  | 'emergency'
  | 'maternity'
  | 'compassionate'
  | 'paternity';

export enum LeaveTypeEnum {
  ANNUAL = 'annual',
  SICK = 'sick',
  UNPAID = 'unpaid',
  EMERGENCY = 'emergency',
  MATERNITY = 'maternity',
  PATERNITY = 'paternity',
}

export type LeaveStatus = 'pending' | 'approved' | 'rejected' | 'cancelled';

export interface LeaveDetails {
  id: string;
  leaveType: LeaveType;
  status: LeaveStatus;
  requestedDate: string;
  startDate: string;
  endDate: string;
  totalDays: number;
  daysLeftAfterLeave?: number;
  reason?: string;
  approvedBy?: string;
  approvedDate?: string;
  rejectionReason?: string;
}
