import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';
import classnames from 'classnames';

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  growth?: number;
  gradient?: string;
  icon?: string;
  onClick?: () => void;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  unit,
  growth,
  gradient = 'linear-gradient(135deg, #165DFF 0%, #4080FF 100%)',
  icon,
  onClick
}) => {
  const growthText = growth !== undefined
    ? `${growth >= 0 ? '+' : ''}${growth.toFixed(1)}%`
    : null;

  return (
    <View
      className={classnames(styles.statCard, onClick && styles.clickable)}
      style={{ background: gradient }}
      onClick={onClick}
    >
      {icon && <View className={styles.icon}>{icon}</View>}
      <View className={styles.content}>
        <View className={styles.title}>{title}</View>
        <View className={styles.valueRow}>
          <Text className={styles.value}>{value}</Text>
          {unit && <Text className={styles.unit}>{unit}</Text>}
        </View>
        {growthText && (
          <View
            className={classnames(
              styles.growth,
              growth !== undefined && growth >= 0 ? styles.positive : styles.negative
            )}
          >
            {growthText} 较昨日
          </View>
        )}
      </View>
    </View>
  );
};

export default StatCard;
