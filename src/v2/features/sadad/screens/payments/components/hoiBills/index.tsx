import React from 'react';

import EmptyView from 'src/v2/components/molecules/emptyView';
import {useNavigation} from '@react-navigation/native';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

const HOIBillsView = () => {
  const navigation = useNavigation<any>();

  return (
    <EmptyView
      iconName={'BillIssue'}
      titleKey={{key: 'IntBills.EmptyTitle'}}
      subTitleKey={{key: 'IntBills.Empty.Description'}}
      cta={{
        label: {key: 'OneTimePayment.Button'},
        onPress: () =>
          navigation.navigate(PrivateRoutes.HOI_BILLS.ROOT, {
            screen: PrivateRoutes.HOI_BILLS.COUNTRY,
          }),
      }}
    />
  );
};

export default React.memo(HOIBillsView);
