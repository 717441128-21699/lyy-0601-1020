import React, { useState } from 'react';
import { View, Text, Input, Textarea, Image } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { getStaffList } from '@/data/staff';
import { getTaskTypes, createTask, getTaskCheckTemplate } from '@/data/task';
import classnames from 'classnames';

const CreateTaskPage: React.FC = () => {
  const [taskType, setTaskType] = useState('');
  const [taskName, setTaskName] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [deadline, setDeadline] = useState('');
  const [assignee, setAssignee] = useState('');
  const [checklist, setChecklist] = useState([
    { id: '1', content: '检查商品陈列是否整齐', checked: false },
    { id: '2', content: '检查价格标签是否正确', checked: false }
  ]);
  const [photos, setPhotos] = useState<string[]>([]);

  const taskTypes = getTaskTypes();
  const staffList = getStaffList();

  const handleTypeSelect = (type: string) => {
    setTaskType(type);
    const typeInfo = taskTypes.find(t => t.key === type);
    if (typeInfo) {
      setTaskName(typeInfo.name);
    }
    const template = getTaskCheckTemplate(type);
    if (template.length > 0) {
      setChecklist(template);
    }
  };

  const handlePrioritySelect = (level: 'high' | 'medium' | 'low') => {
    setPriority(level);
  };

  const handleDeadlineSelect = () => {
    const now = new Date();
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    const defaultDate = tomorrow.toISOString().slice(0, 10);

    Taro.showActionSheet({
      itemList: ['今天', '明天', '后天', '自定义'],
      success: (res) => {
        const dates = {
          0: now.toISOString().slice(0, 10),
          1: tomorrow.toISOString().slice(0, 10),
          2: new Date(now.getTime() + 48 * 60 * 60 * 1000).toISOString().slice(0, 10)
        };
        if (res.tapIndex < 3) {
          setDeadline(dates[res.tapIndex as keyof typeof dates]);
        } else {
          Taro.showToast({ title: '日期选择器开发中', icon: 'none' });
          setDeadline(defaultDate);
        }
      }
    });
  };

  const handleStaffSelect = (staffId: string) => {
    setAssignee(staffId === assignee ? '' : staffId);
  };

  const handleChecklistChange = (index: number, content: string) => {
    setChecklist(prev => {
      const newList = [...prev];
      newList[index] = { ...newList[index], content };
      return newList;
    });
  };

  const handleAddCheckItem = () => {
    setChecklist(prev => [
      ...prev,
      { id: Date.now().toString(), content: '', checked: false }
    ]);
  };

  const handleDeleteCheckItem = (index: number) => {
    if (checklist.length <= 1) {
      Taro.showToast({ title: '至少保留一项', icon: 'none' });
      return;
    }
    setChecklist(prev => prev.filter((_, i) => i !== index));
  };

  const handleAddPhoto = () => {
    if (photos.length >= 9) {
      Taro.showToast({ title: '最多上传9张图片', icon: 'none' });
      return;
    }

    Taro.chooseImage({
      count: 9 - photos.length,
      success: (res) => {
        setPhotos(prev => [...prev, ...res.tempFilePaths]);
      }
    });
  };

  const handleDeletePhoto = (index: number) => {
    setPhotos(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!taskType) {
      Taro.showToast({ title: '请选择任务类型', icon: 'none' });
      return;
    }
    if (!taskName.trim()) {
      Taro.showToast({ title: '请输入任务名称', icon: 'none' });
      return;
    }
    if (!deadline) {
      Taro.showToast({ title: '请选择截止时间', icon: 'none' });
      return;
    }
    if (!assignee) {
      Taro.showToast({ title: '请选择负责人', icon: 'none' });
      return;
    }

    const assigneeStaff = staffList.find(s => s.id === assignee);

    console.log('[CreateTask] 提交任务:', {
      taskType,
      taskName,
      description,
      priority,
      deadline,
      assignee,
      checklist,
      photos
    });

    const newTask = createTask({
      title: taskName,
      type: taskType,
      description: description || taskName,
      priority: priority,
      deadline: `${deadline} 23:59:59`,
      assigneeId: assignee,
      assignee: assigneeStaff?.name || '',
      checklist: checklist.map(c => ({ id: c.id, content: c.content, checked: false })),
      images: photos
    });

    console.log('[CreateTask] 新任务已创建:', newTask.id);

    Taro.showModal({
      title: '创建成功',
      content: '任务已创建并已通知负责人',
      showCancel: false,
      success: () => {
        Taro.navigateBack();
      }
    });
  };

  const handleReset = () => {
    setTaskType('');
    setTaskName('');
    setDescription('');
    setPriority('medium');
    setDeadline('');
    setAssignee('');
    setChecklist([]);
    setPhotos([]);
  };

  return (
    <View className={styles.pageContainer}>
      {/* 任务类型 */}
      <View className={styles.formSection}>
        <Text className={styles.sectionTitle}>
          <Text className={styles.formLabelRequired}>*</Text>任务类型
        </Text>
        <View className={styles.typeGrid}>
          {taskTypes.map(type => (
            <View
              key={type.key}
              className={classnames(styles.typeItem, taskType === type.key && styles.active)}
              onClick={() => handleTypeSelect(type.key)}
            >
              <View
                className={styles.typeIcon}
                style={{ backgroundColor: type.color + '20' }}
              >
                {type.icon}
              </View>
              <Text className={styles.typeText}>{type.name}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 基本信息 */}
      <View className={styles.formSection}>
        <Text className={styles.sectionTitle}>基本信息</Text>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>
            <Text className={styles.formLabelRequired}>*</Text>任务名称
          </Text>
          <Input
            className={styles.formInput}
            placeholder="请输入任务名称"
            value={taskName}
            onInput={e => setTaskName(e.detail.value)}
          />
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>任务描述</Text>
          <Textarea
            className={styles.formTextarea}
            placeholder="请输入任务描述和要求..."
            value={description}
            onInput={e => setDescription(e.detail.value)}
            maxlength={500}
            showConfirmBar={false}
          />
        </View>
      </View>

      {/* 优先级 */}
      <View className={styles.formSection}>
        <Text className={styles.sectionTitle}>
          <Text className={styles.formLabelRequired}>*</Text>优先级
        </Text>
        <View className={styles.priorityList}>
          <View
            className={classnames(styles.priorityItem, styles.high, priority === 'high' && styles.active)}
            onClick={() => handlePrioritySelect('high')}
          >
            <Text className={styles.priorityText}>高优先级</Text>
          </View>
          <View
            className={classnames(styles.priorityItem, styles.medium, priority === 'medium' && styles.active)}
            onClick={() => handlePrioritySelect('medium')}
          >
            <Text className={styles.priorityText}>中优先级</Text>
          </View>
          <View
            className={classnames(styles.priorityItem, styles.low, priority === 'low' && styles.active)}
            onClick={() => handlePrioritySelect('low')}
          >
            <Text className={styles.priorityText}>低优先级</Text>
          </View>
        </View>
      </View>

      {/* 时间与人员 */}
      <View className={styles.formSection}>
        <Text className={styles.sectionTitle}>时间与人员</Text>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>
            <Text className={styles.formLabelRequired}>*</Text>截止时间
          </Text>
          <View className={styles.formSelect} onClick={handleDeadlineSelect}>
            <Text style={{ color: deadline ? '#1d2129' : '#86909C' }}>
              {deadline || '请选择截止时间'}
            </Text>
            <Text className={styles.formSelectArrow}>›</Text>
          </View>
        </View>

        <View className={styles.formItem}>
          <Text className={styles.formLabel}>
            <Text className={styles.formLabelRequired}>*</Text>负责人
          </Text>
          <View className={styles.staffSelector}>
            {staffList.map(staff => (
              <View
                key={staff.id}
                className={classnames(styles.staffChip, assignee === staff.id && styles.active)}
                onClick={() => handleStaffSelect(staff.id)}
              >
                <Image
                  className={styles.staffAvatar}
                  src={staff.avatar}
                  mode="aspectFill"
                />
                <Text className={styles.staffName}>{staff.name}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* 检查清单 */}
      <View className={styles.formSection}>
        <Text className={styles.sectionTitle}>检查清单</Text>
        <View className={styles.checklistSection}>
          {checklist.map((item, index) => (
            <View key={item.id} className={styles.checklistItem}>
              <View
                className={classnames(styles.checklistCheckbox, item.checked && styles.checked)}
                onClick={() => {
                  setChecklist(prev => {
                    const newList = [...prev];
                    newList[index] = { ...newList[index], checked: !newList[index].checked };
                    return newList;
                  });
                }}
              >
                {item.checked && <Text className={styles.checklistCheck}>✓</Text>}
              </View>
              <Input
                className={styles.checklistInput}
                placeholder="请输入检查项"
                value={item.content}
                onInput={e => handleChecklistChange(index, e.detail.value)}
              />
              <View
                className={styles.checklistDelete}
                onClick={() => handleDeleteCheckItem(index)}
              >
                ×
              </View>
            </View>
          ))}
          <View className={styles.addCheckItem} onClick={handleAddCheckItem}>
            + 添加检查项
          </View>
        </View>
      </View>

      {/* 照片上传 */}
      <View className={styles.formSection}>
        <Text className={styles.sectionTitle}>照片凭证</Text>
        <View className={styles.photoGrid}>
          {photos.map((photo, index) => (
            <View key={index} className={styles.photoItem}>
              <Image className={styles.photoImage} src={photo} mode="aspectFill" />
              <View
                className={styles.photoDelete}
                onClick={() => handleDeletePhoto(index)}
              >
                ×
              </View>
            </View>
          ))}
          {photos.length < 9 && (
            <View className={styles.photoAdd} onClick={handleAddPhoto}>
              <Text className={styles.photoAddIcon}>+</Text>
              <Text className={styles.photoAddText}>添加照片</Text>
            </View>
          )}
        </View>
      </View>

      {/* 提交按钮 */}
      <View className={styles.submitBar}>
        <View
          className={`${styles.submitBtn} ${styles.secondary}`}
          onClick={handleReset}
        >
          重置
        </View>
        <View
          className={`${styles.submitBtn} ${styles.primary}`}
          onClick={handleSubmit}
        >
          创建任务
        </View>
      </View>
    </View>
  );
};

export default CreateTaskPage;
