export interface SalesData {
  today: number;
  yesterday: number;
  growth: number;
  trend: number[];
}

export interface TrafficData {
  today: number;
  yesterday: number;
  growth: number;
  trend: number[];
}

export interface OutOfStockItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  stock: number;
  minStock: number;
  shelf: string;
}

export interface QuickAction {
  id: string;
  name: string;
  icon: string;
  color: string;
  path: string;
}

export interface HomeData {
  sales: SalesData;
  traffic: TrafficData;
  outOfStockList: OutOfStockItem[];
  quickActions: QuickAction[];
  notifications: any[];
}
