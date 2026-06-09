import { Staff, AttendanceRecord, ShiftChange, StaffTaskStats, StaffTask } from '../types/staff';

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
    checkOutTime: '18:00',
    joinDate: '2023-03-15',
    store: '中心店'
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
    checkOutTime: '18:00',
    joinDate: '2023-06-20',
    store: '中心店'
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
    checkOutTime: '16:00',
    joinDate: '2024-01-10',
    store: '中心店'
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
    workDate: '2026-06-10',
    joinDate: '2024-03-25',
    store: '中心店'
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
    checkOutTime: '17:00',
    joinDate: '2024-05-18',
    store: '中心店'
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
    workDate: '2026-06-10',
    joinDate: '2024-08-01',
    store: '中心店'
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
    workDate: '2026-06-10',
    joinDate: '2025-02-14',
    store: '中心店'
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
    checkOutTime: '19:00',
    joinDate: '2025-06-01',
    store: '中心店'
  }
];

export const mockAttendanceRecords: AttendanceRecord[] = [
  { id: '1', staffId: '1', staffName: '张三', date: '2026-06-10', checkIn: '08:30', checkOut: '18:00', status: 'normal', workHours: 9.5 },
  { id: '2', staffId: '1', staffName: '张三', date: '2026-06-09', checkIn: '08:25', checkOut: '18:05', status: 'normal', workHours: 9.7 },
  { id: '3', staffId: '1', staffName: '张三', date: '2026-06-08', checkIn: '08:35', checkOut: '17:50', status: 'late', workHours: 9.3 },
  { id: '4', staffId: '1', staffName: '张三', date: '2026-06-07', checkIn: '08:28', checkOut: '18:02', status: 'normal', workHours: 9.6 },
  { id: '5', staffId: '1', staffName: '张三', date: '2026-06-06', checkIn: '08:32', checkOut: '17:58', status: 'normal', workHours: 9.4 },
  { id: '6', staffId: '2', staffName: '李四', date: '2026-06-10', checkIn: '09:05', checkOut: '18:00', status: 'late', workHours: 8.9 },
  { id: '7', staffId: '2', staffName: '李四', date: '2026-06-09', checkIn: '08:55', checkOut: '18:10', status: 'normal', workHours: 9.3 },
  { id: '8', staffId: '2', staffName: '李四', date: '2026-06-08', checkIn: '09:00', checkOut: '18:00', status: 'normal', workHours: 9.0 },
  { id: '9', staffId: '2', staffName: '李四', date: '2026-06-07', checkIn: '09:10', checkOut: '17:50', status: 'late', workHours: 8.7 },
  { id: '10', staffId: '3', staffName: '王五', date: '2026-06-10', checkIn: '08:00', checkOut: '15:30', status: 'early_leave', workHours: 7.5 },
  { id: '11', staffId: '3', staffName: '王五', date: '2026-06-09', checkIn: '07:55', checkOut: '16:05', status: 'normal', workHours: 8.2 },
  { id: '12', staffId: '3', staffName: '王五', date: '2026-06-08', checkIn: '08:02', checkOut: '16:00', status: 'normal', workHours: 8.0 },
  { id: '13', staffId: '3', staffName: '王五', date: '2026-06-07', checkIn: '07:58', checkOut: '15:45', status: 'early_leave', workHours: 7.8 },
  { id: '14', staffId: '4', staffName: '赵六', date: '2026-06-10', checkIn: '', checkOut: '', status: 'leave', workHours: 0 },
  { id: '15', staffId: '4', staffName: '赵六', date: '2026-06-09', checkIn: '08:30', checkOut: '17:30', status: 'normal', workHours: 9.0 },
  { id: '16', staffId: '4', staffName: '赵六', date: '2026-06-08', checkIn: '08:35', checkOut: '17:25', status: 'normal', workHours: 8.8 },
  { id: '17', staffId: '5', staffName: '孙七', date: '2026-06-10', checkIn: '08:30', checkOut: '17:00', status: 'normal', workHours: 8.5 },
  { id: '18', staffId: '5', staffName: '孙七', date: '2026-06-09', checkIn: '08:28', checkOut: '17:05', status: 'normal', workHours: 8.6 },
  { id: '19', staffId: '5', staffName: '孙七', date: '2026-06-08', checkIn: '08:32', checkOut: '16:55', status: 'normal', workHours: 8.4 },
  { id: '20', staffId: '5', staffName: '孙七', date: '2026-06-07', checkIn: '08:40', checkOut: '17:00', status: 'late', workHours: 8.3 },
  { id: '21', staffId: '6', staffName: '周八', date: '2026-06-10', checkIn: '', checkOut: '', status: 'normal', workHours: 0 },
  { id: '22', staffId: '6', staffName: '周八', date: '2026-06-09', checkIn: '14:00', checkOut: '22:00', status: 'normal', workHours: 8.0 },
  { id: '23', staffId: '6', staffName: '周八', date: '2026-06-08', checkIn: '13:55', checkOut: '22:05', status: 'normal', workHours: 8.2 },
  { id: '24', staffId: '7', staffName: '吴九', date: '2026-06-10', checkIn: '', checkOut: '', status: 'absent', workHours: 0 },
  { id: '25', staffId: '7', staffName: '吴九', date: '2026-06-09', checkIn: '08:30', checkOut: '17:30', status: 'normal', workHours: 9.0 },
  { id: '26', staffId: '8', staffName: '郑十', date: '2026-06-10', checkIn: '10:00', checkOut: '19:00', status: 'normal', workHours: 9.0 },
  { id: '27', staffId: '8', staffName: '郑十', date: '2026-06-09', checkIn: '09:55', checkOut: '19:05', status: 'normal', workHours: 9.2 },
  { id: '28', staffId: '8', staffName: '郑十', date: '2026-06-08', checkIn: '10:05', checkOut: '18:55', status: 'late', workHours: 8.8 }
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
    completionRate: 83.3,
    onTimeRate: 90.0,
    recentTasks: [
      { taskId: 't1', taskName: '月度盘点', completeDate: '2026-06-08', status: 'completed' },
      { taskId: 't2', taskName: '员工排班', completeDate: '2026-06-07', status: 'completed' },
      { taskId: 't3', taskName: '促销活动策划', completeDate: '2026-06-05', status: 'completed' }
    ]
  },
  {
    staffId: '2',
    staffName: '李四',
    totalTasks: 15,
    completedTasks: 14,
    pendingTasks: 1,
    completionRate: 93.3,
    onTimeRate: 95.0,
    recentTasks: [
      { taskId: 't4', taskName: '卫生检查', completeDate: '2026-06-10', status: 'completed' },
      { taskId: 't5', taskName: '理货检查', completeDate: '2026-06-09', status: 'completed' },
      { taskId: 't6', taskName: '货架清洁', completeDate: '2026-06-08', status: 'completed' }
    ]
  },
  {
    staffId: '3',
    staffName: '王五',
    totalTasks: 8,
    completedTasks: 6,
    pendingTasks: 2,
    completionRate: 75.0,
    onTimeRate: 80.0,
    recentTasks: [
      { taskId: 't7', taskName: '早班收银交接', completeDate: '2026-06-10', status: 'overdue' },
      { taskId: 't8', taskName: '收银台整理', completeDate: '2026-06-09', status: 'completed' },
      { taskId: 't9', taskName: '零钱兑换', completeDate: '2026-06-08', status: 'completed' }
    ]
  },
  {
    staffId: '4',
    staffName: '赵六',
    totalTasks: 7,
    completedTasks: 5,
    pendingTasks: 2,
    completionRate: 71.4,
    onTimeRate: 85.0,
    recentTasks: [
      { taskId: 't10', taskName: '饮料区理货', completeDate: '2026-06-09', status: 'completed' },
      { taskId: 't11', taskName: '零食区补货', completeDate: '2026-06-08', status: 'completed' }
    ]
  },
  {
    staffId: '5',
    staffName: '孙七',
    totalTasks: 10,
    completedTasks: 9,
    pendingTasks: 1,
    completionRate: 90.0,
    onTimeRate: 92.0,
    recentTasks: [
      { taskId: 't12', taskName: '卫生间清洁', completeDate: '2026-06-10', status: 'completed' },
      { taskId: 't13', taskName: '零食区理货', completeDate: '2026-06-09', status: 'completed' },
      { taskId: 't14', taskName: '货架整理', completeDate: '2026-06-08', status: 'completed' }
    ]
  },
  {
    staffId: '6',
    staffName: '周八',
    totalTasks: 6,
    completedTasks: 6,
    pendingTasks: 0,
    completionRate: 100.0,
    onTimeRate: 100.0,
    recentTasks: [
      { taskId: 't15', taskName: '晚班收银交接', completeDate: '2026-06-09', status: 'completed' },
      { taskId: 't16', taskName: '营业款核对', completeDate: '2026-06-08', status: 'completed' }
    ]
  },
  {
    staffId: '7',
    staffName: '吴九',
    totalTasks: 4,
    completedTasks: 3,
    pendingTasks: 1,
    completionRate: 75.0,
    onTimeRate: 75.0,
    recentTasks: [
      { taskId: 't17', taskName: '方便食品区理货', completeDate: '2026-06-09', status: 'completed' },
      { taskId: 't18', taskName: '饮料区整理', completeDate: '2026-06-08', status: 'overdue' }
    ]
  },
  {
    staffId: '8',
    staffName: '郑十',
    totalTasks: 5,
    completedTasks: 5,
    pendingTasks: 0,
    completionRate: 100.0,
    onTimeRate: 100.0,
    recentTasks: [
      { taskId: 't19', taskName: '促销陈列', completeDate: '2026-06-10', status: 'completed' },
      { taskId: 't20', taskName: '试吃活动', completeDate: '2026-06-09', status: 'completed' },
      { taskId: 't21', taskName: '促销品整理', completeDate: '2026-06-08', status: 'completed' }
    ]
  }
];

export const getStaffList = (): Staff[] => mockStaffList;
export const getStaffById = (id: string): Staff | undefined => mockStaffList.find(s => s.id === id);
export const getAttendanceRecords = (staffId?: string): AttendanceRecord[] => {
  let records = [...mockAttendanceRecords];
  if (staffId) {
    records = records.filter(r => r.staffId === staffId);
  }
  return records;
};
export const getShiftChanges = (): ShiftChange[] => mockShiftChanges;
export const getStaffTaskStats = (staffId?: string): StaffTaskStats | StaffTaskStats[] | undefined => {
  if (staffId) {
    return mockStaffTaskStats.find(s => s.staffId === staffId);
  }
  return mockStaffTaskStats;
};
