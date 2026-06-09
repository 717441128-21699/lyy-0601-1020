import { Staff, AttendanceRecord, ShiftChange, StaffTaskStats } from '../types/staff';

export const mockStaffList: Staff[] = [
  {
    id: '1',
    name: '张三',
    avatar: 'https://picsum.photos/id/64/200/200',
    position: '店长',
    phone: '13800138001',
    department: '门店管理',
    employeeNo: 'EMP001',
    status: 'on_duty',
    workDate: '2026-06-10',
    checkInTime: '08:30',
    checkOutTime: '18:00'
  },
  {
    id: '2',
    name: '李四',
    avatar: 'https://picsum.photos/id/91/200/200',
    position: '副店长',
    phone: '13800138002',
    department: '门店管理',
    employeeNo: 'EMP002',
    status: 'on_duty',
    workDate: '2026-06-10',
    checkInTime: '09:00',
    checkOutTime: '18:00'
  },
  {
    id: '3',
    name: '王五',
    avatar: 'https://picsum.photos/id/177/200/200',
    position: '收银员',
    phone: '13800138003',
    department: '收银组',
    employeeNo: 'EMP003',
    status: 'on_duty',
    workDate: '2026-06-10',
    checkInTime: '08:00',
    checkOutTime: '16:00'
  },
  {
    id: '4',
    name: '赵六',
    avatar: 'https://picsum.photos/id/338/200/200',
    position: '理货员',
    phone: '13800138004',
    department: '理货组',
    employeeNo: 'EMP004',
    status: 'leave',
    workDate: '2026-06-10'
  },
  {
    id: '5',
    name: '孙七',
    avatar: 'https://picsum.photos/id/1027/200/200',
    position: '理货员',
    phone: '13800138005',
    department: '理货组',
    employeeNo: 'EMP005',
    status: 'on_duty',
    workDate: '2026-06-10',
    checkInTime: '08:30',
    checkOutTime: '17:00'
  },
  {
    id: '6',
    name: '周八',
    avatar: 'https://picsum.photos/id/64/200/200',
    position: '收银员',
    phone: '13800138006',
    department: '收银组',
    employeeNo: 'EMP006',
    status: 'off_duty',
    workDate: '2026-06-10'
  },
  {
    id: '7',
    name: '吴九',
    avatar: 'https://picsum.photos/id/91/200/200',
    position: '理货员',
    phone: '13800138007',
    department: '理货组',
    employeeNo: 'EMP007',
    status: 'absent',
    workDate: '2026-06-10'
  },
  {
    id: '8',
    name: '郑十',
    avatar: 'https://picsum.photos/id/177/200/200',
    position: '促销员',
    phone: '13800138008',
    department: '促销组',
    employeeNo: 'EMP008',
    status: 'on_duty',
    workDate: '2026-06-10',
    checkInTime: '10:00',
    checkOutTime: '19:00'
  }
];

export const mockAttendanceRecords: AttendanceRecord[] = [
  {
    id: '1',
    staffId: '1',
    staffName: '张三',
    date: '2026-06-10',
    checkIn: '08:30',
    checkOut: '18:00',
    status: 'normal',
    workHours: 9.5
  },
  {
    id: '2',
    staffId: '2',
    staffName: '李四',
    date: '2026-06-10',
    checkIn: '09:05',
    checkOut: '18:00',
    status: 'late',
    workHours: 8.9
  },
  {
    id: '3',
    staffId: '3',
    staffName: '王五',
    date: '2026-06-10',
    checkIn: '08:00',
    checkOut: '15:30',
    status: 'early_leave',
    workHours: 7.5
  },
  {
    id: '4',
    staffId: '5',
    staffName: '孙七',
    date: '2026-06-10',
    checkIn: '08:30',
    checkOut: '17:00',
    status: 'normal',
    workHours: 8.5
  },
  {
    id: '5',
    staffId: '8',
    staffName: '郑十',
    date: '2026-06-10',
    checkIn: '10:00',
    checkOut: '19:00',
    status: 'normal',
    workHours: 9.0
  }
];

export const mockShiftChanges: ShiftChange[] = [
  {
    id: '1',
    applicantId: '3',
    applicantName: '王五',
    targetStaffId: '6',
    targetStaffName: '周八',
    originalShift: '2026-06-11 早班(8:00-16:00)',
    targetShift: '2026-06-12 晚班(14:00-22:00)',
    reason: '家中有事，需要调班',
    status: 'pending',
    applyTime: '2026-06-10 09:30:00'
  },
  {
    id: '2',
    applicantId: '5',
    applicantName: '孙七',
    originalShift: '2026-06-10 中班(12:00-20:00)',
    targetShift: '2026-06-10 晚班(14:00-22:00)',
    reason: '上午需要去医院体检',
    status: 'approved',
    applyTime: '2026-06-09 16:00:00',
    approveTime: '2026-06-09 17:30:00'
  },
  {
    id: '3',
    applicantId: '4',
    applicantName: '赵六',
    originalShift: '2026-06-10 全天(9:00-18:00)',
    targetShift: '2026-06-15 全天(9:00-18:00)',
    reason: '生病请假',
    status: 'approved',
    applyTime: '2026-06-09 20:00:00',
    approveTime: '2026-06-09 21:00:00'
  },
  {
    id: '4',
    applicantId: '7',
    applicantName: '吴九',
    originalShift: '2026-06-10 早班(8:00-16:00)',
    targetShift: '2026-06-11 早班(8:00-16:00)',
    reason: '个人原因',
    status: 'rejected',
    applyTime: '2026-06-09 18:00:00',
    approveTime: '2026-06-09 19:00:00'
  }
];

export const mockStaffTaskStats: StaffTaskStats[] = [
  {
    staffId: '1',
    staffName: '张三',
    totalTasks: 12,
    completedTasks: 10,
    pendingTasks: 2,
    completionRate: 83.3
  },
  {
    staffId: '2',
    staffName: '李四',
    totalTasks: 15,
    completedTasks: 14,
    pendingTasks: 1,
    completionRate: 93.3
  },
  {
    staffId: '3',
    staffName: '王五',
    totalTasks: 8,
    completedTasks: 6,
    pendingTasks: 2,
    completionRate: 75.0
  },
  {
    staffId: '5',
    staffName: '孙七',
    totalTasks: 10,
    completedTasks: 9,
    pendingTasks: 1,
    completionRate: 90.0
  },
  {
    staffId: '8',
    staffName: '郑十',
    totalTasks: 5,
    completedTasks: 5,
    pendingTasks: 0,
    completionRate: 100.0
  }
];

export const getStaffList = (): Staff[] => mockStaffList;
export const getStaffById = (id: string): Staff | undefined => mockStaffList.find(s => s.id === id);
export const getAttendanceRecords = (): AttendanceRecord[] => mockAttendanceRecords;
export const getShiftChanges = (): ShiftChange[] => mockShiftChanges;
export const getStaffTaskStats = (): StaffTaskStats[] => mockStaffTaskStats;
