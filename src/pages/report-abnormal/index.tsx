import React, { useState } from 'react';
import { View, Text, Input, Textarea, Image } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import { getProductById } from '@/data/product';

const abnormalTypes = [
  { key: 'expired', name: '临期/过期', icon: '⚠️', color: '#FF7D00' },
  { key: 'damaged', name: '包装破损', icon: '📦', color: '#F53F3F' },
  { key: 'quality', name: '质量问题', icon: '🔍', color: '#722ED1' },
  { key: 'price', name: '价签错误', icon: '🏷️', color: '#165DFF' },
  { key: 'missing', name: '商品丢失', icon: '❓', color: '#86909C' },
  { key: 'other', name: '其他问题', icon: '📝', color: '#0FC6C2' }
];

const ReportAbnormalPage: React.FC = () => {
  const router = useRouter();
  const productId = router.params.productId || '';

  const [product, setProduct] = useState(productId ? getProductById(productId) : null);
  const [abnormalType, setAbnormalType] = useState('');
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [quantity, setQuantity] = useState('1');

  const handleSelectProduct = () => {
    console.log('[ReportAbnormal] 选择商品');
    Taro.navigateTo({
      url: '/pages/product/index?selectMode=1'
    });
  };

  const handleTypeSelect = (type: string) => {
    setAbnormalType(type);
  };

  const handleAddPhoto = () => {
    if (photos.length >= 9) {
      Taro.showToast({ title: '最多上传9张图片', icon: 'none' });
      return;
    }

    Taro.chooseImage({
      count: 9 - photos.length,
      success: (res) => {
        console.log('[ReportAbnormal] 选择图片:', res.tempFilePaths);
        setPhotos(prev => [...prev, ...res.tempFilePaths]);
      }
    });
  };

  const handleDeletePhoto = (index: number) => {
    setPhotos(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!product) {
      Taro.showToast({ title: '请选择商品', icon: 'none' });
      return;
    }
    if (!abnormalType) {
      Taro.showToast({ title: '请选择异常类型', icon: 'none' });
      return;
    }
    if (!description.trim()) {
      Taro.showToast({ title: '请填写异常描述', icon: 'none' });
      return;
    }

    console.log('[ReportAbnormal] 提交上报:', {
      productId: product.id,
      abnormalType,
      description,
      photos,
      quantity
    });

    Taro.showModal({
      title: '提交成功',
      content: '异常已上报，请等待处理',
      showCancel: false,
      success: () => {
        Taro.navigateBack();
      }
    });
  };

  const handleReset = () => {
    setProduct(null);
    setAbnormalType('');
    setDescription('');
    setPhotos([]);
    setQuantity('1');
  };

  return (
    <View className={styles.pageContainer}>
      {/* 商品选择 */}
      <View className={styles.formSection}>
        <Text className={styles.sectionTitle}>
          <Text className={styles.formLabelRequired}>*</Text>选择商品
        </Text>
        {product ? (
          <View className={styles.productSelector}>
            <Image
              className={styles.productImage}
              src={product.image}
              mode="aspectFill"
            />
            <View className={styles.productInfo}>
              <Text className={styles.productName}>{product.name}</Text>
              <Text className={styles.productCode}>条码: {product.barcode}</Text>
            </View>
            <View className={styles.selectBtn} onClick={handleSelectProduct}>
              更换
            </View>
          </View>
        ) : (
          <View className={styles.productSelector} onClick={handleSelectProduct}>
            <View
              className={styles.productImage}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#86909C', fontSize: '48rpx' }}
            >
              +
            </View>
            <View className={styles.productInfo}>
              <Text style={{ color: '#86909C' }}>点击选择异常商品</Text>
            </View>
          </View>
        )}
      </View>

      {/* 异常类型 */}
      <View className={styles.formSection}>
        <Text className={styles.sectionTitle}>
          <Text className={styles.formLabelRequired}>*</Text>异常类型
        </Text>
        <View className={styles.typeGrid}>
          {abnormalTypes.map(type => (
            <View
              key={type.key}
              className={`${styles.typeItem} ${abnormalType === type.key ? styles.active : ''}`}
              onClick={() => handleTypeSelect(type.key)}
            >
              <View
                className={styles.typeIcon}
                style={{ backgroundColor: type.color + '20' }}
              >
                {type.icon}
              </View>
              <Text className={styles.typeText}>{type.name}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* 异常数量 */}
      <View className={styles.formSection}>
        <View className={styles.formItem}>
          <Text className={styles.formLabel}>
            <Text className={styles.formLabelRequired}>*</Text>异常数量
          </Text>
          <Input
            className={styles.formInput}
            type="number"
            placeholder="请输入异常商品数量"
            value={quantity}
            onInput={e => setQuantity(e.detail.value)}
          />
        </View>
      </View>

      {/* 异常描述 */}
      <View className={styles.formSection}>
        <View className={styles.formItem}>
          <Text className={styles.formLabel}>
            <Text className={styles.formLabelRequired}>*</Text>异常描述
          </Text>
          <Textarea
            className={styles.formTextarea}
            placeholder="请详细描述异常情况，包括发现时间、具体位置等..."
            value={description}
            onInput={e => setDescription(e.detail.value)}
            maxlength={500}
            showConfirmBar={false}
          />
          <Text style={{ fontSize: '24rpx', color: '#86909C', marginTop: '8rpx', textAlign: 'right' }}>
            {description.length}/500
          </Text>
        </View>
      </View>

      {/* 照片上传 */}
      <View className={styles.formSection}>
        <Text className={styles.sectionTitle}>照片凭证（最多9张）</Text>
        <View className={styles.photoGrid}>
          {photos.map((photo, index) => (
            <View key={index} className={styles.photoItem}>
              <Image className={styles.photoImage} src={photo} mode="aspectFill" />
              <View
                className={styles.photoDelete}
                onClick={() => handleDeletePhoto(index)}
              >
                ×
              </View>
            </View>
          ))}
          {photos.length < 9 && (
            <View className={styles.photoAdd} onClick={handleAddPhoto}>
              <Text className={styles.photoAddIcon}>+</Text>
              <Text className={styles.photoAddText}>添加照片</Text>
            </View>
          )}
        </View>
        <View className={styles.historyHint}>
          <View className={styles.hintIcon}>i</View>
          <Text>清晰的照片有助于加快审核处理速度</Text>
        </View>
      </View>

      {/* 提交按钮 */}
      <View className={styles.submitBar}>
        <View className={`${styles.submitBtn} ${styles.secondary}`} onClick={handleReset}>
          重置
        </View>
        <View className={`${styles.submitBtn} ${styles.primary}`} onClick={handleSubmit}>
          提交上报
        </View>
      </View>
    </View>
  );
};

export default ReportAbnormalPage;
