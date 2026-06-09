import React, { useState } from 'react';
import { View, Text, Input } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { getProducts } from '@/data/product';

const ScanPage: React.FC = () => {
  const [manualCode, setManualCode] = useState('');
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [scanHistory, setScanHistory] = useState([
    { code: '6901234567890', time: '2025-01-15 14:30' },
    { code: '6901234567891', time: '2025-01-15 14:25' },
    { code: '6901234567892', time: '2025-01-15 14:20' }
  ]);

  const handleScan = () => {
    console.log('[Scan] 开始扫码');
    Taro.scanCode({
      onlyFromCamera: false,
      scanType: ['barCode', 'qrCode'],
      success: (res) => {
        console.log('[Scan] 扫码成功:', res.result);
        setScanResult(res.result);
        setScanHistory(prev => [
          { code: res.result, time: new Date().toLocaleString() },
          ...prev.slice(0, 9)
        ]);
      },
      fail: (err) => {
        console.log('[Scan] 扫码失败:', err);
        Taro.showToast({ title: '扫码失败，请重试', icon: 'none' });
      }
    });
  };

  const handleManualQuery = () => {
    if (!manualCode.trim()) {
      Taro.showToast({ title: '请输入条码', icon: 'none' });
      return;
    }
    console.log('[Scan] 手动查询:', manualCode);
    setScanResult(manualCode);
    setScanHistory(prev => [
      { code: manualCode, time: new Date().toLocaleString() },
      ...prev.slice(0, 9)
    ]);
  };

  const handleViewDetail = () => {
    if (!scanResult) return;
    const products = getProducts();
    const product = products.find(p => p.barcode === scanResult);
    const productId = product?.id || '1';
    Taro.navigateTo({
      url: `/pages/product-detail/index?id=${productId}`
    });
    setScanResult(null);
  };

  const handleRescan = () => {
    setScanResult(null);
  };

  const handleHistoryClick = (code: string) => {
    const products = getProducts();
    const product = products.find(p => p.barcode === code);
    const productId = product?.id || '1';
    Taro.navigateTo({
      url: `/pages/product-detail/index?id=${productId}`
    });
  };

  return (
    <View className={styles.pageContainer}>
      {/* 扫码区域 */}
      <View className={styles.scanArea} onClick={handleScan}>
        <View className={styles.scanFrame}>
          <View className={`${styles.scanCorner} ${styles.tl}`} />
          <View className={`${styles.scanCorner} ${styles.tr}`} />
          <View className={`${styles.scanCorner} ${styles.bl}`} />
          <View className={`${styles.scanCorner} ${styles.br}`} />
          <View className={styles.scanLine} />
        </View>
        <Text className={styles.scanHint}>点击屏幕开始扫描商品条码</Text>

        {/* 扫码结果弹窗 */}
        {scanResult && (
          <View className={styles.scanResult} onClick={e => e.stopPropagation()}>
            <View className={styles.resultCard}>
              <View className={styles.resultIcon}>✓</View>
              <Text className={styles.resultTitle}>扫码成功</Text>
              <Text className={styles.resultCode}>{scanResult}</Text>
              <View className={styles.resultActions}>
                <View
                  className={`${styles.resultBtn} ${styles.secondary}`}
                  onClick={handleRescan}
                >
                  重新扫码
                </View>
                <View
                  className={`${styles.resultBtn} ${styles.primary}`}
                  onClick={handleViewDetail}
                >
                  查看详情
                </View>
              </View>
            </View>
          </View>
        )}
      </View>

      {/* 手动输入 */}
      <View className={styles.actionSection}>
        <View className={styles.manualInput}>
          <Input
            className={styles.inputBox}
            placeholder="手动输入条码"
            value={manualCode}
            onInput={e => setManualCode(e.detail.value)}
          />
          <View className={styles.btnPrimary} onClick={handleManualQuery}>
            查询
          </View>
        </View>
      </View>

      {/* 扫码历史 */}
      {scanHistory.length > 0 && (
        <View className={styles.historySection}>
          <Text className={styles.sectionTitle}>扫码历史</Text>
          <View className={styles.historyList}>
            {scanHistory.map((item, index) => (
              <View
                key={index}
                className={styles.historyItem}
                onClick={() => handleHistoryClick(item.code)}
              >
                <View className={styles.historyInfo}>
                  <Text className={styles.historyCode}>{item.code}</Text>
                  <Text className={styles.historyTime}>{item.time}</Text>
                </View>
                <Text className={styles.historyArrow}>›</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
};

export default ScanPage;
