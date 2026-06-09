export type TaskType = 'display_inspection' | 'hygiene_check' | 'cashier_handover' | 'other';

export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'rejected';

export type TaskPriority = 'high' | 'medium' | 'low';

export interface TaskOperationLog {
  id: string;
  action: string;
  time: string;
  operatorName: string;
  operatorAvatar?: string;
  status?: string;
  remark?: string;
}

export interface TaskProductLink {
  productId: string;
  productName: string;
  productImage: string;
  currentStock: number;
  minStock: number;
  suggestedQuantity?: number;
}

export interface Task {
  id: string;
  title: string;
  type: TaskType;
  typeName: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  assignee: string;
  assigneeId: string;
  creator: string;
  creatorId: string;
  createdAt: string;
  deadline: string;
  completedAt?: string;
  images?: string[];
  remark?: string;
  checklist?: TaskCheckItem[];
  operationLogs?: TaskOperationLog[];
  productLink?: TaskProductLink;
}

export interface TaskCheckItem {
  id: string;
  content: string;
  checked: boolean;
}

export interface CreateTaskParams {
  title: string;
  type: TaskType;
  description: string;
  priority: TaskPriority;
  assigneeId: string;
  deadline: string;
  assignee?: string;
  checklist?: TaskCheckItem[];
  images?: string[];
  productLink?: TaskProductLink;
}

export interface TaskTypeItem {
  key: TaskType;
  name: string;
  color: string;
  bgColor: string;
}
