import React, { useState } from 'react';
import { View, Text, Input, Textarea, Image, ScrollView } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import styles from './index.module.scss';
import { getTransferRecords, createTransferRecord, refreshTransferRecords } from '@/data/product';
import { getProducts } from '@/data/product';
import { TransferRecord } from '@/types/product';
import { getStatusText, getStatusColor } from '@/utils';
import classnames from 'classnames';

type TransferFilterStatus = 'all' | 'pending' | 'approved' | 'rejected' | 'completed';

const TransferPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('apply');
  const [transferType, setTransferType] = useState<'in' | 'out'>('in');
  const [targetStore, setTargetStore] = useState('');
  const [products, setProducts] = useState([
    { ...getProducts()[0], quantity: 5 },
    { ...getProducts()[1], quantity: 3 }
  ]);
  const [remark, setRemark] = useState('');
  const [transferList, setTransferList] = useState<TransferRecord[]>(getTransferRecords());
  const [filterStatus, setFilterStatus] = useState<TransferFilterStatus>('all');

  useDidShow(() => {
    refreshTransferRecords();
    setTransferList(getTransferRecords());
    
    try {
      const selectedProducts = Taro.getStorageSync('selected_transfer_products');
      if (selectedProducts && Array.isArray(selectedProducts) && selectedProducts.length > 0) {
        setProducts(prev => {
          const existingIds = prev.map(p => p.id);
          const newProducts = selectedProducts.filter(p => !existingIds.includes(p.id));
          const productsWithQty = newProducts.map(p => ({ ...p, quantity: 1 }));
          return [...prev, ...productsWithQty];
        });
        Taro.removeStorageSync('selected_transfer_products');
        Taro.showToast({ title: `已添加${selectedProducts.length}个商品`, icon: 'success' });
      }
    } catch (e) {
      console.log('[Transfer] 读取选中商品失败', e);
    }
  });

  const stores = [
    { id: '1', name: '中心店' },
    { id: '2', name: '科技园店' },
    { id: '3', name: '商业街店' },
    { id: '4', name: '社区店' }
  ];

  const handleStoreSelect = () => {
    Taro.showActionSheet({
      itemList: stores.map(s => s.name),
      success: (res) => {
        setTargetStore(stores[res.tapIndex].name);
      }
    });
  };

  const handleAddProduct = () => {
    Taro.navigateTo({
      url: '/pages/product/index?selectMode=1'
    });
  };

  const handleQuantityChange = (index: number, delta: number) => {
    setProducts(prev => {
      const newProducts = [...prev];
      const newQty = newProducts[index].quantity + delta;
      if (newQty >= 1 && newQty <= 100) {
        newProducts[index] = {
          ...newProducts[index],
          quantity: newQty
        };
      }
      return newProducts;
    });
  };

  const handleRemoveProduct = (index: number) => {
    Taro.showModal({
      title: '确认删除',
      content: '确定要移除这个商品吗？',
      success: (res) => {
        if (res.confirm) {
          setProducts(prev => prev.filter((_, i) => i !== index));
        }
      }
    });
  };

  const handleSubmit = () => {
    if (!targetStore) {
      Taro.showToast({ title: '请选择目标门店', icon: 'none' });
      return;
    }
    if (products.length === 0) {
      Taro.showToast({ title: '请添加商品', icon: 'none' });
      return;
    }

    console.log('[Transfer] 提交调拨申请:', {
      transferType,
      targetStore,
      products,
      remark
    });

    const newTransfer = createTransferRecord({
      transferType,
      targetStore,
      products: products.map(p => ({
        id: p.id,
        name: p.name,
        quantity: p.quantity,
        image: p.image,
        price: p.price
      })),
      remark
    });

    console.log('[Transfer] 新调拨申请已创建:', newTransfer.id);

    refreshTransferRecords();
    setTransferList(getTransferRecords());

    Taro.showModal({
      title: '提交成功',
      content: '调拨申请已提交，请等待审批',
      showCancel: false,
      success: () => {
        setActiveTab('record');
      }
    });
  };

  const handleViewDetail = (record: TransferRecord) => {
    console.log('[Transfer] 查看调拨详情:', record.id);
    Taro.navigateTo({
      url: `/pages/transfer-detail/index?id=${record.id}`
    });
  };

  return (
    <View className={styles.pageContainer}>
      {/* 子Tab切换 */}
      <ScrollView scrollX className={styles.subTabs}>
        <View
          className={classnames(styles.subTab, activeTab === 'apply' && styles.active)}
          onClick={() => setActiveTab('apply')}
        >
          申请调拨
        </View>
        <View
          className={classnames(styles.subTab, activeTab === 'record' && styles.active)}
          onClick={() => setActiveTab('record')}
        >
          调拨记录
        </View>
      </ScrollView>

      {/* 申请调拨 */}
      {activeTab === 'apply' && (
        <>
          {/* 调拨类型 */}
          <View className={styles.formCard}>
            <Text className={styles.sectionTitle}>调拨类型</Text>
            <View className={styles.subTabs}>
              <View
                className={classnames(styles.subTab, transferType === 'in' && styles.active)}
                onClick={() => setTransferType('in')}
              >
                调入
              </View>
              <View
                className={classnames(styles.subTab, transferType === 'out' && styles.active)}
                onClick={() => setTransferType('out')}
              >
                调出
              </View>
            </View>
          </View>

          {/* 门店选择 */}
          <View className={styles.formCard}>
            <Text className={styles.sectionTitle}>
              <Text className={styles.formLabelRequired}>*</Text>
              {transferType === 'in' ? '调出门店' : '调入门店'}
            </Text>
            <View className={styles.formSelect} onClick={handleStoreSelect}>
              <Text style={{ color: targetStore ? '#1d2129' : '#86909C' }}>
                {targetStore || '请选择门店'}
              </Text>
              <Text className={styles.formSelectArrow}>›</Text>
            </View>
          </View>

          {/* 商品列表 */}
          <View className={styles.formCard}>
            <Text className={styles.sectionTitle}>
              <Text className={styles.formLabelRequired}>*</Text>调拨商品
            </Text>
            {products.map((product, index) => (
              <View key={product.id} className={styles.productItem}>
                <Image
                  className={styles.productImage}
                  src={product.image}
                  mode="aspectFill"
                />
                <View className={styles.productInfo}>
                  <Text className={styles.productName}>{product.name}</Text>
                  <Text className={styles.productMeta}>库存: {product.stock} 单价: ¥{product.price}</Text>
                </View>
                <View className={styles.productActions}>
                  <View className={styles.quantityControl}>
                    <View
                      className={classnames(styles.qtyBtn, product.quantity <= 1 && styles.disabled)}
                      onClick={() => handleQuantityChange(index, -1)}
                    >
                      -
                    </View>
                    <Text className={styles.qtyValue}>{product.quantity}</Text>
                    <View
                      className={classnames(styles.qtyBtn, product.quantity >= 100 && styles.disabled)}
                      onClick={() => handleQuantityChange(index, 1)}
                    >
                      +
                    </View>
                  </View>
                  <View className={styles.deleteBtn} onClick={() => handleRemoveProduct(index)}>
                    删除
                  </View>
                </View>
              </View>
            ))}
            <View className={styles.addProductBtn} onClick={handleAddProduct}>
              + 添加商品
            </View>
          </View>

          {/* 备注 */}
          <View className={styles.formCard}>
            <View className={styles.formItem}>
              <Text className={styles.formLabel}>备注说明</Text>
              <Textarea
                className={styles.formTextarea}
                placeholder="请填写调拨原因或备注说明..."
                value={remark}
                onInput={e => setRemark(e.detail.value)}
                maxlength={200}
                showConfirmBar={false}
              />
            </View>
          </View>

          {/* 提交按钮 */}
          <View className={styles.submitBar}>
            <View
              className={`${styles.submitBtn} ${styles.secondary}`}
              onClick={() => setProducts([])}
            >
              清空
            </View>
            <View
              className={`${styles.submitBtn} ${styles.primary}`}
              onClick={handleSubmit}
            >
              提交申请
            </View>
          </View>
        </>
      )}

      {/* 调拨记录 */}
      {activeTab === 'record' && (
        <>
          {/* 状态筛选 */}
          <ScrollView scrollX className={styles.filterTabs}>
            {[
              { key: 'all', label: '全部' },
              { key: 'pending', label: '待审批' },
              { key: 'approved', label: '已通过' },
              { key: 'rejected', label: '已驳回' },
              { key: 'completed', label: '已完成' }
            ].map(filter => (
              <View
                key={filter.key}
                className={classnames(styles.filterTab, filterStatus === filter.key && styles.filterTabActive)}
                onClick={() => setFilterStatus(filter.key as TransferFilterStatus)}
              >
                {filter.label}
              </View>
            ))}
          </ScrollView>

          {(() => {
            const filteredList = filterStatus === 'all'
              ? transferList
              : transferList.filter(r => r.status === filterStatus);
            
            return filteredList.length === 0 ? (
              <View className={styles.emptyState}>
                <Text className={styles.emptyIcon}>📋</Text>
                <Text className={styles.emptyText}>暂无{filterStatus === 'pending' ? '待审批' : filterStatus === 'approved' ? '已通过' : filterStatus === 'rejected' ? '已驳回' : filterStatus === 'completed' ? '已完成' : ''}调拨记录</Text>
              </View>
            ) : (
              filteredList.map(record => (
              <View
                key={record.id}
                className={styles.recordCard}
                onClick={() => handleViewDetail(record)}
              >
                <View className={styles.recordHeader}>
                  <Text className={styles.recordTitle}>
                    {record.fromStore} → {record.toStore}
                  </Text>
                  <Text
                    className={styles.recordStatus}
                    style={{
                      backgroundColor: getStatusColor(record.status) + '20',
                      color: getStatusColor(record.status)
                    }}
                  >
                    {getStatusText(record.status)}
                  </Text>
                </View>
                <View className={styles.recordMeta}>
                  <Text>单号: {record.id}</Text>
                  <Text>{record.applyTime}</Text>
                </View>
                <View className={styles.recordMeta}>
                  <Text>商品数: {record.items?.length || 1} 种</Text>
                  <Text>总数: {record.items?.reduce((sum, item) => sum + item.quantity, 0) || 0} 件</Text>
                </View>
                <View className={styles.recordProducts}>
                  {record.items?.slice(0, 4).map((item, idx) => (
                    <Image
                      key={idx}
                      className={styles.recordProductImg}
                      src={item.productImage || 'https://picsum.photos/200/200'}
                      mode="aspectFill"
                    />
                  ))}
                  {(record.items?.length || 0) > 4 && (
                    <View className={styles.recordMore}>
                      +{(record.items?.length || 0) - 4}
                    </View>
                  )}
                </View>
                {record.items?.[0] && (
                  <View className={styles.recordFirstProduct}>
                    <Text className={styles.recordFirstProductName}>{record.items[0].productName}</Text>
                    <Text className={styles.recordFirstProductQty}>×{record.items[0].quantity}</Text>
                  </View>
                )}
                {(record.items?.length || 0) > 1 && (
                  <Text className={styles.recordMoreText}>等{record.items.length - 1}件商品</Text>
                )}
              </View>
            ))
          )
        })()}
        </>
      )}
    </View>
  );
};

export default TransferPage;
