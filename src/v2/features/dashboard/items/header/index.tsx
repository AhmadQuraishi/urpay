import React from 'react';
import ProfileBalance from './dashboardBalance';
import ProfileActions from './dashboardActions';
import {View} from 'react-native';
import styles from './styles';
const DashboardSummary = () => {
  return (
    <View style={styles.container}>
      <ProfileBalance />
      <ProfileActions />
    </View>
  );
};

export default DashboardSummary;
