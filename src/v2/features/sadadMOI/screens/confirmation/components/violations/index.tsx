import React from 'react';
import {useNavigation} from '@react-navigation/core';
import {RouteProp, useRoute} from '@react-navigation/native';

import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {useViolationsData} from 'src/v2/features/sadadMOI/hooks/useViolationsData';
import {
  MOINavigationProp,
  MOIStackParamList,
} from 'src/v2/features/sadadMOI/routes/types';

const ViolationsList: React.FC = () => {

  const navigation = useNavigation<MOINavigationProp>();
  const route =
    useRoute<RouteProp<MOIStackParamList, 'SadadMOIConfirmation'>>();

  const {feeDetails} = route.params;
  const data = useViolationsData(feeDetails?.paymentsList || []);

  return (
    <>
      <CardDetails
        tailIcon={{
          name: 'EditPenII',
          type: BUTTON_TYPES.TERTIARY_DEFAULT,
          onPress: navigation.goBack,
        }}
        header={{label: {key: 'neoC&P.TraficV.Title1'}, count: data.length}}
        data={data}
      />
    </>
  );
};

export default ViolationsList;
