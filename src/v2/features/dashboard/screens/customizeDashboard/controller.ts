import {useNavigation} from '@react-navigation/core';
import {useCallback, useEffect, useState} from 'react';
import {DeviceEventEmitter} from 'react-native';
import AppContext, {DASHBOARD_ITEMS_KEY} from 'urpay/utils/AppContext';
import {entitledDashboardItems} from '../../utils/util';

const useController = () => {
  const [data, setData] = useState<any[]>([]);
  const [isRefresh, setIsRefresh] = useState(false);
  const navigation = useNavigation<any>();

  const saveData = useCallback((newData: any) => {
    const mappedData = {};
    newData.map((item) => {
      mappedData[item.id] = item.priority;
    });
    AppContext.put(DASHBOARD_ITEMS_KEY, mappedData, true, true);
  }, []);

  const loadData = () => {
    const freshItems = entitledDashboardItems();
    setData(freshItems);
    setIsRefresh(false);
  };

  const handleDragEnd = (newData: any) => {
    const updated = newData.map((item, index) => ({
      ...item,
      priority: item.priority >= 0 ? index : item.priority,
    }));

    setData(updated);
  };

  useEffect(() => {
    loadData();
  }, [isRefresh]);

  const goBack = () => navigation.goBack();

  const onSave = () => {
    if (data.length > 0) {
      saveData(data);
    }
    goBack();
  };

  const onReset = () => {
    AppContext.delete(DASHBOARD_ITEMS_KEY, true);
    DeviceEventEmitter.emit(DASHBOARD_ITEMS_KEY);
    loadData();
  };

  return {data, onReset, onSave, handleDragEnd, goBack};
};

export default useController;
