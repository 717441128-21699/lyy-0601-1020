import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Button } from '@tarojs/components';
import Taro, { useDidShow, usePullDownRefresh } from '@tarojs/taro';
import styles from './index.module.scss';
import StatCard from '@/components/StatCard';
import { getHomeData, getNotifications, getQuickActions } from '@/data/home';
import { formatMoney, getStatusText, getStatusColor } from '@/utils';
import { OutOfStockItem, QuickAction } from '@/types/home';
import { NotificationItem } from '@/types/common';
import classnames from 'classnames';

const HomePage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [homeData, setHomeData] = useState(getHomeData());
  const [notifications, setNotifications] = useState<NotificationItem[]>(getNotifications());
  const [quickActions] = useState<QuickAction[]>(getQuickActions());
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const now = new Date();
    const dateStr = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`;
    const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    setCurrentDate(`${dateStr} ${weekDays[now.getDay()]}`);
  }, []);

  useDidShow(() => {
    refreshData();
  });

  usePullDownRefresh(() => {
    refreshData();
    setTimeout(() => {
      Taro.stopPullDownRefresh();
    }, 1000);
  });

  const refreshData = () => {
    setLoading(true);
    setTimeout(() => {
      setHomeData(getHomeData());
      setNotifications(getNotifications());
      setLoading(false);
      console.log('[Home] 数据刷新完成');
    }, 500);
  };

  const handleStockItemClick = (item: OutOfStockItem) => {
    console.log('[Home] 点击缺货商品:', item.id);
    Taro.navigateTo({
      url: `/pages/product-detail/index?id=${item.id}`
    });
  };

  const handleQuickAction = (action: QuickAction) => {
    console.log('[Home] 点击快捷操作:', action.name);
    if (action.path.startsWith('tab:')) {
      Taro.switchTab({
        url: action.path.replace('tab:', '')
      });
    } else {
      Taro.navigateTo({
        url: action.path
      }).catch(err => {
        console.error('[Home] 跳转失败:', err);
        Taro.showToast({ title: '功能开发中', icon: 'none' });
      });
    }
  };

  const handleNotificationClick = (item: NotificationItem) => {
    console.log('[Home] 点击通知:', item.id);
    Taro.showModal({
      title: item.title,
      content: item.content,
      showCancel: false
    });
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const getNotificationIcon = (type: string) => {
    const iconMap: Record<string, string> = {
      system: '🔧',
      notice: '📢',
      warning: '⚠️'
    };
    return iconMap[type] || '📋';
  };

  const getNotificationIconBg = (type: string) => {
    const bgMap: Record<string, string> = {
      system: 'rgba(22, 93, 255, 0.1)',
      notice: 'rgba(0, 180, 42, 0.1)',
      warning: 'rgba(255, 125, 0, 0.1)'
    };
    return bgMap[type] || 'rgba(134, 144, 156, 0.1)';
  };

  return (
    <ScrollView scrollY className={styles.pageContainer} refresherEnabled>
      {/* 头部信息 */}
      <View className={styles.header}>
        <View className={styles.storeInfo}>
          <Text className={styles.storeName}>中心店</Text>
          <Text className={styles.dateText}>{currentDate}</Text>
        </View>
        <View className={styles.messageIcon}>
          🔔
          {unreadCount > 0 && (
            <View className={styles.badge}>{unreadCount > 9 ? '9+' : unreadCount}</View>
          )}
        </View>
      </View>

      {/* 数据概览 */}
      <View className={styles.statsRow}>
        <View className={styles.statCard}>
          <StatCard
            title="今日销售"
            value={`¥${formatMoney(homeData.sales.today)}`}
            growth={homeData.sales.growth}
            gradient="linear-gradient(135deg, #165DFF 0%, #4080FF 100%)"
            icon="💰"
          />
        </View>
        <View className={styles.statCard}>
          <StatCard
            title="今日客流"
            value={homeData.traffic.today}
            unit="人"
            growth={homeData.traffic.growth}
            gradient="linear-gradient(135deg, #0FC6C2 0%, #3DDBD9 100%)"
            icon="👥"
          />
        </View>
      </View>

      {/* 快捷功能 */}
      <View className={styles.quickActions}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>快捷功能</Text>
        </View>
        <View className={styles.actionGrid}>
          {quickActions.map((action) => (
            <View
              key={action.id}
              className={styles.actionItem}
              onClick={() => handleQuickAction(action)}
            >
              <View
                className={styles.actionIcon}
                style={{ backgroundColor: `${action.color}15` }}
              >
                {action.icon}
              </View>
              <Text className={styles.actionName}>{action.name}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 缺货提醒 */}
      <View className={styles.sectionCard}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>缺货提醒</Text>
          <View className={styles.moreLink} onClick={() => Taro.switchTab({ url: '/pages/product/index' })}>
            查看全部
            <Text>›</Text>
          </View>
        </View>
        <View className={styles.stockList}>
          {homeData.outOfStockList.slice(0, 3).map((item) => (
            <View
              key={item.id}
              className={styles.stockItem}
              onClick={() => handleStockItemClick(item)}
            >
              <View className={styles.stockInfo}>
                <Text className={styles.stockName}>{item.name}</Text>
                <View className={styles.stockMeta}>
                  <View className={styles.stockShelf}>{item.shelf}</View>
                  <Text>{item.category}</Text>
                </View>
              </View>
              <View className={styles.stockStatus}>
                <Text
                  className={styles.stockCount}
                  style={{ color: getStatusColor(item.stock <= 0 ? 'out_of_stock' : 'low_stock') }}
                >
                  {item.stock}
                </Text>
                <Text className={styles.stockLabel}>
                  {getStatusText(item.stock <= 0 ? 'out_of_stock' : 'low_stock')}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* 总部通知 */}
      <View className={styles.sectionCard}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>总部通知</Text>
        </View>
        <View className={styles.notificationList}>
          {notifications.slice(0, 3).map((item) => (
            <View
              key={item.id}
              className={styles.notificationItem}
              onClick={() => handleNotificationClick(item)}
            >
              <View
                className={styles.notificationIcon}
                style={{ backgroundColor: getNotificationIconBg(item.type) }}
              >
                {getNotificationIcon(item.type)}
              </View>
              <View className={styles.notificationContent}>
                <View className={styles.notificationTitle}>
                  <Text className={styles.notificationTitleText}>{item.title}</Text>
                  <View style={{ display: 'flex', alignItems: 'center' }}>
                    <Text className={styles.notificationTime}>{item.time.split(' ')[1]}</Text>
                    {!item.read && <View className={styles.unreadDot} />}
                  </View>
                </View>
                <Text className={styles.notificationDesc}>{item.content}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default HomePage;
