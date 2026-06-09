import React, { useState } from 'react';
import { View, Text, Image } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import { getProductById, getPriceRecords, getRestockSuggestions } from '@/data/product';
import { RestockSuggestion } from '@/types/product';
import { formatMoney, getStockStatusText, getStockStatusColor } from '@/utils';

const ProductDetailPage: React.FC = () => {
  const router = useRouter();
  const productId = router.params.id || '1';

  const product = getProductById(productId);
  const priceRecords = getPriceRecords(productId);
  const restock = getRestockSuggestions(productId) as RestockSuggestion | undefined;

  if (!product) {
    return (
      <View className={styles.pageContainer}>
        <View className={styles.emptyState}>商品不存在</View>
      </View>
    );
  }

  const handleRestock = () => {
    console.log('[ProductDetail] 申请补货:', productId);
    Taro.showToast({ title: '补货申请已提交', icon: 'success' });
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
    </View>
  );
};

export default ProductDetailPage;
