import React, { useState } from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro, { useRouter, useDidShow } from '@tarojs/taro';
import styles from './index.module.scss';
import { getProductById, getPriceRecords, getRestockSuggestions, addLinkedTaskToProduct, refreshProducts } from '@/data/product';
import { RestockSuggestion, ProductTaskLink } from '@/types/product';
import { getStaffList } from '@/data/staff';
import { createTask, getTaskCheckTemplate } from '@/data/task';
import { TaskProductLink } from '@/types/task';
import { formatMoney, getStockStatusText, getStockStatusColor, getStatusText, getStatusColor } from '@/utils';

const ProductDetailPage: React.FC = () => {
  const router = useRouter();
  const productId = router.params.id || '1';

  const [product, setProduct] = useState(getProductById(productId));
  const priceRecords = getPriceRecords(productId);
  const restock = getRestockSuggestions(productId) as RestockSuggestion | undefined;

  useDidShow(() => {
    refreshProducts();
    const freshProduct = getProductById(productId);
    if (freshProduct) {
      setProduct(freshProduct);
    }
  });

  if (!product) {
    return (
      <View className={styles.pageContainer}>
        <View className={styles.emptyState}>商品不存在</View>
      </View>
    );
  }

  const handleRestock = () => {
    console.log('[ProductDetail] 生成任务:', productId);
    
    Taro.showActionSheet({
      itemList: ['生成补货任务', '生成陈列巡检任务', '取消'],
      success: (res) => {
        if (res.tapIndex === 2) return;
        
        const taskType = res.tapIndex === 0 ? 'restock' : 'display_inspection';
        const taskTypeName = res.tapIndex === 0 ? '补货任务' : '陈列巡检任务';
        
        const staffList = getStaffList();
        const defaultStaff = staffList.find(s => s.status === 'on_duty') || staffList[0];
        
        const productLink: TaskProductLink = {
          productId: product.id,
          productName: product.name,
          productImage: product.image,
          currentStock: product.stock,
          minStock: product.minStock,
          suggestedQuantity: restock?.suggestedQuantity || Math.max(10, product.minStock - product.stock)
        };
        
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const deadline = tomorrow.toISOString().slice(0, 10) + ' 23:59:59';
        
        const priority = product.status === 'out_of_stock' ? 'high' : product.status === 'low_stock' ? 'medium' : 'low';
        
        const checklist = getTaskCheckTemplate(taskType);
        
        const newTask = createTask({
          title: `${taskTypeName} - ${product.name}`,
          type: taskType as any,
          description: `${taskTypeName}：${product.name}，当前库存 ${product.stock}，安全库存 ${product.minStock}`,
          priority,
          deadline,
          assigneeId: defaultStaff.id,
          assignee: defaultStaff.name,
          checklist,
          productLink
        });
        
        console.log('[ProductDetail] 任务已创建:', newTask.id);

        const productTaskLink: ProductTaskLink = {
          taskId: newTask.id,
          taskType: taskType,
          taskName: newTask.title,
          taskStatus: newTask.status,
          createdAt: newTask.createdAt,
          progress: 0
        };
        addLinkedTaskToProduct(product.id, productTaskLink);
        
        Taro.showModal({
          title: '任务已创建',
          content: `${taskTypeName}已创建并分配给${defaultStaff.name}`,
          showCancel: true,
          cancelText: '知道了',
          confirmText: '查看任务',
          success: (modalRes) => {
            if (modalRes.confirm) {
              Taro.navigateTo({
                url: `/pages/task-detail/index?id=${newTask.id}`
              });
            }
          }
        });
      }
    });
  };

  const handleReportAbnormal = () => {
    console.log('[ProductDetail] 异常上报:', productId);
    Taro.navigateTo({
      url: `/pages/report-abnormal/index?productId=${productId}`
    });
  };

  return (
    <View className={styles.pageContainer}>
      {/* 商品头部信息 */}
      <View className={styles.productHeader}>
        <View className={styles.productMain}>
          <Image
            className={styles.productImage}
            src={product.image}
            mode="aspectFill"
          />
          <View className={styles.productInfo}>
            <View>
              <Text className={styles.productName}>{product.name}</Text>
              <Text className={styles.productCode}>条码: {product.barcode}</Text>
              <View className={styles.tagRow}>
                <Text className={styles.tag}>{product.category}</Text>
                <Text
                  className={styles.tag}
                  style={{
                    backgroundColor: getStockStatusColor(product.status) + '20',
                    color: getStockStatusColor(product.status)
                  }}
                >
                  {getStockStatusText(product.status)}
                </Text>
              </View>
            </View>
            <Text className={styles.productPrice}>¥{formatMoney(product.price)}</Text>
          </View>
        </View>

        {/* 库存信息网格 */}
        <View className={styles.infoGrid}>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>当前库存</Text>
            <Text
              className={styles.infoValue}
              style={{ color: getStockStatusColor(product.status) }}
            >
              {product.stock}
            </Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>货架位置</Text>
            <Text className={styles.infoValue}>{product.shelf}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>今日销量</Text>
            <Text className={styles.infoValue}>{product.dailySales}</Text>
          </View>
          <View className={styles.infoItem}>
            <Text className={styles.infoLabel}>安全库存</Text>
            <Text className={styles.infoValue}>{product.minStock}</Text>
          </View>
        </View>

        {/* 补货建议 */}
        {restock && (
          <View className={styles.restockTip} style={{ opacity: restock.urgent ? 1 : 0.8 }}>
            <View className={styles.restockIcon}>{restock.urgent ? '!' : 'ℹ'}</View>
            <View className={styles.restockContent}>
              <Text className={styles.restockTitle}>{restock.urgent ? '紧急补货建议' : '补货建议'}</Text>
              <Text className={styles.restockDesc}>
                建议补货 {restock.suggestedQuantity} 件，预计可售 {restock.daysLeft} 天
              </Text>
            </View>
          </View>
        )}

        {/* 操作按钮 */}
        <View className={styles.actionRow}>
          <View
            className={`${styles.actionBtn} ${styles.secondary}`}
            onClick={handleReportAbnormal}
          >
            异常上报
          </View>
          <View
            className={`${styles.actionBtn} ${styles.primary}`}
            onClick={handleRestock}
          >
            申请补货
          </View>
        </View>
      </View>

      {/* 调价记录 */}
      <View className={styles.sectionCard}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>调价记录</Text>
        </View>
        {priceRecords.length === 0 ? (
          <View className={styles.emptyState}>暂无调价记录</View>
        ) : (
          <View className={styles.priceRecordList}>
            {priceRecords.map(record => (
              <View key={record.id} className={styles.priceRecordItem}>
                <View className={styles.priceRecordInfo}>
                  <Text className={styles.priceRecordDate}>{record.time}</Text>
                  <Text className={styles.priceRecordNote}>{record.reason}</Text>
                </View>
                <View className={styles.priceRecordPrice}>
                  <Text className={styles.oldPrice}>¥{formatMoney(record.oldPrice)}</Text>
                  <Text className={styles.newPrice}>¥{formatMoney(record.newPrice)}</Text>
                </View>
              </View>
            ))}
          </View>
        )}
      </View>

      {/* 关联任务 */}
      {product.linkedTasks && product.linkedTasks.length > 0 && (
        <View className={styles.sectionCard}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>关联任务</Text>
          </View>
          <View className={styles.linkedTaskList}>
            {product.linkedTasks.map(task => (
              <View
                key={task.taskId}
                className={styles.linkedTaskItem}
                onClick={() => {
                  Taro.navigateTo({
                    url: `/pages/task-detail/index?id=${task.taskId}`
                  });
                }}
              >
                <View className={styles.linkedTaskHeader}>
                  <Text className={styles.linkedTaskName}>{task.taskName}</Text>
                  <Text
                    className={styles.linkedTaskStatus}
                    style={{
                      backgroundColor: getStatusColor(task.taskStatus) + '20',
                      color: getStatusColor(task.taskStatus)
                    }}
                  >
                    {getStatusText(task.taskStatus)}
                  </Text>
                </View>
                <View className={styles.linkedTaskMeta}>
                  <Text className={styles.linkedTaskTime}>{task.createdAt}</Text>
                  <View className={styles.linkedTaskProgressBar}>
                    <View
                      className={styles.linkedTaskProgressFill}
                      style={{ width: `${task.progress}%` }}
                    />
                  </View>
                  <Text className={styles.linkedTaskProgressText}>{task.progress}%</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* 补货处理记录 */}
      {product.restockRecords && product.restockRecords.length > 0 && (
        <View className={styles.sectionCard}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>补货处理记录</Text>
          </View>
          <View className={styles.restockRecordList}>
            {product.restockRecords.map(record => (
              <View key={record.id} className={styles.restockRecordItem}>
                <View className={styles.restockRecordHeader}>
                  <Text className={styles.restockRecordType}>
                    {record.type === 'restock' ? '📦 补货' : '📊 陈列巡检'}
                  </Text>
                  <Text className={styles.restockRecordTime}>{record.time}</Text>
                </View>
                <View className={styles.restockRecordInfo}>
                  <View className={styles.restockRecordStock}>
                    <Text className={styles.restockRecordStockLabel}>库存变化</Text>
                    <Text className={styles.restockRecordStockValue}>
                      {record.oldStock} → <Text style={{ color: '#00B42A', fontWeight: 'bold' }}>{record.newStock}</Text>
                    </Text>
                  </View>
                  <View className={styles.restockRecordOperator}>
                    <Text className={styles.restockRecordOperatorLabel}>处理人</Text>
                    <Text className={styles.restockRecordOperatorValue}>{record.operator}</Text>
                  </View>
                </View>
                {record.remark && (
                  <Text className={styles.restockRecordRemark}>备注：{record.remark}</Text>
                )}
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
};

export default ProductDetailPage;
