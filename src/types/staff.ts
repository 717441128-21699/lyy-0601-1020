export interface Staff {
  id: string;
  name: string;
  avatar: string;
  position: string;
  phone: string;
  department: string;
  employeeNo: string;
  status: 'on_duty' | 'off_duty' | 'leave' | 'absent';
  workDate: string;
  checkInTime?: string;
  checkOutTime?: string;
  joinDate: string;
  store: string;
}

export interface AttendanceRecord {
  id: string;
  staffId: string;
  staffName: string;
  date: string;
  checkIn: string;
  checkOut?: string;
  status: 'normal' | 'late' | 'early_leave' | 'absent' | 'leave';
  workHours?: number;
}

export interface ShiftChange {
  id: string;
  applicantId: string;
  applicantName: string;
  targetStaffId?: string;
  targetStaffName?: string;
  originalShift: string;
  targetShift: string;
  reason: string;
  status: 'pending' | 'approved' | 'rejected';
  applyTime: string;
  approveTime?: string;
}

export interface StaffTask {
  taskId: string;
  taskName: string;
  completeDate: string;
  status: 'completed' | 'overdue';
}

export interface StaffTaskStats {
  staffId: string;
  staffName: string;
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  completionRate: number;
  onTimeRate: number;
  recentTasks: StaffTask[];
}
