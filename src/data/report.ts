import { HotSellingItem, SlowSellingItem, ReturnStats, CustomerPrice, SalesReport } from '../types/report';
import { TimeRange } from '../types/common';

const generateDailyData = (range: TimeRange) => {
  if (range === 'day') {
    return Array.from({ length: 24 }, (_, i) => ({
      date: `${i}:00`,
      sales: Math.floor(Math.random() * 2000) + 500,
      orders: Math.floor(Math.random() * 50) + 10,
      traffic: Math.floor(Math.random() * 80) + 20
    }));
  } else if (range === 'week') {
    return Array.from({ length: 7 }, (_, i) => ({
      date: `6/${i + 4}`,
      sales: Math.floor(Math.random() * 15000) + 8000,
      orders: Math.floor(Math.random() * 300) + 100,
      traffic: Math.floor(Math.random() * 500) + 200
    }));
  } else {
    return Array.from({ length: 30 }, (_, i) => ({
      date: `6/${i + 1}`,
      sales: Math.floor(Math.random() * 15000) + 8000,
      orders: Math.floor(Math.random() * 300) + 100,
      traffic: Math.floor(Math.random() * 500) + 200
    }));
  }
};

export const getSalesReport = (range: TimeRange): SalesReport => {
  const multipliers = { day: 1, week: 7, month: 30 };
  const multiplier = multipliers[range];
  
  return {
    timeRange: range,
    totalSales: 15680.5 * multiplier,
    totalOrders: 128 * multiplier,
    avgOrderValue: 122.5,
    growthRate: 10.2,
    dailyData: generateDailyData(range),
    categoryData: [
      { category: '饮料', sales: 45680, percentage: 35 },
      { category: '休闲零食', sales: 32560, percentage: 25 },
      { category: '方便食品', sales: 26080, percentage: 20 },
      { category: '日用品', sales: 18240, percentage: 14 },
      { category: '其他', sales: 7840, percentage: 6 }
    ]
  };
};

export const getHotSellingList = (range: TimeRange): HotSellingItem[] => {
  return [
    {
      rank: 1,
      productId: '4',
      productName: '可口可乐330ml',
      sales: 8580,
      quantity: 2860,
      price: 3.00,
      image: 'https://picsum.photos/id/431/200/200'
    },
    {
      rank: 2,
      productId: '1',
      productName: '农夫山泉550ml',
      sales: 6840,
      quantity: 3420,
      price: 2.00,
      image: 'https://picsum.photos/id/292/200/200'
    },
    {
      rank: 3,
      productId: '5',
      productName: '旺仔牛奶125ml',
      sales: 5880,
      quantity: 1680,
      price: 3.50,
      image: 'https://picsum.photos/id/570/200/200'
    },
    {
      rank: 4,
      productId: '8',
      productName: '德芙巧克力',
      sales: 5724,
      quantity: 360,
      price: 15.90,
      image: 'https://picsum.photos/id/835/200/200'
    },
    {
      rank: 5,
      productId: '2',
      productName: '康师傅红烧牛肉面',
      sales: 4950,
      quantity: 900,
      price: 5.50,
      image: 'https://picsum.photos/id/312/200/200'
    },
    {
      rank: 6,
      productId: '10',
      productName: '盼盼薯片番茄味',
      sales: 4248,
      quantity: 720,
      price: 5.90,
      image: 'https://picsum.photos/id/326/200/200'
    },
    {
      rank: 7,
      productId: '7',
      productName: '统一冰红茶500ml',
      sales: 3990,
      quantity: 1140,
      price: 3.50,
      image: 'https://picsum.photos/id/625/200/200'
    },
    {
      rank: 8,
      productId: '6',
      productName: '奥利奥夹心饼干',
      sales: 3870,
      quantity: 300,
      price: 12.90,
      image: 'https://picsum.photos/id/580/200/200'
    },
    {
      rank: 9,
      productId: '3',
      productName: '乐事薯片原味',
      sales: 3560,
      quantity: 400,
      price: 8.90,
      image: 'https://picsum.photos/id/401/200/200'
    },
    {
      rank: 10,
      productId: '9',
      productName: '蒙牛纯牛奶250ml',
      sales: 3040,
      quantity: 800,
      price: 3.80,
      image: 'https://picsum.photos/id/1080/200/200'
    }
  ];
};

export const getSlowSellingList = (range: TimeRange): SlowSellingItem[] => {
  return [
    {
      rank: 1,
      productId: '3',
      productName: '乐事薯片原味',
      stock: 0,
      lastSalesDate: '2026-06-08',
      daysNoSales: 2,
      price: 8.90,
      image: 'https://picsum.photos/id/401/200/200'
    },
    {
      rank: 2,
      productId: '9',
      productName: '蒙牛纯牛奶250ml',
      stock: 0,
      lastSalesDate: '2026-06-07',
      daysNoSales: 3,
      price: 3.80,
      image: 'https://picsum.photos/id/1080/200/200'
    },
    {
      rank: 3,
      productId: '1',
      productName: '农夫山泉550ml',
      stock: 2,
      lastSalesDate: '2026-06-10',
      daysNoSales: 0,
      price: 2.00,
      image: 'https://picsum.photos/id/292/200/200'
    },
    {
      rank: 4,
      productId: '2',
      productName: '康师傅红烧牛肉面',
      stock: 1,
      lastSalesDate: '2026-06-09',
      daysNoSales: 1,
      price: 5.50,
      image: 'https://picsum.photos/id/312/200/200'
    },
    {
      rank: 5,
      productId: '7',
      productName: '统一冰红茶500ml',
      stock: 3,
      lastSalesDate: '2026-06-10',
      daysNoSales: 0,
      price: 3.50,
      image: 'https://picsum.photos/id/625/200/200'
    },
    {
      rank: 6,
      productId: '6',
      productName: '奥利奥夹心饼干',
      stock: 8,
      lastSalesDate: '2026-06-08',
      daysNoSales: 2,
      price: 12.90,
      image: 'https://picsum.photos/id/580/200/200'
    }
  ];
};

export const getReturnStats = (range: TimeRange): ReturnStats => {
  const multiplier = range === 'day' ? 1 : range === 'week' ? 5 : 20;
  return {
    totalCount: 5 * multiplier,
    totalAmount: 256.5 * multiplier,
    totalQuantity: 8 * multiplier,
    returnRate: 0.8,
    list: [
      {
        date: '2026-06-10',
        productName: '乐事薯片原味',
        quantity: 2,
        amount: 17.80,
        reason: '包装袋破损',
        status: 'processed'
      },
      {
        date: '2026-06-10',
        productName: '农夫山泉550ml',
        quantity: 1,
        amount: 2.00,
        reason: '瓶身变形',
        status: 'processed'
      },
      {
        date: '2026-06-09',
        productName: '康师傅红烧牛肉面',
        quantity: 3,
        amount: 16.50,
        reason: '临近保质期',
        status: 'processed'
      },
      {
        date: '2026-06-09',
        productName: '奥利奥夹心饼干',
        quantity: 1,
        amount: 12.90,
        reason: '内包装破损',
        status: 'pending'
      },
      {
        date: '2026-06-08',
        productName: '可口可乐330ml',
        quantity: 1,
        amount: 3.00,
        reason: '拉环损坏',
        status: 'processed'
      }
    ]
  };
};

export const getCustomerPrice = (range: TimeRange): CustomerPrice => {
  const prices = range === 'day' 
    ? Array.from({ length: 24 }, (_, i) => ({ date: `${i}:00`, value: 100 + Math.random() * 50 }))
    : range === 'week'
    ? Array.from({ length: 7 }, (_, i) => ({ date: `6/${i + 4}`, value: 110 + Math.random() * 30 }))
    : Array.from({ length: 30 }, (_, i) => ({ date: `6/${i + 1}`, value: 115 + Math.random() * 20 }));

  return {
    timeRange: range,
    avgPrice: 122.5,
    growthRate: 5.8,
    trendData: prices,
    distribution: [
      { range: '0-50元', count: 120, percentage: 15 },
      { range: '50-100元', count: 280, percentage: 35 },
      { range: '100-200元', count: 320, percentage: 40 },
      { range: '200元以上', count: 80, percentage: 10 }
    ]
  };
};
