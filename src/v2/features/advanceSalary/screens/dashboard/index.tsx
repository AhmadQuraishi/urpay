import React, {useCallback, useEffect, useState} from 'react';

import AdvanceSalaryOnBoarding from 'src/v2/features/advanceSalary/screens/onboarding';
import RequestList from 'src/v2/features/advanceSalary/screens/requests';
import AdvanceSalaryUtils from 'src/v2/features/advanceSalary/utils/functions';
import {useStyle} from 'src/Theme/useStyle';
import Loader from 'src/v2/components/atoms/loader';
import View from 'src/v2/components/atoms/view';
import styles from './styles';

const AdvanceSalaryDashboard = () => {
  const [itemsCount, setItemsCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const getRequests = useCallback(async (invalidateCache = false) => {
    try {
      const applicationCount = await AdvanceSalaryUtils.GetApplicationList(
        {mode: 'refresh'},
        invalidateCache
      );

      setItemsCount(applicationCount?.body?.count ?? 0);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    getRequests();
  }, []);

  const viewStyle = useStyle(styles);

  return (
    <View style={viewStyle.container}>
      {isLoading ? (
        <Loader size="large" />
      ) : itemsCount > 0 ? (
        <RequestList />
      ) : (
        <AdvanceSalaryOnBoarding />
      )}
    </View>
  );
};

export default AdvanceSalaryDashboard;
