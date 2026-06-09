import { HomeData, QuickAction } from '../types/home';
import { NotificationItem } from '../types/common';

export const mockHomeData: HomeData = {
  sales: {
    today: 15680.50,
    yesterday: 14230.00,
    growth: 10.2,
    trend: [12000, 13500, 14230, 12800, 15600, 14900, 15680]
  },
  traffic: {
    today: 328,
    yesterday: 295,
    growth: 11.2,
    trend: [250, 280, 295, 260, 310, 300, 328]
  },
  outOfStockList: [
    {
      id: '1',
      name: '农夫山泉550ml',
      sku: 'SKU001',
      category: '饮料',
      stock: 2,
      minStock: 10,
      shelf: 'A-01'
    },
    {
      id: '2',
      name: '康师傅红烧牛肉面',
      sku: 'SKU002',
      category: '方便食品',
      stock: 1,
      minStock: 8,
      shelf: 'B-03'
    },
    {
      id: '3',
      name: '乐事薯片原味',
      sku: 'SKU003',
      category: '休闲零食',
      stock: 0,
      minStock: 15,
      shelf: 'C-02'
    }
  ],
  quickActions: [
    {
      id: '1',
      name: '扫码查商品',
      icon: '📷',
      color: '#165DFF',
      path: '/pages/scan/index'
    },
    {
      id: '2',
      name: '异常上报',
      icon: '📸',
      color: '#F53F3F',
      path: '/pages/report-abnormal/index'
    },
    {
      id: '3',
      name: '创建任务',
      icon: '📋',
      color: '#00B42A',
      path: '/pages/create-task/index'
    },
    {
      id: '4',
      name: '调拨申请',
      icon: '🔄',
      color: '#722ED1',
      path: '/pages/transfer/index'
    }
  ],
  notifications: []
};

export const mockNotifications: NotificationItem[] = [
  {
    id: '1',
    title: '总部通知',
    content: '6月促销活动方案已发布，请各门店及时查看执行',
    type: 'notice',
    time: '2026-06-10 09:30',
    read: false
  },
  {
    id: '2',
    title: '库存预警',
    content: '您有3个商品库存低于安全线，请及时补货',
    type: 'warning',
    time: '2026-06-10 08:15',
    read: false
  },
  {
    id: '3',
    title: '系统更新',
    content: '系统将于今晚23:00-01:00进行维护升级',
    type: 'system',
    time: '2026-06-09 18:00',
    read: true
  }
];

export const getQuickActions = (): QuickAction[] => mockHomeData.quickActions;
export const getNotifications = (): NotificationItem[] => mockNotifications;
export const getHomeData = (): HomeData => mockHomeData;
