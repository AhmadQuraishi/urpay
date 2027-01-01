// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';
import Button from '../../components/ButtonV2';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {SuccessNewContainer} from '../../components/SuccessNewContainer';
import {useTheme} from 'src/Theme/useTheme';
import {AmountCurrency} from '../AmountCurrency';

type Props = {};
export const RequestMoneyResult = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const multiStepContext = React.useContext(MultiStepFlowContext);

  return (
    <View
      {...getTestId('View.93fdb62f-2401-4559-a203-8f1b1a6872b2')}
      style={{
        height: AppStylesV2.modalHeight * 0.7,
        justifyContent: 'space-between',
        marginTop: 50,
      }}>
      <SuccessNewContainer
        {...getTestId(
          'SuccessNewContainer.8b31f936-7825-47a4-8b6d-4538a56415aa'
        )}
        messageStyle={{marginTop: 30}}
        message={t('kidDashboard.requestMoney.resultDesc')}
        title={
          <AmountCurrency
            amount={multiStepContext.contextData.total}
            index={0}
            currency={t('general.sar')}
            amountSize={32}
            currencySize={32}
            amountStyle={{fontWeight: 'bold'}}
            currencyStyle={{fontWeight: 'bold'}}
            amountColor={AppStylesV2.content_body}
            currencyColor={AppStylesV2.content_body}
            style={{marginTop: 5}}
          />
        }
      />
    </View>
  );
};
