// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import type {BeneficiaryDataTobeSharedType} from '../sendMoney.beneficiaries.create/local.otherBanks';
import {Beneficiary_Send} from '../sendMoney.beneficiaries.send';
import {PrivateRoutes} from '../../routes/RoutesList';

import {Pages_SuccessPage} from 'urpay/components';

type Props = {
  route: {
    params: {
      id: string,
      name: string,
      data: BeneficiaryDataTobeSharedType,
    },
  },
};
export const CreateBeneficiary_Success = (props: Props) => {
  const {t} = useTranslation();
  const [showSendMoney, setShowSendMoney] = React.useState(false);
  const amount = props.route.params.amt;

  const closePage = () => {
    props.navigation.reset({
      index: 0,
      routes: [{name: PrivateRoutes.DASHBOARD.DASHBOARD}],
    });
  };
  const send = () => {
    props.navigation.push(PrivateRoutes.DASHBOARD.SEND_MONEY);
  };

  const sendMoney = () => {
    setShowSendMoney(true);
  };

  return (
    <>
      <Pages_SuccessPage
        {...getTestId('Pages_SuccessPage.796cd5f7-1672-4ed9-a27f-ef20c885967e')}
        amt={amount}
        closeAction={closePage}
        id={props.route.params.id}
        type={'beneficiary'}
        message={t('beneficiaries.messages.6')}
        name={props.route.params.data.nickName}
        actionButton={[
          {label: 'Done', action: closePage},
          {label: 'Send', action: send},
        ]}
        tabsActions={[
          ...(props.route.params.data.bankCode
            ? [{label: 'Send', action: sendMoney, icon: 'SendMoney_Menu'}]
            : []),
        ]}
      />
      {showSendMoney === true && (
        <Beneficiary_Send
          {...getTestId(
            'Beneficiary_Send.c07f0751-19e2-4408-9365-04e4314764c2'
          )}
          onClose={closePage}
          bankCode={props.route.params.data.bankCode}
          bankName={props.route.params.data.bankName}
          fullName={props.route.params.data.fullName}
          relationShip={props.route.params.data.relationship}
          iban={props.route.params.data.iban}
        />
      )}
    </>
  );
};
