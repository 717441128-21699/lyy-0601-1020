import React, { useState, useEffect } from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro, { useRouter, useDidShow } from '@tarojs/taro';
import styles from './index.module.scss';
import { getTaskById, getTaskTypes, updateTaskStatus, updateTaskChecklist, addTaskOperationLog, updateTaskImages } from '@/data/task';
import { getStaffById } from '@/data/staff';
import { updateProductTaskProgress, addRestockRecordToProduct, getProductById } from '@/data/product';
import { getStatusText, getStatusColor, getPriorityText, getPriorityColor } from '@/utils';
import classnames from 'classnames';
import { TaskOperationLog } from '@/types/task';

const TaskDetailPage: React.FC = () => {
  const router = useRouter();
  const taskId = router.params.id || '1';

  const [task, setTask] = useState(getTaskById(taskId));
  const taskTypes = getTaskTypes();
  const assignee = task?.assigneeId ? getStaffById(task.assigneeId) : null;

  const [checklist, setChecklist] = useState(task?.checklist || []);
  const [currentStatus, setCurrentStatus] = useState(task?.status || 'pending');
  const [operationLogs, setOperationLogs] = useState<TaskOperationLog[]>(task?.operationLogs || []);
  const [images, setImages] = useState<string[]>(task?.images || []);

  useDidShow(() => {
    const freshTask = getTaskById(taskId);
    if (freshTask) {
      setTask(freshTask);
      setChecklist(freshTask.checklist || []);
      setCurrentStatus(freshTask.status);
      setOperationLogs(freshTask.operationLogs || []);
      setImages(freshTask.images || []);
    }
  });

  if (!task) {
    return (
      <View className={styles.pageContainer}>
        <View className={styles.emptyState}>任务不存在</View>
      </View>
    );
  }

  const taskType = taskTypes.find(t => t.key === task.type);
  const completedCount = checklist.filter(c => c.checked).length;
  const progress = checklist.length > 0 ? Math.round((completedCount / checklist.length) * 100) : 0;

  const handleCheckItem = (index: number) => {
    if (currentStatus === 'completed') {
      Taro.showToast({ title: '任务已完成，无法修改', icon: 'none' });
      return;
    }

    const newChecklist = [...checklist];
    newChecklist[index] = { ...newChecklist[index], checked: !newChecklist[index].checked };
    setChecklist(newChecklist);
    
    updateTaskChecklist(taskId, newChecklist);
    
    const newCompletedCount = newChecklist.filter(c => c.checked).length;
    const newProgress = newChecklist.length > 0 ? Math.round((newCompletedCount / newChecklist.length) * 100) : 0;
    
    if (task?.productLink) {
      updateProductTaskProgress(task.productLink.productId, taskId, newProgress, currentStatus);
    }
    
    const newLog: TaskOperationLog = {
      id: Date.now().toString(),
      action: newChecklist[index].checked ? '完成检查项' : '取消检查项',
      time: new Date().toLocaleString('zh-CN'),
      operatorName: '当前用户',
      operatorAvatar: 'https://picsum.photos/id/64/100/100',
      status: currentStatus,
      remark: newChecklist[index].content
    };
    addTaskOperationLog(taskId, newLog);
    setOperationLogs(prev => [newLog, ...prev]);
  };

  const handleCompleteTask = () => {
    const allChecked = checklist.every(c => c.checked);
    if (!allChecked) {
      Taro.showModal({
        title: '提示',
        content: '还有检查项未完成，确定要提交任务吗？',
        success: (res) => {
          if (res.confirm) {
            submitTask();
          }
        }
      });
      return;
    }
    submitTask();
  };

  const submitTask = () => {
    console.log('[TaskDetail] 提交任务完成:', taskId);
    
    updateTaskStatus(taskId, 'completed');
    setCurrentStatus('completed');
    
    if (task?.productLink) {
      updateProductTaskProgress(task.productLink.productId, taskId, 100, 'completed');
      
      if (task.type === 'restock' || task.type === 'display_inspection') {
        const product = getProductById(task.productLink.productId);
        if (product) {
          const suggestedQty = task.productLink.suggestedQuantity || 10;
          const newStock = Math.min(
            product.maxStock,
            product.stock + (task.type === 'restock' ? suggestedQty : 0)
          );
          
          addRestockRecordToProduct(task.productLink.productId, {
            taskId: taskId,
            type: task.type as 'restock' | 'display_inspection',
            oldStock: product.stock,
            newStock: newStock,
            operator: '当前用户',
            remark: task.type === 'restock' ? `补货${suggestedQty}件，库存已更新` : '陈列巡检完成'
          });
        }
      }
    }
    
    const newLog: TaskOperationLog = {
      id: Date.now().toString(),
      action: '提交完成',
      time: new Date().toLocaleString('zh-CN'),
      operatorName: '当前用户',
      operatorAvatar: 'https://picsum.photos/id/64/100/100',
      status: 'completed',
      remark: task?.productLink
        ? `任务已完成提交${task.type === 'restock' ? '，库存已更新' : ''}`
        : '任务已完成提交'
    };
    addTaskOperationLog(taskId, newLog);
    setOperationLogs(prev => [newLog, ...prev]);

    Taro.showModal({
      title: '提交成功',
      content: task?.productLink && task.type === 'restock'
        ? '任务已完成提交，库存已更新'
        : '任务已完成提交',
      showCancel: false,
      success: () => {
        setTimeout(() => {
          Taro.navigateBack();
        }, 1500);
      }
    });
  };

  const handleTransferTask = () => {
    const staffList = ['张三', '李四', '王五', '孙七', '周八'];
    Taro.showActionSheet({
      itemList: staffList,
      success: (res) => {
        console.log('[TaskDetail] 转办任务给:', staffList[res.tapIndex]);
        
        const newLog: TaskOperationLog = {
          id: Date.now().toString(),
          action: '转办任务',
          time: new Date().toLocaleString('zh-CN'),
          operatorName: '当前用户',
          operatorAvatar: 'https://picsum.photos/id/64/100/100',
          status: currentStatus,
          remark: `转办给 ${staffList[res.tapIndex]}`
        };
        addTaskOperationLog(taskId, newLog);
        setOperationLogs(prev => [newLog, ...prev]);
        
        Taro.showToast({ title: '转办成功', icon: 'success' });
      }
    });
  };

  const handleAddPhoto = () => {
    if (currentStatus === 'completed') {
      Taro.showToast({ title: '任务已完成，无法上传', icon: 'none' });
      return;
    }
    
    Taro.chooseImage({
      count: 9 - images.length,
      success: (res) => {
        console.log('[TaskDetail] 添加照片:', res.tempFilePaths);
        const newImages = [...images, ...res.tempFilePaths];
        setImages(newImages);
        
        updateTaskImages(taskId, newImages);
        
        const newLog: TaskOperationLog = {
          id: Date.now().toString(),
          action: '上传照片',
          time: new Date().toLocaleString('zh-CN'),
          operatorName: '当前用户',
          operatorAvatar: 'https://picsum.photos/id/64/100/100',
          status: currentStatus,
          remark: `上传了 ${res.tempFilePaths.length} 张照片`
        };
        addTaskOperationLog(taskId, newLog);
        setOperationLogs(prev => [newLog, ...prev]);
        
        Taro.showToast({ title: '照片已添加', icon: 'success' });
      }
    });
  };

  return (
    <View className={styles.pageContainer}>
      {/* 任务头部 */}
      <View className={styles.taskHeader}>
        <Text className={styles.taskTitle}>{task.title}</Text>
        <View className={styles.taskMeta}>
          <Text className={styles.taskMetaItem}>
            任务编号: {task.id}
          </Text>
        </View>
        <View>
          <Text
            className={styles.taskStatusBadge}
            style={{
              backgroundColor: getStatusColor(currentStatus) + '40',
              color: getStatusColor(currentStatus)
            }}
          >
            {getStatusText(currentStatus)}
          </Text>
          <Text
            className={styles.priorityBadge}
            style={{
              backgroundColor: getPriorityColor(task.priority) + '40',
              color: getPriorityColor(task.priority)
            }}
          >
            {getPriorityText(task.priority)}
          </Text>
        </View>

        <View className={styles.taskStats}>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{completedCount}/{checklist.length}</Text>
            <Text className={styles.statLabel}>检查项</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{progress}%</Text>
            <Text className={styles.statLabel}>完成进度</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{task.deadline}</Text>
            <Text className={styles.statLabel}>截止时间</Text>
          </View>
        </View>
      </View>

      {/* 基本信息 */}
      <View className={styles.sectionCard}>
        <Text className={styles.sectionTitle}>基本信息</Text>
        <View className={styles.infoList}>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>任务类型</Text>
            <Text className={styles.infoValue}>
              {taskType ? taskType.name : task.type}
            </Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>负责人</Text>
            <View className={styles.infoValue}>
              {assignee ? (
                <View className={styles.assigneeInfo}>
                  <Image
                    className={styles.assigneeAvatar}
                    src={assignee.avatar}
                    mode="aspectFill"
                  />
                  <Text className={styles.assigneeName}>{assignee.name}</Text>
                </View>
              ) : (
                '未分配'
              )}
            </View>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>创建时间</Text>
            <Text className={styles.infoValue}>{task.createdAt}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>创建人</Text>
            <Text className={styles.infoValue}>{task.creator}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>任务描述</Text>
            <Text className={styles.infoValue} style={{ lineHeight: 1.6 }}>
              {task.description || '暂无描述'}
            </Text>
          </View>
        </View>
      </View>

      {/* 关联商品 */}
      {task.productLink && (
        <View className={styles.sectionCard}>
          <Text className={styles.sectionTitle}>关联商品</Text>
          <View
            className={styles.productLink}
            onClick={() => {
              Taro.navigateTo({
                url: `/pages/product-detail/index?id=${task.productLink!.productId}`
              });
            }}
          >
            <Image
              className={styles.productLinkImage}
              src={task.productLink.productImage}
              mode="aspectFill"
            />
            <View className={styles.productLinkInfo}>
              <Text className={styles.productLinkName}>{task.productLink.productName}</Text>
              <View className={styles.productLinkMeta}>
                <Text className={styles.productLinkMetaItem}>
                  当前库存: <Text style={{ color: task.productLink.currentStock < task.productLink.minStock ? '#F53F3F' : '#00B42A' }}>
                    {task.productLink.currentStock}
                  </Text>
                </Text>
                <Text className={styles.productLinkMetaItem}>
                  安全库存: {task.productLink.minStock}
                </Text>
                {task.productLink.suggestedQuantity && (
                  <Text className={styles.productLinkMetaItem}>
                    建议补货: {task.productLink.suggestedQuantity}
                  </Text>
                )}
              </View>
            </View>
            <Text className={styles.productLinkArrow}>›</Text>
          </View>
        </View>
      )}

      {/* 检查清单 */}
      {checklist.length > 0 && (
        <View className={styles.sectionCard}>
          <View style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24rpx' }}>
            <Text className={styles.sectionTitle} style={{ marginBottom: 0 }}>检查清单</Text>
            <Text style={{ fontSize: '28rpx', color: '#86909C' }}>
              {completedCount}/{checklist.length} 已完成
            </Text>
          </View>

          <View className={styles.progressBar}>
            <View className={styles.progressFill} style={{ width: `${progress}%` }} />
          </View>
          <Text className={styles.progressText}>完成进度 {progress}%</Text>

          <View className={styles.checklistSection}>
            {checklist.map((item, index) => (
              <View key={item.id} className={styles.checklistItem}>
                <View
                  className={classnames(styles.checklistCheckbox, item.checked && styles.checked)}
                  onClick={() => handleCheckItem(index)}
                >
                  {item.checked && <Text className={styles.checklistCheck}>✓</Text>}
                </View>
                <Text
                  className={classnames(styles.checklistContent, item.checked && styles.checked)}
                >
                  {item.content}
                </Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* 任务照片 */}
      {images.length > 0 && (
        <View className={styles.sectionCard}>
          <Text className={styles.sectionTitle}>任务照片</Text>
          <View className={styles.photoGrid}>
            {images.map((photo, index) => (
              <View key={index} className={styles.photoItem}>
                <Image
                  className={styles.photoImage}
                  src={photo}
                  mode="aspectFill"
                />
              </View>
            ))}
          </View>
        </View>
      )}

      {/* 操作记录 */}
      <View className={styles.sectionCard}>
        <Text className={styles.sectionTitle}>操作记录</Text>
        <View className={styles.timeline}>
          {operationLogs.length === 0 ? (
            <Text className={styles.emptyState}>暂无操作记录</Text>
          ) : (
            operationLogs.map((log, index, arr) => (
              <View key={log.id} className={styles.timelineItem}>
                <View
                  className={classnames(
                    styles.timelineDot,
                    log.status === 'completed' && styles.done,
                    log.status === 'in_progress' && styles.pending,
                    log.status === 'rejected' && styles.rejected
                  )}
                />
                {index < arr.length - 1 && <View className={styles.timelineLine} />}
                <View className={styles.timelineContent}>
                  <Text className={styles.timelineTitle}>{log.action}</Text>
                  <Text className={styles.timelineTime}>{log.time}</Text>
                  {log.remark && (
                    <Text className={styles.timelineRemark}>{log.remark}</Text>
                  )}
                  {log.operatorName && (
                    <View className={styles.timelineOperator}>
                      {log.operatorAvatar && (
                        <Image
                          className={styles.timelineAvatar}
                          src={log.operatorAvatar}
                          mode="aspectFill"
                        />
                      )}
                      <Text className={styles.timelineName}>{log.operatorName}</Text>
                    </View>
                  )}
                </View>
              </View>
            ))
          )}
        </View>
      </View>

      {/* 操作按钮 */}
      <View className={styles.submitBar}>
        <View
          className={`${styles.submitBtn} ${styles.secondary}`}
          onClick={handleAddPhoto}
        >
          上传照片
        </View>
        {currentStatus !== 'completed' && (
          <>
            <View
              className={`${styles.submitBtn} ${styles.secondary}`}
              onClick={handleTransferTask}
            >
              转办任务
            </View>
            <View
              className={`${styles.submitBtn} ${styles.success}`}
              onClick={handleCompleteTask}
            >
              提交完成
            </View>
          </>
        )}
        {currentStatus === 'completed' && (
          <View
            className={`${styles.submitBtn} ${styles.primary}`}
            onClick={() => Taro.navigateBack()}
          >
            返回
          </View>
        )}
      </View>
    </View>
  );
};

export default TaskDetailPage;
