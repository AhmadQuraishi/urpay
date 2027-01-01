// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useNavigation} from '@react-navigation/core';
import {ModalRoutes, PrivateRoutes} from '../../routes/RoutesList';
import {SendMoney_Item} from './sendMoneyItem';

type Props = {
  id: string,
  index: number,
  countryCode: string,
  bankName: string,
  name: string,
  refreshBeneficiaries: () => void,
  status: boolean,
};

export const SendMoneyToLocalBeneficiaryItem = (props: Props): React.Node => {
  const navigation = useNavigation();

  const navigateToTransfer = () => {
    navigation.navigate(
      PrivateRoutes.DASHBOARD.SEND_MONEY_TO_LOCAL_BENEFICIARY_TRANSFER,
      {beneficiaryId: props.id}
    );
  };

  // TODO: check this flow for local
  const activateBeneficiary = () => {
    navigation.navigate(ModalRoutes.TRANSFERS.ACTIVATE_BENEFICIARY, {
      beneficiaryId: props.id,
      refreshBeneficiaries: props.refreshBeneficiaries,
    });
  };

  return (
    <>
      <SendMoney_Item
        {...getTestId('SendMoney_Item.88a7acaf-41a6-4a9a-9a8c-ae7ae679842c')}
        id={props.id}
        index={props.index}
        name={props.name}
        countryCode={props.countryCode}
        secondRow={props.bankName}
        type={'LOCAL'}
        onPress={
          props.status === 'PENDING' ? activateBeneficiary : navigateToTransfer
        }
        refreshBeneficiaries={props.refreshBeneficiaries}
        status={props.status}
      />
    </>
  );
};
