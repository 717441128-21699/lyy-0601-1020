import React, { useState } from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import { getStaffById, getAttendanceRecords, getStaffTaskStats } from '@/data/staff';
import { getStatusText, getStatusColor } from '@/utils';
import { StaffTaskStats } from '@/types/staff';

const StaffDetailPage: React.FC = () => {
  const router = useRouter();
  const staffId = router.params.id || '1';

  const [activeTab, setActiveTab] = useState('info');

  const staff = getStaffById(staffId);
  const attendanceRecords = getAttendanceRecords(staffId);
  const taskStats = getStaffTaskStats(staffId) as StaffTaskStats | undefined;

  if (!staff) {
    return (
      <View className={styles.pageContainer}>
        <View className={styles.emptyState}>员工不存在</View>
      </View>
    );
  }

  const handleCall = () => {
    console.log('[StaffDetail] 拨打电话:', staff.phone);
    Taro.makePhoneCall({
      phoneNumber: staff.phone
    });
  };

  const handleMessage = () => {
    console.log('[StaffDetail] 发送消息:', staff.id);
    Taro.showToast({ title: '消息功能开发中', icon: 'none' });
  };

  const tabs = [
    { key: 'info', name: '基本信息' },
    { key: 'attendance', name: '考勤记录' },
    { key: 'task', name: '任务记录' }
  ];

  const getTodaySchedule = () => {
    if (staff.checkInTime && staff.checkOutTime) {
      return `${staff.checkInTime} - ${staff.checkOutTime}`;
    }
    if (staff.status === 'leave') return '今日请假';
    if (staff.status === 'absent') return '今日缺勤';
    if (staff.status === 'off_duty') return '今日休息';
    return '待排班';
  };

  const getTodayAttendance = () => {
    const todayRecord = attendanceRecords.find(r => r.date === '2026-06-10');
    if (staff.status === 'off_duty') return '今日休息';
    if (staff.status === 'leave') return '今日请假';
    if (staff.status === 'absent') return '今日缺勤';
    if (todayRecord) {
      if (todayRecord.status === 'leave') return '今日请假';
      if (todayRecord.status === 'absent') return '今日缺勤';
      return `${todayRecord.checkIn || '--:--'} / ${todayRecord.checkOut || '--:--'}`;
    }
    return staff.checkInTime ? `${staff.checkInTime} / ${staff.checkOutTime}` : '--:-- / --:--';
  };

  const getMonthlyAttendance = () => {
    const normalDays = attendanceRecords.filter(r => r.status === 'normal').length;
    const lateDays = attendanceRecords.filter(r => r.status === 'late').length;
    const earlyDays = attendanceRecords.filter(r => r.status === 'early_leave').length;
    return `出勤${normalDays}天 迟到${lateDays}次 早退${earlyDays}次`;
  };

  return (
    <View className={styles.pageContainer}>
      {/* 员工头部信息 */}
      <View className={styles.staffHeader}>
        <View className={styles.staffMain}>
          <Image
            className={styles.staffAvatar}
            src={staff.avatar}
            mode="aspectFill"
          />
          <View className={styles.staffInfo}>
            <Text className={styles.staffName}>{staff.name}</Text>
            <Text className={styles.staffRole}>{staff.position} · {staff.department}</Text>
            <Text
              className={styles.staffStatus}
              style={{
                backgroundColor: getStatusColor(staff.status) + '20',
                color: getStatusColor(staff.status)
              }}
            >
              {getStatusText(staff.status)}
            </Text>
          </View>
        </View>

        <View className={styles.staffStats}>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{taskStats?.completionRate || 0}%</Text>
            <Text className={styles.statLabel}>任务完成率</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{taskStats?.totalTasks || 0}</Text>
            <Text className={styles.statLabel}>总任务数</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{taskStats?.onTimeRate || 0}%</Text>
            <Text className={styles.statLabel}>按时完成率</Text>
          </View>
        </View>

        <View className={styles.actionRow}>
          <View
            className={`${styles.actionBtn} ${styles.secondary}`}
            onClick={handleMessage}
          >
            发消息
          </View>
          <View
            className={`${styles.actionBtn} ${styles.primary}`}
            onClick={handleCall}
          >
            拨打电话
          </View>
        </View>
      </View>

      {/* Tab切换 */}
      <View className={styles.sectionCard}>
        <View className={styles.sectionTitle}>
          {tabs.find(t => t.key === activeTab)?.name}
        </View>
        <View className={styles.subTabs} style={{ display: 'flex', gap: '16rpx', marginBottom: '32rpx' }}>
          {tabs.map(tab => (
            <View
              key={tab.key}
              className={styles.subTab}
              style={{
                padding: '12rpx 32rpx',
                borderRadius: '32rpx',
                fontSize: '28rpx',
                color: activeTab === tab.key ? '#fff' : '#86909C',
                background: activeTab === tab.key ? 'linear-gradient(135deg, #165DFF 0%, #4080FF 100%)' : '#F2F3F5',
                fontWeight: activeTab === tab.key ? 600 : 400
              }}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.name}
            </View>
          ))}
        </View>

        {/* 基本信息 */}
        {activeTab === 'info' && (
          <View className={styles.infoList}>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>工号</Text>
              <Text className={styles.infoValue}>{staff.employeeNo}</Text>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>岗位</Text>
              <Text className={styles.infoValue}>{staff.position}</Text>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>手机号</Text>
              <Text className={styles.infoValue}>{staff.phone}</Text>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>入职日期</Text>
              <Text className={styles.infoValue}>{staff.joinDate}</Text>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>所属门店</Text>
              <Text className={styles.infoValue}>{staff.store}</Text>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>今日排班</Text>
              <Text className={styles.infoValue}>{getTodaySchedule()}</Text>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>今日考勤</Text>
              <Text className={styles.infoValue}>{getTodayAttendance()}</Text>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>本月考勤</Text>
              <Text className={styles.infoValue}>{getMonthlyAttendance()}</Text>
            </View>
          </View>
        )}

        {/* 考勤记录 */}
        {activeTab === 'attendance' && (
          <View>
            {attendanceRecords.length === 0 ? (
              <View className={styles.emptyState}>暂无考勤记录</View>
            ) : (
              attendanceRecords.map(record => (
                <View key={record.id} className={styles.attendanceRecord}>
                  <View className={styles.attendanceDate}>
                    <Text className={styles.dateDay}>{record.date.split('-')[2]}</Text>
                    <Text className={styles.dateText}>
                      {record.date.split('-').slice(1).join('/')}
                    </Text>
                  </View>
                  <View className={styles.attendanceInfo}>
                    <View className={styles.attendanceTimes}>
                      <Text className={styles.timeItem}>
                        上班: <Text className={styles.timeValue}>{record.checkIn || '--:--'}</Text>
                      </Text>
                      <Text className={styles.timeItem}>
                        下班: <Text className={styles.timeValue}>{record.checkOut || '--:--'}</Text>
                      </Text>
                    </View>
                    <View>
                      <Text
                        className={styles.attendanceStatus}
                        style={{
                          backgroundColor: getStatusColor(record.status) + '20',
                          color: getStatusColor(record.status)
                        }}
                      >
                        {getStatusText(record.status)}
                      </Text>
                    </View>
                  </View>
                </View>
              ))
            )}
          </View>
        )}

        {/* 任务记录 */}
        {activeTab === 'task' && (
          <View>
            {!taskStats?.recentTasks || taskStats.recentTasks.length === 0 ? (
              <View className={styles.emptyState}>暂无任务记录</View>
            ) : (
              <View className={styles.taskList}>
                {taskStats.recentTasks.map(task => (
                  <View key={task.taskId} className={styles.taskItem}>
                    <View>
                      <Text className={styles.taskName}>{task.taskName}</Text>
                      <Text className={styles.taskDate}>{task.completeDate}</Text>
                    </View>
                    <Text
                      className={styles.taskStatus}
                      style={{
                        backgroundColor: task.status === 'completed'
                          ? 'rgba(0, 180, 42, 0.1)'
                          : 'rgba(245, 63, 63, 0.1)',
                        color: task.status === 'completed' ? '#00B42A' : '#F53F3F'
                      }}
                    >
                      {task.status === 'completed' ? '已完成' : '超时'}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
      </View>
    </View>
  );
};

export default StaffDetailPage;
