import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View, StyleSheet} from 'react-native';
import Button from '../../../../components/ButtonV2';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

const NotificationsTabs = ({tabs, activeTab, handleTabChange}) => {
  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const renderTab = ({item}) => {
    const isActive = item.id === activeTab;

    const buttonProps = {
      textColor: AppStylesV2.content_paragraph,
      type: isActive ? 'primary' : 'transparent',
      size: 'medium',
      fontStyle: {fontSize: 14},
      label: item.name,
      action: () => handleTabChange(item.id),
      style: {},
      cornerRadius: 12,
    };

    return <Button {...buttonProps} />;
  };

  return (
    <View style={[styles.container]}>
      {tabs.map((tab, index) => (
        <View
          {...getTestId('View.e067ec5f-86f4-4c34-aed8-ac26a864e078.' + index)}
          key={`HeaderWithTab-${tab.id}`}
          style={styles.tab}>
          {renderTab({item: tab})}
        </View>
      ))}
    </View>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      backgroundColor: AppStylesV2.background_gray_10,
      marginBottom: 12,
      marginHorizontal: 16,
      marginTop: 24,
      borderRadius: 16,
      padding: 4,
    },
    tab: {
      flex: 1,
    },
  });

export default NotificationsTabs;
