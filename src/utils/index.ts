export const formatMoney = (amount: number): string => {
  return amount.toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
};

export const formatNumber = (num: number): string => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + 'w';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k';
  }
  return num.toString();
};

export const formatPercent = (value: number): string => {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
};

export const getStatusText = (status: string): string => {
  const statusMap: Record<string, string> = {
    pending: '待处理',
    in_progress: '进行中',
    completed: '已完成',
    rejected: '已拒绝',
    approved: '已批准',
    normal: '正常',
    late: '迟到',
    early_leave: '早退',
    absent: '缺勤',
    leave: '请假',
    on_duty: '在岗',
    off_duty: '离岗',
    low_stock: '库存不足',
    out_of_stock: '缺货'
  };
  return statusMap[status] || status;
};

export const getStatusColor = (status: string): string => {
  const colorMap: Record<string, string> = {
    pending: '#FF7D00',
    in_progress: '#165DFF',
    completed: '#00B42A',
    rejected: '#F53F3F',
    approved: '#00B42A',
    normal: '#00B42A',
    late: '#FF7D00',
    early_leave: '#FF7D00',
    absent: '#F53F3F',
    leave: '#86909C',
    on_duty: '#00B42A',
    off_duty: '#86909C',
    low_stock: '#FF7D00',
    out_of_stock: '#F53F3F'
  };
  return colorMap[status] || '#86909C';
};

export const getPriorityText = (priority: string): string => {
  const priorityMap: Record<string, string> = {
    high: '高',
    medium: '中',
    low: '低'
  };
  return priorityMap[priority] || priority;
};

export const getPriorityColor = (priority: string): string => {
  const colorMap: Record<string, string> = {
    high: '#F53F3F',
    medium: '#FF7D00',
    low: '#86909C'
  };
  return colorMap[priority] || '#86909C';
};

export const getTimeRangeText = (range: string): string => {
  const map: Record<string, string> = {
    day: '今日',
    week: '本周',
    month: '本月'
  };
  return map[range] || range;
};

export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const debounce = <T extends (...args: any[]) => any>(
  fn: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timer: NodeJS.Timeout | null = null;
  return (...args: Parameters<T>) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

export const getStockStatusText = (status: string): string => {
  const statusMap: Record<string, string> = {
    normal: '库存充足',
    low_stock: '库存不足',
    out_of_stock: '缺货'
  };
  return statusMap[status] || status;
};

export const getStockStatusColor = (status: string): string => {
  const colorMap: Record<string, string> = {
    normal: '#00B42A',
    low_stock: '#FF7D00',
    out_of_stock: '#F53F3F'
  };
  return colorMap[status] || '#86909C';
};
