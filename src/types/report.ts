import { TimeRange } from './common';

export interface SalesReport {
  timeRange: TimeRange;
  totalSales: number;
  totalOrders: number;
  avgOrderValue: number;
  growthRate: number;
  dailyData: DailySalesItem[];
  categoryData: CategorySalesItem[];
}

export interface DailySalesItem {
  date: string;
  sales: number;
  orders: number;
  traffic: number;
}

export interface CategorySalesItem {
  category: string;
  sales: number;
  percentage: number;
}

export interface HotSellingItem {
  rank: number;
  productId: string;
  productName: string;
  sales: number;
  quantity: number;
  price: number;
  image: string;
}

export interface SlowSellingItem {
  rank: number;
  productId: string;
  productName: string;
  stock: number;
  lastSalesDate: string;
  daysNoSales: number;
  price: number;
  image: string;
}

export interface ReturnItem {
  date: string;
  productName: string;
  quantity: number;
  amount: number;
  reason: string;
  status: 'pending' | 'processed' | 'rejected';
}

export interface ReturnStats {
  totalCount: number;
  totalAmount: number;
  totalQuantity: number;
  returnRate: number;
  list: ReturnItem[];
}

export interface CustomerPrice {
  timeRange: TimeRange;
  avgPrice: number;
  growthRate: number;
  trendData: { date: string; value: number }[];
  distribution: { range: string; count: number; percentage: number }[];
}
