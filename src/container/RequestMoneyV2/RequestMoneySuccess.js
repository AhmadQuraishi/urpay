// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {useContext} from 'react';
import {Dimensions, View} from 'react-native';
import {SuccessScreenV2} from 'src/components/SuccessScreen';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';
import {Util} from 'urpay/utils/index';

const RequestMoneySuccess = () => {
  const multiStepContext = useContext(MultiStepFlowContext);
  const {t} = useTranslation();
  const navigation = useNavigation();
  return (
    <View
      {...getTestId('View.e76e2814-b47c-4d06-a3fe-dfd04ddcf011')}
      style={{
        width: '100%',
        height: '100%',
      }}>
      <SuccessScreenV2
        {...getTestId('SuccessScreenV2.cb6d83f3-9b9d-4517-996b-2dd786873d17')}
        pageLabel={t('MoneyRequest.Label')}
        description={{text: t('MoneyRq.ReqMoney.Des')}}
        amount={
          multiStepContext?.totalAmount ||
          multiStepContext?.multiContactData?.total ||
          0
        }
        contentStyle={
          Util.Functions.IsIOS() && {
            top: Dimensions.get('screen').width * 0.12,
          }
        }
        opacityViewStyle={{paddingHorizontal: 0}}
        title={t('SuccessMsg.Title')}
        btn={{
          label: t('general.done'),
          action: () => navigation.goBack(),
        }}
        buttonContainer={{
          justifyContent: 'flex-end',
          height: Dimensions.get('screen').height * 0.15,
        }}
        lottieViewStyle={{
          top: Util.Functions.IsIOS() ? -28 : -45,
        }}
      />
    </View>
  );
};

export default RequestMoneySuccess;
