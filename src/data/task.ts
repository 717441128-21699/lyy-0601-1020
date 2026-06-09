import { Task, TaskTypeItem, TaskOperationLog, TaskCheckItem, CreateTaskParams } from '../types/task';
import Taro from '@tarojs/taro';
import { getStaffById } from './staff';

export const taskTypes: TaskTypeItem[] = [
  {
    key: 'display_inspection',
    name: '陈列巡检',
    color: '#165DFF',
    bgColor: '#E8F3FF'
  },
  {
    key: 'hygiene_check',
    name: '卫生检查',
    color: '#00B42A',
    bgColor: '#E8FFEA'
  },
  {
    key: 'cashier_handover',
    name: '收银交接',
    color: '#722ED1',
    bgColor: '#F3E8FF'
  },
  {
    key: 'restock',
    name: '补货任务',
    color: '#FF7D00',
    bgColor: '#FFF1E8'
  },
  {
    key: 'other',
    name: '其他任务',
    color: '#86909C',
    bgColor: '#F2F3F5'
  }
];

export const taskCheckTemplates: Record<string, TaskCheckItem[]> = {
  display_inspection: [
    { id: 'tpl_d1', content: '商品陈列是否整齐美观', checked: false },
    { id: 'tpl_d2', content: '价格标签是否正确对应', checked: false },
    { id: 'tpl_d3', content: '促销标识是否清晰可见', checked: false },
    { id: 'tpl_d4', content: '货架是否清洁无灰尘', checked: false },
    { id: 'tpl_d5', content: '商品是否在保质期内', checked: false },
    { id: 'tpl_d6', content: '缺货商品是否及时补充', checked: false },
    { id: 'tpl_d7', content: '堆头陈列是否符合标准', checked: false },
    { id: 'tpl_d8', content: '灯光照明是否正常', checked: false }
  ],
  hygiene_check: [
    { id: 'tpl_h1', content: '收银台台面是否清洁', checked: false },
    { id: 'tpl_h2', content: '货架层板是否无灰尘', checked: false },
    { id: 'tpl_h3', content: '地板是否干净无杂物', checked: false },
    { id: 'tpl_h4', content: '卫生间是否清洁无异味', checked: false },
    { id: 'tpl_h5', content: '垃圾桶是否及时清理', checked: false },
    { id: 'tpl_h6', content: '食品区是否无蚊虫', checked: false },
    { id: 'tpl_h7', content: '冷藏设备是否清洁', checked: false },
    { id: 'tpl_h8', content: '员工个人卫生是否达标', checked: false }
  ],
  cashier_handover: [
    { id: 'tpl_c1', content: '收银机是否正常运行', checked: false },
    { id: 'tpl_c2', content: '营业款核对无误', checked: false },
    { id: 'tpl_c3', content: '备用金清点正确', checked: false },
    { id: 'tpl_c4', content: '购物袋是否充足', checked: false },
    { id: 'tpl_c5', content: '小票打印纸是否充足', checked: false },
    { id: 'tpl_c6', content: '会员卡设备是否正常', checked: false },
    { id: 'tpl_c7', content: '扫码枪是否正常工作', checked: false },
    { id: 'tpl_c8', content: '交接班记录是否完整', checked: false }
  ],
  restock: [
    { id: 'tpl_r1', content: '确认缺货商品清单', checked: false },
    { id: 'tpl_r2', content: '检查商品保质期', checked: false },
    { id: 'tpl_r3', content: '按照先进先出原则补货', checked: false },
    { id: 'tpl_r4', content: '补货后整理货架陈列', checked: false },
    { id: 'tpl_r5', content: '核对补货数量与系统库存', checked: false },
    { id: 'tpl_r6', content: '清理补货现场垃圾', checked: false }
  ],
  other: []
};

export const mockTasks: Task[] = [
  {
    id: '1',
    title: '上午饮料区陈列检查',
    type: 'display_inspection',
    typeName: '陈列巡检',
    description: '检查饮料区商品陈列是否规范，缺货商品及时补充',
    priority: 'high',
    status: 'in_progress',
    assignee: '王五',
    assigneeId: '3',
    creator: '张三',
    creatorId: '1',
    createdAt: '2026-06-10 08:30:00',
    deadline: '2026-06-10 12:00:00',
    checklist: [
      { id: '1', content: '商品正面朝外', checked: true },
      { id: '2', content: '按品类分区陈列', checked: true },
      { id: '3', content: '补充缺货商品', checked: false },
      { id: '4', content: '清理过期商品', checked: false }
    ],
    operationLogs: [
      { id: '1', action: '任务创建', time: '2026-06-10 08:30:00', operatorName: '张三', operatorAvatar: 'https://picsum.photos/id/64/100/100', status: 'pending', remark: '分配给王五处理' },
      { id: '2', action: '开始执行', time: '2026-06-10 08:45:00', operatorName: '王五', operatorAvatar: 'https://picsum.photos/id/177/100/100', status: 'in_progress', remark: '已到达饮料区开始检查' },
      { id: '3', action: '完成检查项', time: '2026-06-10 09:15:00', operatorName: '王五', operatorAvatar: 'https://picsum.photos/id/177/100/100', status: 'in_progress', remark: '商品陈列和分区已完成' }
    ]
  },
  {
    id: '2',
    title: '收银台早班交接',
    type: 'cashier_handover',
    typeName: '收银交接',
    description: '早班收银交接，核对现金、微信、支付宝金额',
    priority: 'high',
    status: 'pending',
    assignee: '王五',
    assigneeId: '3',
    creator: '张三',
    creatorId: '1',
    createdAt: '2026-06-10 07:30:00',
    deadline: '2026-06-10 16:00:00',
    operationLogs: [
      { id: '1', action: '任务创建', time: '2026-06-10 07:30:00', operatorName: '张三', operatorAvatar: 'https://picsum.photos/id/64/100/100', status: 'pending', remark: '待王五接班后开始交接' }
    ]
  },
  {
    id: '3',
    title: '卫生间清洁检查',
    type: 'hygiene_check',
    typeName: '卫生检查',
    description: '检查卫生间清洁情况，包括洗手台、地面、便池',
    priority: 'medium',
    status: 'completed',
    assignee: '孙七',
    assigneeId: '5',
    creator: '李四',
    creatorId: '2',
    createdAt: '2026-06-10 09:00:00',
    deadline: '2026-06-10 11:00:00',
    completedAt: '2026-06-10 10:30:00',
    checklist: [
      { id: '1', content: '洗手台干净无水渍', checked: true },
      { id: '2', content: '地面清洁无垃圾', checked: true },
      { id: '3', content: '便池清洁无异味', checked: true },
      { id: '4', content: '洗手液、纸巾充足', checked: true }
    ],
    operationLogs: [
      { id: '1', action: '任务创建', time: '2026-06-10 09:00:00', operatorName: '李四', operatorAvatar: 'https://picsum.photos/id/91/100/100', status: 'pending', remark: '分配给孙七' },
      { id: '2', action: '开始执行', time: '2026-06-10 09:15:00', operatorName: '孙七', operatorAvatar: 'https://picsum.photos/id/1027/100/100', status: 'in_progress', remark: '开始清洁卫生间' },
      { id: '3', action: '完成检查项', time: '2026-06-10 10:00:00', operatorName: '孙七', operatorAvatar: 'https://picsum.photos/id/1027/100/100', status: 'in_progress', remark: '所有检查项已完成' },
      { id: '4', action: '提交完成', time: '2026-06-10 10:30:00', operatorName: '孙七', operatorAvatar: 'https://picsum.photos/id/1027/100/100', status: 'completed', remark: '清洁检查合格，已拍照留证' }
    ]
  },
  {
    id: '4',
    title: '零食区理货',
    type: 'display_inspection',
    typeName: '陈列巡检',
    description: '零食区商品整理，按照先进先出原则补货',
    priority: 'medium',
    status: 'pending',
    assignee: '孙七',
    assigneeId: '5',
    creator: '李四',
    creatorId: '2',
    createdAt: '2026-06-10 10:00:00',
    deadline: '2026-06-10 18:00:00',
    operationLogs: [
      { id: '1', action: '任务创建', time: '2026-06-10 10:00:00', operatorName: '李四', operatorAvatar: 'https://picsum.photos/id/91/100/100', status: 'pending', remark: '待孙七完成卫生间检查后开始' }
    ]
  },
  {
    id: '5',
    title: '晚班收银交接',
    type: 'cashier_handover',
    typeName: '收银交接',
    description: '晚班收银交接，核对全天营业额',
    priority: 'high',
    status: 'pending',
    assignee: '周八',
    assigneeId: '6',
    creator: '张三',
    creatorId: '1',
    createdAt: '2026-06-10 14:00:00',
    deadline: '2026-06-10 22:00:00',
    operationLogs: [
      { id: '1', action: '任务创建', time: '2026-06-10 14:00:00', operatorName: '张三', operatorAvatar: 'https://picsum.photos/id/64/100/100', status: 'pending', remark: '晚班交接任务' }
    ]
  },
  {
    id: '6',
    title: '货架清洁',
    type: 'hygiene_check',
    typeName: '卫生检查',
    description: 'A区货架全面清洁，擦拭灰尘，清理蜘蛛网',
    priority: 'low',
    status: 'pending',
    assignee: '郑十',
    assigneeId: '8',
    creator: '李四',
    creatorId: '2',
    createdAt: '2026-06-10 11:00:00',
    deadline: '2026-06-10 17:00:00',
    operationLogs: [
      { id: '1', action: '任务创建', time: '2026-06-10 11:00:00', operatorName: '李四', operatorAvatar: 'https://picsum.photos/id/91/100/100', status: 'pending', remark: '分配给郑十处理' }
    ]
  },
  {
    id: '7',
    title: '昨日晚班收银交接',
    type: 'cashier_handover',
    typeName: '收银交接',
    description: '晚班收银交接，核对全天营业额',
    priority: 'high',
    status: 'completed',
    assignee: '周八',
    assigneeId: '6',
    creator: '张三',
    creatorId: '1',
    createdAt: '2026-06-09 14:00:00',
    deadline: '2026-06-09 22:00:00',
    completedAt: '2026-06-09 21:50:00',
    remark: '交接完成，账款相符',
    operationLogs: [
      { id: '1', action: '任务创建', time: '2026-06-09 14:00:00', operatorName: '张三', operatorAvatar: 'https://picsum.photos/id/64/100/100', status: 'pending', remark: '晚班交接任务' },
      { id: '2', action: '开始交接', time: '2026-06-09 21:30:00', operatorName: '周八', operatorAvatar: 'https://picsum.photos/id/64/100/100', status: 'in_progress', remark: '开始核对账目' },
      { id: '3', action: '提交完成', time: '2026-06-09 21:50:00', operatorName: '周八', operatorAvatar: 'https://picsum.photos/id/64/100/100', status: 'completed', remark: '交接完成，账款相符' }
    ]
  },
  {
    id: '8',
    title: '方便食品区陈列调整',
    type: 'display_inspection',
    typeName: '陈列巡检',
    description: '根据总部最新陈列规范调整方便食品区',
    priority: 'high',
    status: 'completed',
    assignee: '赵六',
    assigneeId: '4',
    creator: '张三',
    creatorId: '1',
    createdAt: '2026-06-09 09:00:00',
    deadline: '2026-06-09 18:00:00',
    completedAt: '2026-06-09 17:30:00',
    images: [
      'https://picsum.photos/id/292/400/300',
      'https://picsum.photos/id/312/400/300'
    ],
    operationLogs: [
      { id: '1', action: '任务创建', time: '2026-06-09 09:00:00', operatorName: '张三', operatorAvatar: 'https://picsum.photos/id/64/100/100', status: 'pending', remark: '总部要求调整陈列' },
      { id: '2', action: '开始执行', time: '2026-06-09 10:00:00', operatorName: '赵六', operatorAvatar: 'https://picsum.photos/id/338/100/100', status: 'in_progress', remark: '开始整理货架' },
      { id: '3', action: '上传照片', time: '2026-06-09 16:00:00', operatorName: '赵六', operatorAvatar: 'https://picsum.photos/id/338/100/100', status: 'in_progress', remark: '调整完成，已拍照' },
      { id: '4', action: '提交完成', time: '2026-06-09 17:30:00', operatorName: '赵六', operatorAvatar: 'https://picsum.photos/id/338/100/100', status: 'completed', remark: '陈列调整完成，请审核' }
    ]
  }
];

const STORAGE_KEY_TASKS = 'retail_tasks';

const loadTasksFromStorage = (): Task[] => {
  try {
    const stored = Taro.getStorageSync(STORAGE_KEY_TASKS);
    if (stored && Array.isArray(stored) && stored.length > 0) {
      return stored;
    }
  } catch (e) {
    console.log('[Task] 读取缓存失败，使用默认数据');
  }
  return [...mockTasks];
};

const saveTasksToStorage = (tasks: Task[]) => {
  try {
    Taro.setStorageSync(STORAGE_KEY_TASKS, tasks);
  } catch (e) {
    console.log('[Task] 保存缓存失败');
  }
};

let tasksData = loadTasksFromStorage();

export const getTasks = (status?: string, type?: string): Task[] => {
  let tasks = [...tasksData];
  if (status && status !== 'all') {
    tasks = tasks.filter(t => t.status === status);
  }
  if (type && type !== 'all') {
    tasks = tasks.filter(t => t.type === type);
  }
  return tasks;
};

export const getTaskById = (id: string): Task | undefined => tasksData.find(t => t.id === id);

export const getTaskTypes = (): TaskTypeItem[] => taskTypes;

export const getTaskCheckTemplate = (taskType: string): TaskCheckItem[] => {
  const template = taskCheckTemplates[taskType] || taskCheckTemplates.other;
  return template.map(item => ({
    ...item,
    id: `${item.id}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }));
};

export const updateTaskStatus = (taskId: string, status: Task['status']): boolean => {
  const taskIndex = tasksData.findIndex(t => t.id === taskId);
  if (taskIndex === -1) return false;
  
  tasksData[taskIndex] = {
    ...tasksData[taskIndex],
    status,
    completedAt: status === 'completed' ? new Date().toLocaleString('zh-CN') : tasksData[taskIndex].completedAt
  };
  saveTasksToStorage(tasksData);
  return true;
};

export const updateTaskChecklist = (taskId: string, checklist: TaskCheckItem[]): boolean => {
  const taskIndex = tasksData.findIndex(t => t.id === taskId);
  if (taskIndex === -1) return false;
  
  tasksData[taskIndex] = {
    ...tasksData[taskIndex],
    checklist
  };
  saveTasksToStorage(tasksData);
  return true;
};

export const addTaskOperationLog = (taskId: string, log: TaskOperationLog): boolean => {
  const taskIndex = tasksData.findIndex(t => t.id === taskId);
  if (taskIndex === -1) return false;
  
  const currentLogs = tasksData[taskIndex].operationLogs || [];
  tasksData[taskIndex] = {
    ...tasksData[taskIndex],
    operationLogs: [log, ...currentLogs]
  };
  saveTasksToStorage(tasksData);
  return true;
};

export const createTask = (params: CreateTaskParams, creatorName: string = '店长'): Task => {
  const taskTypeInfo = taskTypes.find(t => t.key === params.type);
  const now = new Date().toLocaleString('zh-CN');
  
  const assigneeStaff = params.assigneeId ? getStaffById(params.assigneeId) : null;
  const assigneeName = assigneeStaff?.name || params.assignee || '待分配';
  
  const newTask: Task = {
    id: Date.now().toString(),
    title: params.title,
    type: params.type,
    typeName: taskTypeInfo?.name || '其他任务',
    description: params.description,
    priority: params.priority,
    status: 'pending',
    assignee: assigneeName,
    assigneeId: params.assigneeId || '',
    creator: creatorName,
    creatorId: '1',
    createdAt: now,
    deadline: params.deadline,
    images: params.images || [],
    checklist: params.checklist?.map((item, index) => ({
      id: item.id || `check_${Date.now()}_${index}`,
      content: item.content,
      checked: false
    })),
    operationLogs: [
      {
        id: `log_${Date.now()}`,
        action: '任务创建',
        time: now,
        operatorName: creatorName,
        operatorAvatar: 'https://picsum.photos/id/64/100/100',
        status: 'pending',
        remark: `任务已创建${params.assigneeId ? `，分配给${assigneeName}` : ''}${params.productLink ? `，关联商品：${params.productLink.productName}` : ''}`
      }
    ],
    productLink: params.productLink
  };
  
  tasksData = [newTask, ...tasksData];
  saveTasksToStorage(tasksData);
  return newTask;
};

export const updateTaskImages = (taskId: string, images: string[]): boolean => {
  const taskIndex = tasksData.findIndex(t => t.id === taskId);
  if (taskIndex === -1) return false;
  
  tasksData[taskIndex] = {
    ...tasksData[taskIndex],
    images
  };
  saveTasksToStorage(tasksData);
  return true;
};

export const refreshTasks = () => {
  tasksData = loadTasksFromStorage();
};
