import React, { useState } from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import Taro, { useRouter, useDidShow } from '@tarojs/taro';
import styles from './index.module.scss';
import { getTransferRecordById, updateTransferStatus, refreshTransferRecords } from '@/data/product';
import { TransferRecord } from '@/types/product';
import { getStatusText, getStatusColor, formatMoney } from '@/utils';
import classnames from 'classnames';

const TransferDetailPage: React.FC = () => {
  const router = useRouter();
  const recordId = router.params.id || '';

  const [record, setRecord] = useState<TransferRecord | undefined>(getTransferRecordById(recordId));

  useDidShow(() => {
    refreshTransferRecords();
    const freshRecord = getTransferRecordById(recordId);
    if (freshRecord) {
      setRecord(freshRecord);
    }
  });

  if (!record) {
    return (
      <View className={styles.pageContainer}>
        <View className={styles.emptyState}>调拨记录不存在</View>
      </View>
    );
  }

  const totalQuantity = record.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;
  const totalAmount = record.items?.reduce((sum, item) => sum + item.price * item.quantity, 0) || 0;

  const handleApprove = () => {
    Taro.showModal({
      title: '确认审批',
      content: '确定要通过这个调拨申请吗？',
      success: (res) => {
        if (res.confirm) {
          const success = updateTransferStatus(recordId, 'approved', '店长', '同意调拨');
          if (success) {
            refreshTransferRecords();
            const freshRecord = getTransferRecordById(recordId);
            if (freshRecord) {
              setRecord(freshRecord);
            }
            Taro.showToast({ title: '审批通过', icon: 'success' });
            setTimeout(() => {
              Taro.navigateBack();
            }, 1000);
          } else {
            Taro.showToast({ title: '审批失败', icon: 'none' });
          }
        }
      }
    });
  };

  const handleReject = () => {
    Taro.showModal({
      title: '确认驳回',
      content: '确定要驳回这个调拨申请吗？',
      success: (res) => {
        if (res.confirm) {
          const success = updateTransferStatus(recordId, 'rejected', '店长', '库存不足，无法调拨');
          if (success) {
            refreshTransferRecords();
            const freshRecord = getTransferRecordById(recordId);
            if (freshRecord) {
              setRecord(freshRecord);
            }
            Taro.showToast({ title: '已驳回', icon: 'none' });
            setTimeout(() => {
              Taro.navigateBack();
            }, 1000);
          } else {
            Taro.showToast({ title: '操作失败', icon: 'none' });
          }
        }
      }
    });
  };

  const getTimelineStatus = (index: number) => {
    if (index < (record.operationLogs?.length || 0) - 1) return 'done';
    if (index === (record.operationLogs?.length || 0) - 1) return 'current';
    return 'pending';
  };

  return (
    <View className={styles.pageContainer}>
      {/* 头部状态 */}
      <View className={styles.header}>
        <View className={styles.headerContent}>
          <Text className={styles.headerTitle}>调拨详情</Text>
          <View
            className={styles.statusBadge}
            style={{
              backgroundColor: getStatusColor(record.status) + '20',
              color: getStatusColor(record.status)
            }}
          >
            {getStatusText(record.status)}
          </View>
        </View>
        <View className={styles.routeInfo}>
          <Text className={styles.storeName}>{record.fromStore}</Text>
          <View className={styles.arrow}>
            <Text className={styles.arrowIcon}>→</Text>
          </View>
          <Text className={styles.storeName}>{record.toStore}</Text>
        </View>
        <Text className={styles.recordId}>单号: {record.id}</Text>
      </View>

      <ScrollView className={styles.content}>
        {/* 基本信息 */}
        <View className={styles.sectionCard}>
          <Text className={styles.sectionTitle}>基本信息</Text>
          <View className={styles.infoList}>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>申请门店</Text>
              <Text className={styles.infoValue}>{record.fromStore}</Text>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>目标门店</Text>
              <Text className={styles.infoValue}>{record.toStore}</Text>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>申请人</Text>
              <Text className={styles.infoValue}>{record.applicant}</Text>
            </View>
            <View className={styles.infoItem}>
              <Text className={styles.infoLabel}>申请时间</Text>
              <Text className={styles.infoValue}>{record.applyTime}</Text>
            </View>
            {record.approver && (
              <View className={styles.infoItem}>
                <Text className={styles.infoLabel}>审批人</Text>
                <Text className={styles.infoValue}>{record.approver}</Text>
              </View>
            )}
            {record.approveTime && (
              <View className={styles.infoItem}>
                <Text className={styles.infoLabel}>审批时间</Text>
                <Text className={styles.infoValue}>{record.approveTime}</Text>
              </View>
            )}
            {record.completeTime && (
              <View className={styles.infoItem}>
                <Text className={styles.infoLabel}>完成时间</Text>
                <Text className={styles.infoValue}>{record.completeTime}</Text>
              </View>
            )}
            {record.remark && (
              <View className={styles.infoItem}>
                <Text className={styles.infoLabel}>备注</Text>
                <Text className={styles.infoValue}>{record.remark}</Text>
              </View>
            )}
          </View>
        </View>

        {/* 商品清单 */}
        <View className={styles.sectionCard}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>商品清单</Text>
            <Text className={styles.sectionSubtitle}>
              共{record.items?.length || 0}种商品 · {totalQuantity}件
            </Text>
          </View>
          <View className={styles.productList}>
            {record.items?.map((item, index) => (
              <View key={index} className={styles.productItem}>
                <Image
                  className={styles.productImage}
                  src={item.productImage}
                  mode="aspectFill"
                />
                <View className={styles.productInfo}>
                  <Text className={styles.productName}>{item.productName}</Text>
                  <Text className={styles.productPrice}>¥{formatMoney(item.price)}/件</Text>
                </View>
                <View className={styles.productRight}>
                  <Text className={styles.productQuantity}>×{item.quantity}</Text>
                  <Text className={styles.productSubtotal}>¥{formatMoney(item.price * item.quantity)}</Text>
                </View>
              </View>
            ))}
          </View>
          <View className={styles.totalRow}>
            <Text className={styles.totalLabel}>合计金额</Text>
            <Text className={styles.totalValue}>¥{formatMoney(totalAmount)}</Text>
          </View>
        </View>

        {/* 时间线 */}
        <View className={styles.sectionCard}>
          <Text className={styles.sectionTitle}>处理进度</Text>
          <View className={styles.timeline}>
            {record.operationLogs?.map((log, index) => {
              const timelineStatus = getTimelineStatus(index);
              return (
                <View key={log.id} className={styles.timelineItem}>
                  <View
                    className={classnames(
                      styles.timelineDot,
                      timelineStatus === 'done' && styles.done,
                      timelineStatus === 'current' && styles.current,
                      timelineStatus === 'pending' && styles.pending
                    )}
                  />
                  {index < (record.operationLogs?.length || 0) - 1 && (
                    <View
                      className={classnames(
                        styles.timelineLine,
                        timelineStatus === 'done' && styles.done
                      )}
                    />
                  )}
                  <View className={styles.timelineContent}>
                    <View className={styles.timelineHeader}>
                      <Text className={styles.timelineAction}>{log.action}</Text>
                      <Text className={styles.timelineTime}>{log.time}</Text>
                    </View>
                    <Text className={styles.timelineOperator}>操作人: {log.operatorName}</Text>
                    {log.remark && (
                      <Text className={styles.timelineRemark}>{log.remark}</Text>
                    )}
                  </View>
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* 底部操作栏 */}
      {record.status === 'pending' && (
        <View className={styles.actionBar}>
          <View className={classnames(styles.actionBtn, styles.reject)} onClick={handleReject}>
            驳回
          </View>
          <View className={classnames(styles.actionBtn, styles.approve)} onClick={handleApprove}>
            通过
          </View>
        </View>
      )}
    </View>
  );
};

export default TransferDetailPage;
