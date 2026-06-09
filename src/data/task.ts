import { Task, TaskTypeItem } from '../types/task';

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
    key: 'other',
    name: '其他任务',
    color: '#86909C',
    bgColor: '#F2F3F5'
  }
];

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
    deadline: '2026-06-10 16:00:00'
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
    deadline: '2026-06-10 18:00:00'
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
    deadline: '2026-06-10 22:00:00'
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
    deadline: '2026-06-10 17:00:00'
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
    remark: '交接完成，账款相符'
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
    ]
  }
];

export const getTasks = (status?: string, type?: string): Task[] => {
  let tasks = [...mockTasks];
  if (status && status !== 'all') {
    tasks = tasks.filter(t => t.status === status);
  }
  if (type && type !== 'all') {
    tasks = tasks.filter(t => t.type === type);
  }
  return tasks;
};

export const getTaskById = (id: string): Task | undefined => mockTasks.find(t => t.id === id);

export const getTaskTypes = (): TaskTypeItem[] => taskTypes;
