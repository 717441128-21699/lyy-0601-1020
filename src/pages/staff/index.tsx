import React, { useState } from 'react';
import { View, Text, ScrollView, Image } from '@tarojs/components';
import Taro, { usePullDownRefresh } from '@tarojs/taro';
import styles from './index.module.scss';
import { getStaffList, getShiftChanges, getStaffTaskStats } from '@/data/staff';
import { getStatusText, getStatusColor, formatPercent } from '@/utils';
import { Staff, ShiftChange, StaffTaskStats } from '@/types/staff';
import classnames from 'classnames';

const StaffPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('attendance');
  const [staffList] = useState<Staff[]>(getStaffList());
  const [shiftChanges] = useState<ShiftChange[]>(getShiftChanges());
  const [taskStats] = useState<StaffTaskStats[]>(getStaffTaskStats());

  usePullDownRefresh(() => {
    setTimeout(() => {
      Taro.stopPullDownRefresh();
    }, 1000);
  });

  const tabs = [
    { key: 'attendance', name: '考勤' },
    { key: 'shift', name: '调班' },
    { key: 'task', name: '任务统计' }
  ];

  const stats = {
    total: staffList.length,
    onDuty: staffList.filter(s => s.status === 'on_duty').length,
    leave: staffList.filter(s => s.status === 'leave').length,
    absent: staffList.filter(s => s.status === 'absent').length
  };

  const handleStaffClick = (staff: Staff) => {
    console.log('[Staff] 点击员工:', staff.id);
    Taro.navigateTo({
      url: `/pages/staff-detail/index?id=${staff.id}`
    });
  };

  const handleShiftApprove = (shift: ShiftChange, approved: boolean) => {
    console.log('[Staff] 调班审批:', shift.id, approved);
    Taro.showToast({
      title: approved ? '已批准' : '已拒绝',
      icon: 'success'
    });
  };

  const getRateColor = (rate: number) => {
    if (rate >= 90) return '#00B42A';
    if (rate >= 70) return '#FF7D00';
    return '#F53F3F';
  };

  const getShiftTypeLabel = (type: string) => {
    const map: Record<string, string> = {
      pending: '待审批',
      approved: '已批准',
      rejected: '已拒绝'
    };
    return map[type] || type;
  };

  return (
    <ScrollView scrollY className={styles.pageContainer} refresherEnabled>
      {/* 统计卡片 */}
      <View className={styles.statsRow}>
        <View className={styles.statCard}>
          <Text className={styles.statValue} style={{ color: '#165DFF' }}>{stats.total}</Text>
          <Text className={styles.statLabel}>总人数</Text>
        </View>
        <View className={styles.statCard}>
          <Text className={styles.statValue} style={{ color: '#00B42A' }}>{stats.onDuty}</Text>
          <Text className={styles.statLabel}>在岗</Text>
        </View>
        <View className={styles.statCard}>
          <Text className={styles.statValue} style={{ color: '#86909C' }}>{stats.leave}</Text>
          <Text className={styles.statLabel}>请假</Text>
        </View>
        <View className={styles.statCard}>
          <Text className={styles.statValue} style={{ color: '#F53F3F' }}>{stats.absent}</Text>
          <Text className={styles.statLabel}>缺勤</Text>
        </View>
      </View>

      {/* Tab切换 */}
      <View className={styles.tabBar}>
        {tabs.map(tab => (
          <View
            key={tab.key}
            className={classnames(styles.tabItem, activeTab === tab.key && styles.active)}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.name}
          </View>
        ))}
      </View>

      {/* 考勤列表 */}
      {activeTab === 'attendance' && (
        <View className={styles.attendanceSection}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>今日考勤</Text>
          </View>
          <View className={styles.attendanceList}>
            {staffList.map(staff => (
              <View
                key={staff.id}
                className={styles.attendanceItem}
                onClick={() => handleStaffClick(staff)}
              >
                <View className={styles.staffAvatar}>
                  <Image
                    src={staff.avatar}
                    mode="aspectFill"
                    style={{ width: '100%', height: '100%', borderRadius: '50%' }}
                  />
                  <View
                    className={styles.statusDot}
                    style={{ backgroundColor: getStatusColor(staff.status) }}
                  />
                </View>
                <View className={styles.staffInfo}>
                  <View className={styles.staffNameRow}>
                    <Text className={styles.staffName}>{staff.name}</Text>
                    <View className={styles.positionTag}>{staff.position}</View>
                  </View>
                  <View className={styles.staffMeta}>
                    <Text>📍 {staff.department}</Text>
                    <Text>🏷️ {staff.employeeNo}</Text>
                  </View>
                </View>
                <View className={styles.checkTime}>
                  {staff.checkInTime && (
                    <>
                      <View>
                        <Text className={styles.checkLabel}>上班</Text>
                        <Text className={styles.checkValue}>{staff.checkInTime}</Text>
                      </View>
                      {staff.checkOutTime && (
                        <View style={{ marginTop: 8 }}>
                          <Text className={styles.checkLabel}>下班</Text>
                          <Text className={styles.checkValue}>{staff.checkOutTime}</Text>
                        </View>
                      )}
                    </>
                  )}
                  {!staff.checkInTime && (
                    <View
                      className={styles.checkValue}
                      style={{ color: getStatusColor(staff.status) }}
                    >
                      {getStatusText(staff.status)}
                    </View>
                  )}
                </View>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* 调班列表 */}
      {activeTab === 'shift' && (
        <View className={styles.shiftSection}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>调班申请</Text>
          </View>
          <View className={styles.shiftList}>
            {shiftChanges.map(shift => (
              <View key={shift.id} className={styles.shiftCard}>
                <View className={styles.shiftHeader}>
                  <Text className={styles.applicant}>{shift.applicantName}</Text>
                  <View
                    className={styles.shiftStatus}
                    style={{
                      backgroundColor: `${getStatusColor(shift.status)}15`,
                      color: getStatusColor(shift.status)
                    }}
                  >
                    {getShiftTypeLabel(shift.status)}
                  </View>
                </View>
                <Text className={styles.shiftContent}>
                  {shift.originalShift} → {shift.targetShift}
                </Text>
                <Text className={styles.shiftReason}>原因: {shift.reason}</Text>
                <View style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text className={styles.shiftTime}>申请时间: {shift.applyTime}</Text>
                  {shift.status === 'pending' && (
                    <View style={{ display: 'flex', gap: 16 }}>
                      <View
                        onClick={() => handleShiftApprove(shift, false)}
                        style={{
                          padding: '8rpx 24rpx',
                          borderRadius: '32rpx',
                          backgroundColor: '#FFECE8',
                          color: '#F53F3F',
                          fontSize: '24rpx'
                        }}
                      >
                        拒绝
                      </View>
                      <View
                        onClick={() => handleShiftApprove(shift, true)}
                        style={{
                          padding: '8rpx 24rpx',
                          borderRadius: '32rpx',
                          backgroundColor: '#E8FFEA',
                          color: '#00B42A',
                          fontSize: '24rpx'
                        }}
                      >
                        批准
                      </View>
                    </View>
                  )}
                </View>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* 任务统计 */}
      {activeTab === 'task' && (
        <View className={styles.taskStatsSection}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>任务完成统计</Text>
          </View>
          <View className={styles.taskStatsList}>
            {taskStats.map(stat => (
              <View key={stat.staffId} className={styles.taskStatItem}>
                <View className={styles.taskStatInfo}>
                  <Text className={styles.taskStatName}>{stat.staffName}</Text>
                </View>
                <View className={styles.taskStatNumbers}>
                  <View className={styles.statNumber}>
                    <Text className={styles.statNumberValue}>{stat.completedTasks}</Text>
                    <Text className={styles.statNumberLabel}>已完成</Text>
                  </View>
                  <View className={styles.statNumber}>
                    <Text className={styles.statNumberValue} style={{ color: '#FF7D00' }}>
                      {stat.pendingTasks}
                    </Text>
                    <Text className={styles.statNumberLabel}>待处理</Text>
                  </View>
                  <View className={styles.completionRate}>
                    <Text
                      className={styles.rateValue}
                      style={{ color: getRateColor(stat.completionRate) }}
                    >
                      {stat.completionRate}%
                    </Text>
                    <Text className={styles.rateLabel}>完成率</Text>
                    <View className={styles.rateBar}>
                      <View
                        className={styles.rateFill}
                        style={{
                          width: `${stat.completionRate}%`,
                          backgroundColor: getRateColor(stat.completionRate)
                        }}
                      />
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>
      )}
    </ScrollView>
  );
};

export default StaffPage;
