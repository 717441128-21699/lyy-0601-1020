export interface ProductTaskLink {
  taskId: string;
  taskType: string;
  taskName: string;
  taskStatus: string;
  createdAt: string;
  progress: number;
}

export interface ProductRestockRecord {
  id: string;
  taskId: string;
  type: 'restock' | 'display_inspection';
  oldStock: number;
  newStock: number;
  operator: string;
  time: string;
  remark: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  barcode: string;
  category: string;
  brand: string;
  spec: string;
  unit: string;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  maxStock: number;
  shelf: string;
  location: string;
  image: string;
  status: 'normal' | 'low_stock' | 'out_of_stock' | 'abnormal';
  dailySales: number;
  linkedTasks?: ProductTaskLink[];
  restockRecords?: ProductRestockRecord[];
}

export interface PriceRecord {
  id: string;
  productId: string;
  oldPrice: number;
  newPrice: number;
  type: 'increase' | 'decrease' | 'promotion';
  operator: string;
  time: string;
  reason: string;
}

export interface RestockSuggestion {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  currentStock: number;
  suggestedQuantity: number;
  avgSales: number;
  supplier: string;
  estimatedTime: string;
  priority: 'high' | 'medium' | 'low';
  urgent: boolean;
  daysLeft: number;
}

export interface AbnormalReport {
  id: string;
  productId: string;
  productName: string;
  type: 'expired' | 'damaged' | 'defective' | 'other';
  description: string;
  images: string[];
  reporter: string;
  time: string;
  status: 'pending' | 'processing' | 'resolved';
}

export interface TransferItem {
  productId: string;
  productName: string;
  productImage: string;
  quantity: number;
  price: number;
}

export interface TransferRecord {
  id: string;
  type: 'apply' | 'approve' | 'reject' | 'complete';
  fromStore: string;
  toStore: string;
  items: TransferItem[];
  applicant: string;
  approver?: string;
  applyTime: string;
  approveTime?: string;
  completeTime?: string;
  rejectTime?: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  remark?: string;
  operationLogs?: Array<{
    id: string;
    action: string;
    time: string;
    operatorName: string;
    remark?: string;
  }>;
}

export interface CreateTransferParams {
  transferType: 'in' | 'out';
  targetStore: string;
  products: Array<{ id: string; name: string; quantity: number; image: string; price: number }>;
  remark: string;
}
