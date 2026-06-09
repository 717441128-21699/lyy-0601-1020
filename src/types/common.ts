export interface BaseResponse<T> {
  code: number;
  message: string;
  data: T;
}

export interface PaginationParams {
  page: number;
  pageSize: number;
}

export interface PaginationResponse<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}

export type TimeRange = 'day' | 'week' | 'month';

export interface NotificationItem {
  id: string;
  title: string;
  content: string;
  type: 'system' | 'notice' | 'warning';
  time: string;
  read: boolean;
}
