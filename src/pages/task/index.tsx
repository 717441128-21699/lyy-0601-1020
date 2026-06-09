import React, { useState } from 'react';
import { View, Text, ScrollView, Button, Image } from '@tarojs/components';
import Taro, { usePullDownRefresh, useDidShow } from '@tarojs/taro';
import styles from './index.module.scss';
import { getTasks, getTaskTypes, refreshTasks } from '@/data/task';
import { getStatusText, getStatusColor, getPriorityText, getPriorityColor } from '@/utils';
import { Task } from '@/types/task';
import EmptyState from '@/components/EmptyState';
import classnames from 'classnames';

const TaskPage: React.FC = () => {
  const [activeType, setActiveType] = useState('all');
  const [activeStatus, setActiveStatus] = useState('all');
  const [tasks, setTasks] = useState<Task[]>(getTasks());

  useDidShow(() => {
    refreshTasks();
    setTasks(getTasks());
  });

  usePullDownRefresh(() => {
    refreshTasks();
    setTasks(getTasks());
    setTimeout(() => {
      Taro.stopPullDownRefresh();
    }, 800);
  });

  const taskTypes = [
    { key: 'all', name: '全部', color: '#165DFF', bgColor: '#E8F3FF' },
    ...getTaskTypes()
  ];

  const statusTabs = [
    { key: 'all', name: '全部' },
    { key: 'pending', name: '待处理' },
    { key: 'in_progress', name: '进行中' },
    { key: 'completed', name: '已完成' }
  ];

  const filteredTasks = tasks.filter(task => {
    const typeMatch = activeType === 'all' || task.type === activeType;
    const statusMatch = activeStatus === 'all' || task.status === activeStatus;
    return typeMatch && statusMatch;
  });

  const stats = {
    total: tasks.length,
    pending: tasks.filter(t => t.status === 'pending').length,
    inProgress: tasks.filter(t => t.status === 'in_progress').length,
    completed: tasks.filter(t => t.status === 'completed').length
  };

  const getTaskTypeIcon = (type: string) => {
    const iconMap: Record<string, string> = {
      display_inspection: '📋',
      hygiene_check: '🧹',
      cashier_handover: '💵',
      restock: '📦',
      other: '📝'
    };
    return iconMap[type] || '📋';
  };

  const handleCreateTask = () => {
    console.log('[Task] 创建任务');
    Taro.navigateTo({
      url: '/pages/create-task/index'
    });
  };

  const handleTaskClick = (task: Task) => {
    console.log('[Task] 点击任务:', task.id);
    Taro.navigateTo({
      url: `/pages/task-detail/index?id=${task.id}`
    });
  };

  const getTaskTypeInfo = (type: string) => {
    return taskTypes.find(t => t.key === type) || taskTypes[0];
  };

  return (
    <View className={styles.pageContainer}>
      <ScrollView scrollY refresherEnabled>
        {/* 统计卡片 */}
        <View className={styles.statsRow}>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{stats.total}</Text>
            <Text className={styles.statLabel}>全部任务</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue} style={{ color: '#FF7D00' }}>{stats.pending}</Text>
            <Text className={styles.statLabel}>待处理</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue} style={{ color: '#165DFF' }}>{stats.inProgress}</Text>
            <Text className={styles.statLabel}>进行中</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue} style={{ color: '#00B42A' }}>{stats.completed}</Text>
            <Text className={styles.statLabel}>已完成</Text>
          </View>
        </View>

        {/* 任务类型筛选 */}
        <ScrollView scrollX className={styles.typeTabs}>
          {taskTypes.map(type => (
            <View
              key={type.key}
              className={classnames(styles.typeTab, activeType === type.key && styles.active)}
              onClick={() => setActiveType(type.key)}
            >
              {getTaskTypeIcon(type.key)} {type.name}
            </View>
          ))}
        </ScrollView>

        {/* 状态筛选 */}
        <View className={styles.statusTabs}>
          {statusTabs.map(status => (
            <View
              key={status.key}
              className={classnames(styles.statusTab, activeStatus === status.key && styles.active)}
              onClick={() => setActiveStatus(status.key)}
            >
              {status.name}
            </View>
          ))}
        </View>

        {/* 任务列表 */}
        {filteredTasks.length > 0 ? (
          <View className={styles.taskList}>
            {filteredTasks.map(task => {
              const typeInfo = getTaskTypeInfo(task.type);
              const checklistProgress = task.checklist
                ? Math.round((task.checklist.filter(c => c.checked).length / task.checklist.length) * 100)
                : null;

              return (
                <View
                  key={task.id}
                  className={styles.taskCard}
                  onClick={() => handleTaskClick(task)}
                >
                  <View className={styles.taskHeader}>
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <View className={styles.taskType}>
                        <Text className={styles.typeIcon}>{getTaskTypeIcon(task.type)}</Text>
                        <View
                          className={styles.typeName}
                          style={{
                            backgroundColor: `${typeInfo.color}15`,
                            color: typeInfo.color
                          }}
                        >
                          {task.typeName}
                        </View>
                      </View>
                      <Text className={styles.taskTitle}>{task.title}</Text>
                    </View>
                    <View
                      className={styles.priorityTag}
                      style={{
                        backgroundColor: `${getPriorityColor(task.priority)}15`,
                        color: getPriorityColor(task.priority)
                      }}
                    >
                      {getPriorityText(task.priority)}优先级
                    </View>
                  </View>

                  <Text className={styles.taskDesc}>{task.description}</Text>

                  {task.productLink && (
                    <View className={styles.productLink}>
                      <Image
                        className={styles.productLinkImage}
                        src={task.productLink.productImage}
                        mode="aspectFill"
                      />
                      <View className={styles.productLinkInfo}>
                        <Text className={styles.productLinkName}>{task.productLink.productName}</Text>
                        <Text className={styles.productLinkStock}>
                          库存: {task.productLink.currentStock} / 安全: {task.productLink.minStock}
                        </Text>
                      </View>
                      <View className={styles.productLinkTag}>关联商品</View>
                    </View>
                  )}

                  {task.checklist && checklistProgress !== null && (
                    <View>
                      <View className={styles.checklistPreview}>
                        <Text>✅</Text>
                        <Text>
                          {task.checklist.filter(c => c.checked).length}/{task.checklist.length} 检查项
                        </Text>
                      </View>
                      <View className={styles.progressBar}>
                        <View
                          className={styles.progressFill}
                          style={{ width: `${checklistProgress}%` }}
                        />
                      </View>
                    </View>
                  )}

                  <View className={styles.taskMeta}>
                    <View className={styles.metaItem}>
                      <Text>⏰</Text>
                      <Text>截止: {task.deadline.split(' ')[0]}</Text>
                    </View>
                    <View className={styles.metaItem}>
                      <Text>👤</Text>
                      <Text>指派人: {task.creator}</Text>
                    </View>
                    <View className={styles.metaItem}>
                      <Text>📅</Text>
                      <Text>创建: {task.createdAt.split(' ')[0]}</Text>
                    </View>
                  </View>

                  <View className={styles.taskFooter}>
                    <View className={styles.assignee}>
                      <Image
                        className={styles.assigneeAvatar}
                        src={`https://picsum.photos/id/${64 + parseInt(task.assigneeId)}/100/100`}
                        mode="aspectFill"
                      />
                      <Text className={styles.assigneeName}>执行人: {task.assignee}</Text>
                    </View>
                    <View
                      className={styles.statusBadge}
                      style={{
                        backgroundColor: `${getStatusColor(task.status)}15`,
                        color: getStatusColor(task.status)
                      }}
                    >
                      {getStatusText(task.status)}
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        ) : (
          <EmptyState
            icon="📋"
            title="暂无任务"
            description="当前筛选条件下没有任务，请尝试其他筛选条件或创建新任务"
            actionText="创建任务"
            onAction={handleCreateTask}
          />
        )}
      </ScrollView>

      {/* 悬浮创建按钮 */}
      <View className={styles.fab} onClick={handleCreateTask}>
        <Text className={styles.fabIcon}>+</Text>
      </View>
    </View>
  );
};

export default TaskPage;
