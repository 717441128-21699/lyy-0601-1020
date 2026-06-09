import { Product, PriceRecord, RestockSuggestion, TransferRecord } from '../types/product';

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
    status: 'low_stock'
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
    status: 'low_stock'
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
    status: 'out_of_stock'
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
    status: 'normal'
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
    status: 'normal'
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
    status: 'normal'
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
    status: 'low_stock'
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
    status: 'normal'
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
    status: 'out_of_stock'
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
    status: 'normal'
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
    productId: '3',
    oldPrice: 9.90,
    newPrice: 8.90,
    type: 'decrease',
    operator: '张三',
    time: '2026-06-05 14:20:00',
    reason: '促销活动'
  },
  {
    id: '3',
    productId: '4',
    oldPrice: 3.50,
    newPrice: 3.00,
    type: 'promotion',
    operator: '李四',
    time: '2026-06-01 09:00:00',
    reason: '夏日特惠活动'
  },
  {
    id: '4',
    productId: '6',
    oldPrice: 11.90,
    newPrice: 12.90,
    type: 'increase',
    operator: '张三',
    time: '2026-05-28 16:45:00',
    reason: '成本上涨'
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
    priority: 'high'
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
    priority: 'high'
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
    priority: 'high'
  },
  {
    id: '4',
    productId: '7',
    productName: '统一冰红茶500ml',
    sku: 'SKU007',
    currentStock: 3,
    suggestedQuantity: 57,
    avgSales: 7,
    supplier: '统一企业经销商',
    estimatedTime: '2026-06-11',
    priority: 'high'
  },
  {
    id: '5',
    productId: '9',
    productName: '蒙牛纯牛奶250ml',
    sku: 'SKU009',
    currentStock: 0,
    suggestedQuantity: 80,
    avgSales: 10,
    supplier: '蒙牛乳业经销商',
    estimatedTime: '2026-06-12',
    priority: 'high'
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
    priority: 'medium'
  }
];

export const mockTransferRecords: TransferRecord[] = [
  {
    id: '1',
    type: 'apply',
    fromStore: '中心店',
    toStore: '花园路店',
    productName: '农夫山泉550ml',
    quantity: 20,
    applicant: '张三',
    applyTime: '2026-06-10 09:15:00',
    status: 'pending'
  },
  {
    id: '2',
    type: 'approve',
    fromStore: '中心店',
    toStore: '建设路店',
    productName: '可口可乐330ml',
    quantity: 30,
    applicant: '李四',
    approver: '王经理',
    applyTime: '2026-06-09 14:30:00',
    status: 'approved'
  },
  {
    id: '3',
    type: 'complete',
    fromStore: '人民路店',
    toStore: '中心店',
    productName: '乐事薯片原味',
    quantity: 15,
    applicant: '王五',
    approver: '赵经理',
    applyTime: '2026-06-08 10:00:00',
    completeTime: '2026-06-09 16:30:00',
    status: 'completed'
  },
  {
    id: '4',
    type: 'reject',
    fromStore: '中心店',
    toStore: '解放路店',
    productName: '康师傅红烧牛肉面',
    quantity: 25,
    applicant: '赵六',
    approver: '钱经理',
    applyTime: '2026-06-07 11:20:00',
    status: 'rejected',
    remark: '本店库存也不足，无法调拨'
  }
];

export const getProducts = (): Product[] => mockProducts;
export const getProductById = (id: string): Product | undefined => mockProducts.find(p => p.id === id);
export const getPriceRecords = (productId?: string): PriceRecord[] => {
  if (productId) {
    return mockPriceRecords.filter(r => r.productId === productId);
  }
  return mockPriceRecords;
};
export const getRestockSuggestions = (productId?: string): RestockSuggestion[] | RestockSuggestion | undefined => {
  if (productId) {
    return mockRestockSuggestions.find(r => r.productId === productId);
  }
  return mockRestockSuggestions;
};
export const getTransferRecords = (): TransferRecord[] => mockTransferRecords;
