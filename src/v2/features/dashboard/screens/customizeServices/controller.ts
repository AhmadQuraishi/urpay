import {useCallback, useEffect, useState} from 'react';
import _ from 'lodash';
import AppContext, {DASHBOARD_SERVICES_KEY} from 'urpay/utils/AppContext';
import {DeviceEventEmitter} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import {useSortableServices} from '../../utils/util';

const useController = () => {
  const sortedServicesList = useSortableServices();
  const [data, setData] = useState<any[]>([]);

  const navigation = useNavigation<any>();

  const fetchData = () => {
    const dataWithKeys = sortedServicesList.map((item, index) => ({
      ...item,
      key: item.pageKey,
    }));
    setData(dataWithKeys);
  };

  const onUpdate = (newList: any[]) => {
    const updatedList = newList.map((item, newIndex) => {
      return {
        ...item,
        order: newIndex,
      };
    });
    setData(updatedList);
  };

  const saveData = useCallback((newData: any) => {
    const mappedData = {};
    newData.map((item) => {
      mappedData[item.pageKey || item.id] = item.order;
    });
    AppContext.put(DASHBOARD_SERVICES_KEY, mappedData, true, true);
  }, []);
  const goBack = () => navigation.goBack();

  const onSave = () => {
    if (data.length > 0) {
      saveData(data);
    }

    goBack();
  };

  const onReset = () => {
    AppContext.delete(DASHBOARD_SERVICES_KEY, true);
    DeviceEventEmitter.emit(DASHBOARD_SERVICES_KEY);
    fetchData();
  };

  useEffect(() => {
    if (Array.isArray(sortedServicesList) && sortedServicesList.length > 0) {
      fetchData();
    }
  }, []);

  return {data, onReset, onUpdate, onSave, goBack};
};

export default useController;
