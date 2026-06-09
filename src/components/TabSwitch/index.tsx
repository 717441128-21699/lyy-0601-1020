import React from 'react';
import { View, Text } from '@tarojs/components';
import styles from './index.module.scss';
import classnames from 'classnames';

interface TabSwitchProps {
  tabs: { key: string; label: string }[];
  activeKey: string;
  onChange: (key: string) => void;
}

const TabSwitch: React.FC<TabSwitchProps> = ({ tabs, activeKey, onChange }) => {
  return (
    <View className={styles.tabContainer}>
      {tabs.map((tab) => (
        <View
          key={tab.key}
          className={classnames(
            styles.tabItem,
            activeKey === tab.key && styles.active
          )}
          onClick={() => onChange(tab.key)}
        >
          <Text className={classnames(
            styles.tabText,
            activeKey === tab.key && styles.activeText
          )}>
            {tab.label}
          </Text>
          {activeKey === tab.key && <View className={styles.indicator} />}
        </View>
      ))}
    </View>
  );
};

export default TabSwitch;
