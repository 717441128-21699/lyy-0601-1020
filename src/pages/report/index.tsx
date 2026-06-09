import React, { useState } from 'react';
import { View, Text, ScrollView, Image } from '@tarojs/components';
import Taro, { usePullDownRefresh } from '@tarojs/taro';
import styles from './index.module.scss';
import { getSalesReport, getHotSellingList, getSlowSellingList, getReturnStats, getCustomerPrice } from '@/data/report';
import { formatMoney, formatPercent, getTimeRangeText } from '@/utils';
import { TimeRange } from '@/types/common';
import classnames from 'classnames';

const ReportPage: React.FC = () => {
  const [timeRange, setTimeRange] = useState<TimeRange>('day');
  const [subTab, setSubTab] = useState('hot');

  usePullDownRefresh(() => {
    setTimeout(() => {
      Taro.stopPullDownRefresh();
    }, 1000);
  });

  const timeTabs = [
    { key: 'day' as TimeRange, name: '今日' },
    { key: 'week' as TimeRange, name: '本周' },
    { key: 'month' as TimeRange, name: '本月' }
  ];

  const subTabs = [
    { key: 'hot', name: '热销榜' },
    { key: 'slow', name: '滞销榜' },
    { key: 'return', name: '退货统计' },
    { key: 'price', name: '客单价' }
  ];

  const salesReport = getSalesReport(timeRange);
  const hotList = getHotSellingList(timeRange);
  const slowList = getSlowSellingList(timeRange);
  const returnStats = getReturnStats(timeRange);
  const customerPrice = getCustomerPrice(timeRange);

  const categoryColors = [
    'linear-gradient(135deg, #165DFF 0%, #4080FF 100%)',
    'linear-gradient(135deg, #0FC6C2 0%, #3DDBD9 100%)',
    'linear-gradient(135deg, #722ED1 0%, #9254DE 100%)',
    'linear-gradient(135deg, #FF7D00 0%, #FF9A2E 100%)',
    'linear-gradient(135deg, #86909C 0%, #A9AEB6 100%)'
  ];

  const handleProductClick = (productId: string) => {
    console.log('[Report] 点击商品:', productId);
    Taro.navigateTo({
      url: `/pages/product-detail/index?id=${productId}`
    });
  };

  return (
    <ScrollView scrollY className={styles.pageContainer} refresherEnabled>
      {/* 时间范围选择 */}
      <View className={styles.timeRangeTabs}>
        {timeTabs.map(tab => (
          <View
            key={tab.key}
            className={classnames(styles.timeTab, timeRange === tab.key && styles.active)}
            onClick={() => setTimeRange(tab.key)}
          >
            {tab.name}
          </View>
        ))}
      </View>

      {/* 销售概览 */}
      <View className={styles.summaryCard}>
        <View className={styles.summaryRow}>
          <View className={styles.summaryItem}>
            <Text className={styles.summaryValue}>¥{formatMoney(salesReport.totalSales)}</Text>
            <Text className={styles.summaryLabel}>销售额</Text>
            <View className={styles.growthBadge}>
              {formatPercent(salesReport.growthRate)} 较{timeRange === 'day' ? '昨日' : '上期'}
            </View>
          </View>
          <View className={styles.summaryItem}>
            <Text className={styles.summaryValue}>{salesReport.totalOrders}</Text>
            <Text className={styles.summaryLabel}>订单数</Text>
          </View>
          <View className={styles.summaryItem}>
            <Text className={styles.summaryValue}>¥{formatMoney(salesReport.avgOrderValue)}</Text>
            <Text className={styles.summaryLabel}>客单价</Text>
          </View>
        </View>
      </View>

      {/* 品类分布 */}
      <View className={styles.categorySection}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>品类销售分布</Text>
        </View>
        <View className={styles.categoryList}>
          {salesReport.categoryData.map((item, index) => (
            <View key={item.category} className={styles.categoryItem}>
              <Text className={styles.categoryName}>{item.category}</Text>
              <View className={styles.categoryBar}>
                <View
                  className={styles.categoryFill}
                  style={{
                    width: `${item.percentage}%`,
                    background: categoryColors[index % categoryColors.length]
                  }}
                />
              </View>
              <Text className={styles.categoryValue}>¥{formatMoney(item.sales)}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 子Tab切换 */}
      <ScrollView scrollX className={styles.subTabs}>
        {subTabs.map(tab => (
          <View
            key={tab.key}
            className={classnames(styles.subTab, subTab === tab.key && styles.active)}
            onClick={() => setSubTab(tab.key)}
          >
            {tab.name}
          </View>
        ))}
      </ScrollView>

      {/* 热销榜 */}
      {subTab === 'hot' && (
        <View className={styles.rankCard}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>商品热销榜 TOP10</Text>
          </View>
          <View className={styles.rankList}>
            {hotList.slice(0, 10).map(item => (
              <View
                key={item.productId}
                className={styles.rankItem}
                onClick={() => handleProductClick(item.productId)}
              >
                <View
                  className={classnames(
                    styles.rankNumber,
                    item.rank === 1 && styles.top1,
                    item.rank === 2 && styles.top2,
                    item.rank === 3 && styles.top3,
                    item.rank > 3 && styles.normal
                  )}
                >
                  {item.rank}
                </View>
                <Image
                  className={styles.rankImage}
                  src={item.image}
                  mode="aspectFill"
                />
                <View className={styles.rankInfo}>
                  <Text className={styles.rankName}>{item.productName}</Text>
                  <View className={styles.rankMeta}>
                    <Text>单价 ¥{formatMoney(item.price)}</Text>
                    <Text>销量 {item.quantity}</Text>
                  </View>
                </View>
                <View className={styles.rankValue}>
                  <Text className={styles.rankSales}>¥{formatMoney(item.sales)}</Text>
                  <Text className={styles.rankQty}>销售额</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* 滞销榜 */}
      {subTab === 'slow' && (
        <View className={styles.rankCard}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>商品滞销榜</Text>
          </View>
          <View className={styles.rankList}>
            {slowList.slice(0, 10).map(item => (
              <View
                key={item.productId}
                className={styles.rankItem}
                onClick={() => handleProductClick(item.productId)}
              >
                <View
                  className={classnames(
                    styles.rankNumber,
                    item.rank === 1 && styles.top1,
                    item.rank === 2 && styles.top2,
                    item.rank === 3 && styles.top3,
                    item.rank > 3 && styles.normal
                  )}
                >
                  {item.rank}
                </View>
                <Image
                  className={styles.rankImage}
                  src={item.image}
                  mode="aspectFill"
                />
                <View className={styles.rankInfo}>
                  <Text className={styles.rankName}>{item.productName}</Text>
                  <View className={styles.rankMeta}>
                    <Text>库存 {item.stock}</Text>
                    <Text>{item.daysNoSales}天未动销</Text>
                  </View>
                </View>
                <View className={styles.rankValue}>
                  <Text className={styles.rankSales} style={{ color: '#FF7D00' }}>
                    {item.lastSalesDate}
                  </Text>
                  <Text className={styles.rankQty}>最后销售</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* 退货统计 */}
      {subTab === 'return' && (
        <View className={styles.returnCard}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>退货统计</Text>
          </View>
          <View className={styles.returnStats}>
            <View className={styles.returnStat}>
              <Text className={styles.returnStatValue}>{returnStats.totalCount}</Text>
              <Text className={styles.returnStatLabel}>退货笔数</Text>
            </View>
            <View className={styles.returnStat}>
              <Text className={styles.returnStatValue}>¥{formatMoney(returnStats.totalAmount)}</Text>
              <Text className={styles.returnStatLabel}>退货金额</Text>
            </View>
            <View className={styles.returnStat}>
              <Text className={styles.returnStatValue}>{returnStats.returnRate}%</Text>
              <Text className={styles.returnStatLabel}>退货率</Text>
            </View>
          </View>
          <View className={styles.returnList}>
            {returnStats.list.map((item, index) => (
              <View key={index} className={styles.returnItem}>
                <View className={styles.returnInfo}>
                  <Text className={styles.returnName}>{item.productName}</Text>
                  <View className={styles.returnMeta}>
                    <Text>{item.date} · {item.reason}</Text>
                    <Text>数量: {item.quantity}</Text>
                  </View>
                </View>
                <View className={styles.returnAmount}>
                  <Text className={styles.returnAmountValue}>-¥{formatMoney(item.amount)}</Text>
                  <View
                    className={styles.returnStatus}
                    style={{
                      backgroundColor: item.status === 'processed' ? 'rgba(0, 180, 42, 0.1)' : 'rgba(255, 125, 0, 0.1)',
                      color: item.status === 'processed' ? '#00B42A' : '#FF7D00'
                    }}
                  >
                    {item.status === 'processed' ? '已处理' : item.status === 'pending' ? '待处理' : '已拒绝'}
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* 客单价 */}
      {subTab === 'price' && (
        <View className={styles.customerPriceCard}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>客单价分析</Text>
          </View>
          <View className={styles.priceHeader}>
            <View className={styles.priceMain}>
              <Text className={styles.priceValue}>¥{formatMoney(customerPrice.avgPrice)}</Text>
              <Text className={styles.priceUnit}>元/单</Text>
            </View>
            <View
              className={styles.priceGrowth}
              style={{
                backgroundColor: customerPrice.growthRate >= 0 ? 'rgba(0, 180, 42, 0.1)' : 'rgba(245, 63, 63, 0.1)',
                color: customerPrice.growthRate >= 0 ? '#00B42A' : '#F53F3F'
              }}
            >
              {formatPercent(customerPrice.growthRate)}
            </View>
          </View>
          <View className={styles.sectionHeader} style={{ marginTop: 0 }}>
            <Text className={styles.sectionTitle}>客单价分布</Text>
          </View>
          <View className={styles.distributionList}>
            {customerPrice.distribution.map((item, index) => (
              <View key={index} className={styles.distributionItem}>
                <Text className={styles.distributionRange}>{item.range}</Text>
                <View className={styles.distributionBar}>
                  <View
                    className={styles.distributionFill}
                    style={{ width: `${item.percentage * 2}%` }}
                  />
                </View>
                <Text className={styles.distributionValue}>{item.percentage}%</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </ScrollView>
  );
};

export default ReportPage;
