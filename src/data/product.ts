import Taro from '@tarojs/taro';
import { Product, PriceRecord, RestockSuggestion, TransferRecord, CreateTransferParams, TransferItem, ProductTaskLink, ProductRestockRecord } from '../types/product';

const STORAGE_KEY_TRANSFERS = 'retail_transfers';

const loadTransferRecordsFromStorage = (): TransferRecord[] => {
  try {
    const stored = Taro.getStorageSync(STORAGE_KEY_TRANSFERS);
    if (stored && Array.isArray(stored) && stored.length > 0) {
      return stored;
    }
  } catch (e) {
    console.log('[Transfer] 读取缓存失败，使用默认数据');
  }
  return [...mockTransferRecords];
};

const saveTransferRecordsToStorage = (records: TransferRecord[]) => {
  try {
    Taro.setStorageSync(STORAGE_KEY_TRANSFERS, records);
  } catch (e) {
    console.log('[Transfer] 保存缓存失败');
  }
};

let transferRecordsData = loadTransferRecordsFromStorage();

export const refreshTransferRecords = () => {
  transferRecordsData = loadTransferRecordsFromStorage();
};

export const getTransferRecordById = (id: string): TransferRecord | undefined => {
  return transferRecordsData.find(t => t.id === id);
};

export const updateTransferStatus = (
  transferId: string,
  status: TransferRecord['status'],
  operator: string = '店长',
  remark?: string
): boolean => {
  const transferIndex = transferRecordsData.findIndex(t => t.id === transferId);
  if (transferIndex === -1) return false;

  const now = new Date().toLocaleString('zh-CN');
  const transfer = transferRecordsData[transferIndex];

  let action = '';
  if (status === 'approved') {
    action = '审批通过';
  } else if (status === 'rejected') {
    action = '审批驳回';
  } else if (status === 'completed') {
    action = '调拨完成';
  }

  const newLog = {
    id: `log_${Date.now()}`,
    action,
    time: now,
    operatorName: operator,
    remark
  };

  const updatedTransfer: TransferRecord = {
    ...transfer,
    status,
    approver: (status === 'approved' || status === 'rejected') ? operator : transfer.approver,
    approveTime: status === 'approved' ? now : transfer.approveTime,
    rejectTime: status === 'rejected' ? now : transfer.rejectTime,
    completeTime: status === 'completed' ? now : transfer.completeTime,
    operationLogs: [...(transfer.operationLogs || []), newLog]
  };

  transferRecordsData[transferIndex] = updatedTransfer;
  saveTransferRecordsToStorage(transferRecordsData);
  return true;
};

export const createTransferRecord = (params: CreateTransferParams, applicant: string = '店长'): TransferRecord => {
  const now = new Date().toLocaleString('zh-CN');
  
  const items: TransferItem[] = params.products.map(product => ({
    productId: product.id,
    productName: product.name,
    productImage: product.image,
    quantity: product.quantity,
    price: product.price || 0
  }));
  
  const newRecord: TransferRecord = {
    id: `T${Date.now()}`,
    type: 'apply',
    fromStore: params.transferType === 'out' ? '中心店' : params.targetStore,
    toStore: params.transferType === 'in' ? '中心店' : params.targetStore,
    items,
    applicant,
    applyTime: now,
    status: 'pending',
    remark: params.remark,
    operationLogs: [
      {
        id: `log_${Date.now()}`,
        action: '提交申请',
        time: now,
        operatorName: applicant,
        remark: params.remark || '调拨申请'
      }
    ]
  };

  transferRecordsData = [newRecord, ...transferRecordsData];
  saveTransferRecordsToStorage(transferRecordsData);
  return newRecord;
};

export const mockProducts: Product[] = [
  {
    id: '1',
    name: '农夫山泉550ml',
    sku: 'SKU001',
    barcode: '6901234567890',
    category: '饮料',
    brand: '农夫山泉',
    spec: '550ml/瓶',
    unit: '瓶',
    price: 2.00,
    cost: 1.20,
    stock: 2,
    minStock: 10,
    maxStock: 50,
    shelf: 'A-01',
    location: '饮料区第一层',
    image: 'https://picsum.photos/id/292/200/200',
    status: 'low_stock',
    dailySales: 8
  },
  {
    id: '2',
    name: '康师傅红烧牛肉面',
    sku: 'SKU002',
    barcode: '6901234567891',
    category: '方便食品',
    brand: '康师傅',
    spec: '105g/桶',
    unit: '桶',
    price: 5.50,
    cost: 3.50,
    stock: 1,
    minStock: 8,
    maxStock: 40,
    shelf: 'B-03',
    location: '方便食品区',
    image: 'https://picsum.photos/id/312/200/200',
    status: 'low_stock',
    dailySales: 5
  },
  {
    id: '3',
    name: '乐事薯片原味',
    sku: 'SKU003',
    barcode: '6901234567892',
    category: '休闲零食',
    brand: '乐事',
    spec: '75g/袋',
    unit: '袋',
    price: 8.90,
    cost: 5.50,
    stock: 0,
    minStock: 15,
    maxStock: 60,
    shelf: 'C-02',
    location: '零食区',
    image: 'https://picsum.photos/id/401/200/200',
    status: 'out_of_stock',
    dailySales: 6
  },
  {
    id: '4',
    name: '可口可乐330ml',
    sku: 'SKU004',
    barcode: '6901234567893',
    category: '饮料',
    brand: '可口可乐',
    spec: '330ml/罐',
    unit: '罐',
    price: 3.00,
    cost: 1.80,
    stock: 35,
    minStock: 20,
    maxStock: 80,
    shelf: 'A-02',
    location: '饮料区第一层',
    image: 'https://picsum.photos/id/431/200/200',
    status: 'normal',
    dailySales: 12
  },
  {
    id: '5',
    name: '旺仔牛奶125ml',
    sku: 'SKU005',
    barcode: '6901234567894',
    category: '饮料',
    brand: '旺仔',
    spec: '125ml/盒',
    unit: '盒',
    price: 3.50,
    cost: 2.20,
    stock: 42,
    minStock: 30,
    maxStock: 100,
    shelf: 'A-03',
    location: '饮料区第二层',
    image: 'https://picsum.photos/id/570/200/200',
    status: 'normal',
    dailySales: 10
  },
  {
    id: '6',
    name: '奥利奥夹心饼干',
    sku: 'SKU006',
    barcode: '6901234567895',
    category: '休闲零食',
    brand: '奥利奥',
    spec: '116g/盒',
    unit: '盒',
    price: 12.90,
    cost: 7.80,
    stock: 8,
    minStock: 10,
    maxStock: 30,
    shelf: 'C-01',
    location: '零食区',
    image: 'https://picsum.photos/id/580/200/200',
    status: 'normal',
    dailySales: 3
  },
  {
    id: '7',
    name: '统一冰红茶500ml',
    sku: 'SKU007',
    barcode: '6901234567896',
    category: '饮料',
    brand: '统一',
    spec: '500ml/瓶',
    unit: '瓶',
    price: 3.50,
    cost: 2.00,
    stock: 3,
    minStock: 20,
    maxStock: 60,
    shelf: 'A-04',
    location: '饮料区第二层',
    image: 'https://picsum.photos/id/625/200/200',
    status: 'low_stock',
    dailySales: 7
  },
  {
    id: '8',
    name: '德芙巧克力',
    sku: 'SKU008',
    barcode: '6901234567897',
    category: '休闲零食',
    brand: '德芙',
    spec: '80g/块',
    unit: '块',
    price: 15.90,
    cost: 9.50,
    stock: 25,
    minStock: 10,
    maxStock: 40,
    shelf: 'C-03',
    location: '零食区',
    image: 'https://picsum.photos/id/835/200/200',
    status: 'normal',
    dailySales: 4
  },
  {
    id: '9',
    name: '蒙牛纯牛奶250ml',
    sku: 'SKU009',
    barcode: '6901234567898',
    category: '饮料',
    brand: '蒙牛',
    spec: '250ml/盒',
    unit: '盒',
    price: 3.80,
    cost: 2.50,
    stock: 0,
    minStock: 25,
    maxStock: 80,
    shelf: 'A-05',
    location: '饮料区第三层',
    image: 'https://picsum.photos/id/1080/200/200',
    status: 'out_of_stock',
    dailySales: 10
  },
  {
    id: '10',
    name: '盼盼薯片番茄味',
    sku: 'SKU010',
    barcode: '6901234567899',
    category: '休闲零食',
    brand: '盼盼',
    spec: '60g/袋',
    unit: '袋',
    price: 5.90,
    cost: 3.20,
    stock: 18,
    minStock: 12,
    maxStock: 50,
    shelf: 'C-04',
    location: '零食区',
    image: 'https://picsum.photos/id/326/200/200',
    status: 'normal',
    dailySales: 5
  }
];

export const mockPriceRecords: PriceRecord[] = [
  {
    id: '1',
    productId: '1',
    oldPrice: 1.80,
    newPrice: 2.00,
    type: 'increase',
    operator: '张三',
    time: '2026-06-08 10:30:00',
    reason: '供应商进价调整'
  },
  {
    id: '2',
    productId: '1',
    oldPrice: 1.50,
    newPrice: 1.80,
    type: 'increase',
    operator: '张三',
    time: '2026-03-15 09:00:00',
    reason: '原材料成本上涨'
  },
  {
    id: '3',
    productId: '2',
    oldPrice: 5.00,
    newPrice: 5.50,
    type: 'increase',
    operator: '李四',
    time: '2026-06-01 14:00:00',
    reason: '包装升级'
  },
  {
    id: '4',
    productId: '2',
    oldPrice: 4.80,
    newPrice: 5.00,
    type: 'increase',
    operator: '李四',
    time: '2026-02-20 10:30:00',
    reason: '面粉价格上涨'
  },
  {
    id: '5',
    productId: '3',
    oldPrice: 9.90,
    newPrice: 8.90,
    type: 'decrease',
    operator: '张三',
    time: '2026-06-05 14:20:00',
    reason: '促销活动'
  },
  {
    id: '6',
    productId: '3',
    oldPrice: 8.50,
    newPrice: 9.90,
    type: 'increase',
    operator: '张三',
    time: '2026-04-10 09:00:00',
    reason: '新品上市定价调整'
  },
  {
    id: '7',
    productId: '4',
    oldPrice: 3.50,
    newPrice: 3.00,
    type: 'promotion',
    operator: '李四',
    time: '2026-06-01 09:00:00',
    reason: '夏日特惠活动'
  },
  {
    id: '8',
    productId: '4',
    oldPrice: 3.20,
    newPrice: 3.50,
    type: 'increase',
    operator: '李四',
    time: '2026-01-15 11:00:00',
    reason: '年度例行调价'
  },
  {
    id: '9',
    productId: '5',
    oldPrice: 3.20,
    newPrice: 3.50,
    type: 'increase',
    operator: '张三',
    time: '2026-05-20 10:00:00',
    reason: '奶源成本上升'
  },
  {
    id: '10',
    productId: '5',
    oldPrice: 3.00,
    newPrice: 3.20,
    type: 'increase',
    operator: '张三',
    time: '2026-03-01 09:30:00',
    reason: '包装规格调整'
  },
  {
    id: '11',
    productId: '6',
    oldPrice: 11.90,
    newPrice: 12.90,
    type: 'increase',
    operator: '张三',
    time: '2026-05-28 16:45:00',
    reason: '成本上涨'
  },
  {
    id: '12',
    productId: '6',
    oldPrice: 10.90,
    newPrice: 11.90,
    type: 'increase',
    operator: '张三',
    time: '2026-02-10 14:00:00',
    reason: '配方升级'
  },
  {
    id: '13',
    productId: '7',
    oldPrice: 3.20,
    newPrice: 3.50,
    type: 'increase',
    operator: '李四',
    time: '2026-06-03 09:00:00',
    reason: '茶原料价格上涨'
  },
  {
    id: '14',
    productId: '7',
    oldPrice: 3.00,
    newPrice: 3.20,
    type: 'increase',
    operator: '李四',
    time: '2026-04-15 10:30:00',
    reason: '运输成本增加'
  },
  {
    id: '15',
    productId: '8',
    oldPrice: 14.90,
    newPrice: 15.90,
    type: 'increase',
    operator: '张三',
    time: '2026-05-15 11:00:00',
    reason: '可可豆价格上涨'
  },
  {
    id: '16',
    productId: '8',
    oldPrice: 13.90,
    newPrice: 14.90,
    type: 'increase',
    operator: '张三',
    time: '2026-01-20 09:00:00',
    reason: '新包装上市'
  },
  {
    id: '17',
    productId: '9',
    oldPrice: 3.50,
    newPrice: 3.80,
    type: 'increase',
    operator: '李四',
    time: '2026-06-06 14:00:00',
    reason: '原奶收购价上调'
  },
  {
    id: '18',
    productId: '9',
    oldPrice: 3.20,
    newPrice: 3.50,
    type: 'increase',
    operator: '李四',
    time: '2026-03-10 10:00:00',
    reason: '包装材料涨价'
  },
  {
    id: '19',
    productId: '10',
    oldPrice: 5.50,
    newPrice: 5.90,
    type: 'increase',
    operator: '张三',
    time: '2026-05-25 09:30:00',
    reason: '马铃薯价格上涨'
  },
  {
    id: '20',
    productId: '10',
    oldPrice: 4.90,
    newPrice: 5.50,
    type: 'increase',
    operator: '张三',
    time: '2026-02-28 15:00:00',
    reason: '季度调价'
  }
];

export const mockRestockSuggestions: RestockSuggestion[] = [
  {
    id: '1',
    productId: '1',
    productName: '农夫山泉550ml',
    sku: 'SKU001',
    currentStock: 2,
    suggestedQuantity: 48,
    avgSales: 8,
    supplier: '农夫山泉经销商',
    estimatedTime: '2026-06-11',
    priority: 'high',
    urgent: true,
    daysLeft: 0
  },
  {
    id: '2',
    productId: '2',
    productName: '康师傅红烧牛肉面',
    sku: 'SKU002',
    currentStock: 1,
    suggestedQuantity: 39,
    avgSales: 5,
    supplier: '康师傅经销商',
    estimatedTime: '2026-06-11',
    priority: 'high',
    urgent: true,
    daysLeft: 0
  },
  {
    id: '3',
    productId: '3',
    productName: '乐事薯片原味',
    sku: 'SKU003',
    currentStock: 0,
    suggestedQuantity: 60,
    avgSales: 6,
    supplier: '百事食品经销商',
    estimatedTime: '2026-06-12',
    priority: 'high',
    urgent: true,
    daysLeft: 0
  },
  {
    id: '4',
    productId: '4',
    productName: '可口可乐330ml',
    sku: 'SKU004',
    currentStock: 35,
    suggestedQuantity: 45,
    avgSales: 12,
    supplier: '可口可乐经销商',
    estimatedTime: '2026-06-15',
    priority: 'medium',
    urgent: false,
    daysLeft: 3
  },
  {
    id: '5',
    productId: '5',
    productName: '旺仔牛奶125ml',
    sku: 'SKU005',
    currentStock: 42,
    suggestedQuantity: 58,
    avgSales: 10,
    supplier: '旺旺经销商',
    estimatedTime: '2026-06-16',
    priority: 'medium',
    urgent: false,
    daysLeft: 4
  },
  {
    id: '6',
    productId: '6',
    productName: '奥利奥夹心饼干',
    sku: 'SKU006',
    currentStock: 8,
    suggestedQuantity: 22,
    avgSales: 3,
    supplier: '亿滋食品经销商',
    estimatedTime: '2026-06-13',
    priority: 'medium',
    urgent: false,
    daysLeft: 2
  },
  {
    id: '7',
    productId: '7',
    productName: '统一冰红茶500ml',
    sku: 'SKU007',
    currentStock: 3,
    suggestedQuantity: 57,
    avgSales: 7,
    supplier: '统一企业经销商',
    estimatedTime: '2026-06-11',
    priority: 'high',
    urgent: true,
    daysLeft: 0
  },
  {
    id: '8',
    productId: '8',
    productName: '德芙巧克力',
    sku: 'SKU008',
    currentStock: 25,
    suggestedQuantity: 15,
    avgSales: 4,
    supplier: '玛氏经销商',
    estimatedTime: '2026-06-20',
    priority: 'low',
    urgent: false,
    daysLeft: 6
  },
  {
    id: '9',
    productId: '9',
    productName: '蒙牛纯牛奶250ml',
    sku: 'SKU009',
    currentStock: 0,
    suggestedQuantity: 80,
    avgSales: 10,
    supplier: '蒙牛乳业经销商',
    estimatedTime: '2026-06-12',
    priority: 'high',
    urgent: true,
    daysLeft: 0
  },
  {
    id: '10',
    productId: '10',
    productName: '盼盼薯片番茄味',
    sku: 'SKU010',
    currentStock: 18,
    suggestedQuantity: 32,
    avgSales: 5,
    supplier: '盼盼食品经销商',
    estimatedTime: '2026-06-18',
    priority: 'low',
    urgent: false,
    daysLeft: 5
  }
];

export const mockTransferRecords: TransferRecord[] = [
  {
    id: 'T20260610001',
    type: 'apply',
    fromStore: '中心店',
    toStore: '花园路店',
    items: [
      { productId: '1', productName: '农夫山泉550ml', productImage: 'https://picsum.photos/id/292/200/200', quantity: 20, price: 2.00 },
      { productId: '4', productName: '可口可乐330ml', productImage: 'https://picsum.photos/id/431/200/200', quantity: 15, price: 3.00 }
    ],
    applicant: '张三',
    applyTime: '2026-06-10 09:15:00',
    status: 'pending',
    remark: '夏季促销备货',
    operationLogs: [
      { id: '1', action: '提交申请', time: '2026-06-10 09:15:00', operatorName: '张三', remark: '夏季促销备货，申请调拨饮料' }
    ]
  },
  {
    id: 'T20260609002',
    type: 'approve',
    fromStore: '中心店',
    toStore: '建设路店',
    items: [
      { productId: '4', productName: '可口可乐330ml', productImage: 'https://picsum.photos/id/431/200/200', quantity: 30, price: 3.00 },
      { productId: '5', productName: '旺仔牛奶125ml', productImage: 'https://picsum.photos/id/570/200/200', quantity: 20, price: 3.50 },
      { productId: '7', productName: '统一冰红茶500ml', productImage: 'https://picsum.photos/id/625/200/200', quantity: 25, price: 3.50 }
    ],
    applicant: '李四',
    approver: '王经理',
    applyTime: '2026-06-09 14:30:00',
    approveTime: '2026-06-09 16:00:00',
    status: 'approved',
    remark: '新店开业备货',
    operationLogs: [
      { id: '1', action: '提交申请', time: '2026-06-09 14:30:00', operatorName: '李四', remark: '新店开业备货' },
      { id: '2', action: '审批通过', time: '2026-06-09 16:00:00', operatorName: '王经理', remark: '同意调拨，请尽快安排配送' }
    ]
  },
  {
    id: 'T20260608003',
    type: 'complete',
    fromStore: '人民路店',
    toStore: '中心店',
    items: [
      { productId: '3', productName: '乐事薯片原味', productImage: 'https://picsum.photos/id/401/200/200', quantity: 15, price: 8.90 },
      { productId: '6', productName: '奥利奥夹心饼干', productImage: 'https://picsum.photos/id/580/200/200', quantity: 10, price: 12.90 }
    ],
    applicant: '王五',
    approver: '赵经理',
    applyTime: '2026-06-08 10:00:00',
    approveTime: '2026-06-08 11:30:00',
    completeTime: '2026-06-09 16:30:00',
    status: 'completed',
    remark: '补货调剂',
    operationLogs: [
      { id: '1', action: '提交申请', time: '2026-06-08 10:00:00', operatorName: '王五', remark: '零食区缺货，申请调剂' },
      { id: '2', action: '审批通过', time: '2026-06-08 11:30:00', operatorName: '赵经理', remark: '同意调拨' },
      { id: '3', action: '调拨完成', time: '2026-06-09 16:30:00', operatorName: '王五', remark: '商品已验收入库' }
    ]
  },
  {
    id: 'T20260607004',
    type: 'reject',
    fromStore: '中心店',
    toStore: '解放路店',
    items: [
      { productId: '2', productName: '康师傅红烧牛肉面', productImage: 'https://picsum.photos/id/312/200/200', quantity: 25, price: 5.50 }
    ],
    applicant: '赵六',
    approver: '钱经理',
    applyTime: '2026-06-07 11:20:00',
    rejectTime: '2026-06-07 14:00:00',
    status: 'rejected',
    remark: '本店库存也不足，无法调拨',
    operationLogs: [
      { id: '1', action: '提交申请', time: '2026-06-07 11:20:00', operatorName: '赵六', remark: '方便食品缺货' },
      { id: '2', action: '审批驳回', time: '2026-06-07 14:00:00', operatorName: '钱经理', remark: '本店库存也不足，无法调拨' }
    ]
  }
];

export const calculateStockStatus = (stock: number, minStock: number): Product['status'] => {
  if (stock <= 0) return 'out_of_stock';
  if (stock < minStock) return 'low_stock';
  return 'normal';
};

export const getProducts = (): Product[] => {
  return mockProducts.map(p => ({
    ...p,
    status: calculateStockStatus(p.stock, p.minStock)
  }));
};

export const getProductById = (id: string): Product | undefined => {
  const product = mockProducts.find(p => p.id === id);
  if (!product) return undefined;
  return {
    ...product,
    status: calculateStockStatus(product.stock, product.minStock)
  };
};
export const getPriceRecords = (productId?: string): PriceRecord[] => {
  if (productId) {
    return mockPriceRecords.filter(r => r.productId === productId);
  }
  return mockPriceRecords;
};

export const addLinkedTaskToProduct = (productId: string, taskLink: ProductTaskLink): boolean => {
  const productIndex = mockProducts.findIndex(p => p.id === productId);
  if (productIndex === -1) return false;

  const product = mockProducts[productIndex];
  const updatedProduct: Product = {
    ...product,
    linkedTasks: [
      taskLink,
      ...(product.linkedTasks || []).filter(t => t.taskId !== taskLink.taskId)
    ]
  };

  mockProducts[productIndex] = updatedProduct;
  saveProductsToStorage();
  return true;
};

export const updateProductTaskProgress = (productId: string, taskId: string, progress: number, status: string): boolean => {
  const productIndex = mockProducts.findIndex(p => p.id === productId);
  if (productIndex === -1) return false;

  const product = mockProducts[productIndex];
  const linkedTasks = product.linkedTasks || [];
  const taskIndex = linkedTasks.findIndex(t => t.taskId === taskId);

  if (taskIndex === -1) return false;

  linkedTasks[taskIndex] = {
    ...linkedTasks[taskIndex],
    progress,
    taskStatus: status
  };

  mockProducts[productIndex] = {
    ...product,
    linkedTasks
  };
  saveProductsToStorage();
  return true;
};

export const addRestockRecordToProduct = (
  productId: string,
  record: Omit<ProductRestockRecord, 'id' | 'time'> & { time?: string }
): boolean => {
  const productIndex = mockProducts.findIndex(p => p.id === productId);
  if (productIndex === -1) return false;

  const product = mockProducts[productIndex];
  const now = new Date().toLocaleString('zh-CN');

  const newRecord: ProductRestockRecord = {
    id: `restock_${Date.now()}`,
    time: record.time || now,
    ...record
  };

  const updatedProduct: Product = {
    ...product,
    stock: record.newStock,
    status: calculateStockStatus(record.newStock, product.minStock),
    restockRecords: [newRecord, ...(product.restockRecords || [])]
  };

  mockProducts[productIndex] = updatedProduct;
  saveProductsToStorage();
  return true;
};

const saveProductsToStorage = () => {
  try {
    Taro.setStorageSync('products_data', JSON.stringify(mockProducts));
  } catch (e) {
    console.log('[Product] 保存商品数据失败', e);
  }
};

const loadProductsFromStorage = (): Product[] => {
  try {
    const data = Taro.getStorageSync('products_data');
    if (data) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.log('[Product] 读取商品数据失败', e);
  }
  return mockProducts;
};

export const refreshProducts = () => {
  const loaded = loadProductsFromStorage();
  if (loaded.length > 0) {
    mockProducts.length = 0;
    mockProducts.push(...loaded);
  }
};
export const getRestockSuggestions = (productId?: string): RestockSuggestion[] | RestockSuggestion | undefined => {
  if (productId) {
    return mockRestockSuggestions.find(r => r.productId === productId);
  }
  return mockRestockSuggestions;
};
export const getTransferRecords = (): TransferRecord[] => transferRecordsData;
