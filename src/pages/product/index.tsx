import React, { useState } from 'react';
import { View, Text, ScrollView, Button, Image, Input } from '@tarojs/components';
import Taro, { usePullDownRefresh, useRouter, useDidShow } from '@tarojs/taro';
import styles from './index.module.scss';
import { getProducts, getRestockSuggestions, calculateStockStatus } from '@/data/product';
import { formatMoney, getStatusText, getStatusColor, getPriorityText, getPriorityColor } from '@/utils';
import { Product, RestockSuggestion } from '@/types/product';
import EmptyState from '@/components/EmptyState';
import classnames from 'classnames';

const ProductPage: React.FC = () => {
  const router = useRouter();
  const selectMode = router.params.selectMode === '1';

  const [activeShelf, setActiveShelf] = useState('all');
  const [activeFilter, setActiveFilter] = useState('all');
  const [products, setProducts] = useState<Product[]>(getProducts());
  const [restockSuggestions] = useState<RestockSuggestion[]>(getRestockSuggestions());
  const [searchText, setSearchText] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);

  useDidShow(() => {
    setProducts(getProducts());
    if (selectMode) {
      setSelectedProducts([]);
    }
  });

  usePullDownRefresh(() => {
    setTimeout(() => {
      Taro.stopPullDownRefresh();
    }, 1000);
  });

  const shelves = [
    { key: 'all', name: '全部货架', count: products.length },
    { key: 'A', name: 'A区 饮料', count: products.filter(p => p.shelf.startsWith('A')).length },
    { key: 'B', name: 'B区 方便食品', count: products.filter(p => p.shelf.startsWith('B')).length },
    { key: 'C', name: 'C区 休闲零食', count: products.filter(p => p.shelf.startsWith('C')).length }
  ];

  const filters = [
    { key: 'all', name: '全部' },
    { key: 'normal', name: '正常' },
    { key: 'low_stock', name: '库存不足' },
    { key: 'out_of_stock', name: '缺货' }
  ];

  const filteredProducts = products.filter(p => {
    const shelfMatch = activeShelf === 'all' || p.shelf.startsWith(activeShelf);
    const filterMatch = activeFilter === 'all' || p.status === activeFilter;
    const searchMatch = !searchText || 
      p.name.includes(searchText) || 
      p.sku.includes(searchText) || 
      p.barcode.includes(searchText);
    return shelfMatch && filterMatch && searchMatch;
  });

  const handleScan = () => {
    console.log('[Product] 点击扫码');
    Taro.navigateTo({
      url: '/pages/scan/index'
    });
  };

  const handleProductClick = (product: Product) => {
    if (selectMode) {
      const isSelected = selectedProducts.some(p => p.id === product.id);
      if (isSelected) {
        setSelectedProducts(prev => prev.filter(p => p.id !== product.id));
      } else {
        if (product.status === 'out_of_stock') {
          Taro.showToast({ title: '该商品已缺货', icon: 'none' });
          return;
        }
        setSelectedProducts(prev => [...prev, product]);
      }
    } else {
      console.log('[Product] 点击商品:', product.id);
      Taro.navigateTo({
        url: `/pages/product-detail/index?id=${product.id}`
      });
    }
  };

  const handleConfirmSelect = () => {
    if (selectedProducts.length === 0) {
      Taro.showToast({ title: '请选择商品', icon: 'none' });
      return;
    }
    Taro.setStorageSync('selected_transfer_products', selectedProducts);
    Taro.navigateBack();
  };

  const isProductSelected = (productId: string) => {
    return selectedProducts.some(p => p.id === productId);
  };

  const handleReportAbnormal = () => {
    console.log('[Product] 点击异常上报');
    Taro.navigateTo({
      url: '/pages/report-abnormal/index'
    });
  };

  const handleTransfer = () => {
    console.log('[Product] 点击调拨申请');
    Taro.navigateTo({
      url: '/pages/transfer/index'
    });
  };

  return (
    <ScrollView scrollY className={styles.pageContainer} refresherEnabled>
      {/* 搜索栏 */}
      <View className={styles.searchBar}>
        <View className={styles.searchInput}>
          <Text className={styles.searchIcon}>🔍</Text>
          <Input
            className={styles.searchText}
            placeholder="搜索商品名称/SKU/条码"
            value={searchText}
            onInput={(e) => setSearchText(e.detail.value)}
          />
        </View>
        <Button className={styles.scanBtn} onClick={handleScan}>📷</Button>
      </View>

      {/* 货架标签 */}
      <ScrollView scrollX className={styles.shelfTabs}>
        {shelves.map(shelf => (
          <View
            key={shelf.key}
            className={classnames(styles.shelfTab, activeShelf === shelf.key && styles.active)}
            onClick={() => setActiveShelf(shelf.key)}
          >
            <Text className={styles.shelfName}>{shelf.name}</Text>
            <Text className={styles.shelfCount}>{shelf.count}个</Text>
          </View>
        ))}
      </ScrollView>

      {/* 筛选栏 */}
      <View className={styles.filterBar}>
        <View className={styles.filterTabs}>
          {filters.map(filter => (
            <View
              key={filter.key}
              className={classnames(styles.filterTab, activeFilter === filter.key && styles.active)}
              onClick={() => setActiveFilter(filter.key)}
            >
              {filter.name}
            </View>
          ))}
        </View>
        <View style={{ display: 'flex', gap: '16rpx' }}>
          <View
            className={styles.filterTab}
            onClick={handleTransfer}
          >
            🔄 调拨
          </View>
          <View
            className={classnames(styles.filterTab, styles.active)}
            onClick={handleReportAbnormal}
            style={{ backgroundColor: '#FFECE8', color: '#F53F3F' }}
          >
            📸 异常
          </View>
        </View>
      </View>

      {/* 选择模式标题栏 */}
      {selectMode && (
        <View className={styles.selectHeader}>
          <Text className={styles.selectTitle}>选择商品</Text>
          <Text className={styles.selectCount}>已选 {selectedProducts.length} 个</Text>
        </View>
      )}

      {/* 商品列表 */}
      {filteredProducts.length > 0 ? (
        <View className={styles.productList}>
          {filteredProducts.map(product => (
            <View
              key={product.id}
              className={classnames(styles.productCard, selectMode && isProductSelected(product.id) && styles.selected)}
              onClick={() => handleProductClick(product)}
            >
              {selectMode && (
                <View
                  className={classnames(styles.selectCheckbox, isProductSelected(product.id) && styles.checked)}
                >
                  {isProductSelected(product.id) && <Text className={styles.selectCheck}>✓</Text>}
                </View>
              )}
              <Image
                className={styles.productImage}
                src={product.image}
                mode="aspectFill"
              />
              <View className={styles.productInfo}>
                <View>
                  <View className={styles.productTop}>
                    <Text className={styles.productName}>{product.name}</Text>
                    <View
                      className={styles.statusTag}
                      style={{
                        backgroundColor: `${getStatusColor(product.status)}15`,
                        color: getStatusColor(product.status)
                      }}
                    >
                      {getStatusText(product.status)}
                    </View>
                  </View>
                  <View className={styles.productMeta}>
                    <Text className={styles.metaItem}>📍 {product.shelf}</Text>
                    <Text className={styles.metaItem}>📦 {product.spec}</Text>
                    <Text className={styles.metaItem}>🏷️ {product.sku}</Text>
                  </View>
                </View>
                <View className={styles.productBottom}>
                  <View className={styles.priceInfo}>
                    <Text className={styles.price}>¥{formatMoney(product.price)}</Text>
                    <Text className={styles.priceUnit}>/{product.unit}</Text>
                  </View>
                  <View className={styles.stockInfo}>
                    <Text className={styles.stockLabel}>库存</Text>
                    <Text
                      className={styles.stockValue}
                      style={{ color: getStatusColor(product.status) }}
                    >
                      {product.stock}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>
      ) : (
        <EmptyState
          icon="📦"
          title="暂无商品"
          description="当前筛选条件下没有商品，请尝试其他筛选条件"
        />
      )}

      {/* 选择模式确认按钮 */}
      {selectMode && selectedProducts.length > 0 && (
        <View className={styles.selectConfirmBar}>
          <Text className={styles.selectConfirmText}>已选择 {selectedProducts.length} 个商品</Text>
          <View className={styles.selectConfirmBtn} onClick={handleConfirmSelect}>
            确认选择
          </View>
        </View>
      )}

      {/* 补货建议 */}
      {!selectMode && restockSuggestions.length > 0 && (
        <View className={styles.restockSection}>
          <View className={styles.sectionHeader}>
            <Text className={styles.sectionTitle}>智能补货建议</Text>
            <Text className={styles.restockCount}>{restockSuggestions.length}个</Text>
          </View>
          <View className={styles.restockList}>
            {restockSuggestions.slice(0, 5).map(item => (
              <View
                key={item.id}
                className={styles.restockItem}
                onClick={() => Taro.navigateTo({ url: `/pages/product-detail/index?id=${item.productId}` })}
              >
                <View className={styles.restockInfo}>
                  <Text className={styles.restockName}>{item.productName}</Text>
                  <View className={styles.restockMeta}>
                    <Text>库存: {item.currentStock}</Text>
                    <Text>日均销: {item.avgSales}</Text>
                    <View
                      className={styles.priorityTag}
                      style={{
                        backgroundColor: `${getPriorityColor(item.priority)}15`,
                        color: getPriorityColor(item.priority)
                      }}
                    >
                      {getPriorityText(item.priority)}优先级
                    </View>
                  </View>
                </View>
                <View className={styles.restockQty}>
                  <Text className={styles.restockQtyLabel}>建议补货</Text>
                  <Text className={styles.restockQtyValue}>{item.suggestedQuantity}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      )}
    </ScrollView>
  );
};

export default ProductPage;
