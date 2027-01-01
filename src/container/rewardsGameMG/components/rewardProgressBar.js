// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import Text from '../../../components/TextV2';
import {PageSpace} from '../../../components/PageSpace/pageSpace';
import {ProgressBar} from '../../../components/cardsComponents/cardLimit/progressBar';
import Icon from '../../../components/IconsV2';
import {useState} from 'react';
import {useTranslation} from 'react-i18next';
import type {SendMoneyToInternationalBeneficiaryProcessContextType} from '../../sendMoney/sendMoneyToInternationalBeneficiaryProcess';
import {MultiStepFlowContext} from '../../../components/MultiStepFlow/multiStepFlow';
import API from '../../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch} from 'react-redux';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  amount: number,
};
export const RewardProgressBar = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const [rewardsStatus, setRewardsStatus] = useState({
    blueRewardPercentage: null,
    orangeRewardPercentage: null,
    topText: t('IntGame.BlueReward1'),
    bottomText: undefined,
  });
  const multiStepContext: SendMoneyToInternationalBeneficiaryProcessContextType =
    React.useContext(MultiStepFlowContext);
  const [exchangeRate, setExchangeRate] = useState(1);

  React.useEffect(() => {
    let amnt =
      props.fromCurrency !== 'SAR' ? props.amount / exchangeRate : props.amount;
    let blueReward =
      (amnt / multiStepContext.rewardsDetails?.blueCollarMin) * 100;
    let orangeReward =
      (amnt / multiStepContext.rewardsDetails?.blueCollarMin) * 100 >= 100
        ? (amnt / multiStepContext.rewardsDetails?.whiteCollarMin) * 100
        : 0;
    setRewardsStatus({
      blueRewardPercentage: blueReward,
      orangeRewardPercentage: orangeReward,
      topText: getTopText(amnt),
      bottomText: getBottomText(amnt),
    });
  }, [props.amount, exchangeRate, props.fromCurrency]);

  React.useEffect(() => {
    getMoneyGramPriceEstimate();
  }, [props.fromCurrency]);

  const getMoneyGramPriceEstimate = async () => {
    if (props.fromCurrency === 'SAR') {
      setExchangeRate(1);
      return;
    }
    try {
      const response = await API.API_Calls.MoneyGram.estimatePriceV2({
        receiveCountry: multiStepContext.values.beneficiaryDetails.countryCode,
        deliveryOption:
          multiStepContext.values.beneficiaryDetails?.moneyGram?.deliveryOption,
        receiveCurrency:
          multiStepContext.values.beneficiaryDetails.receiverCurrency,
        sendAmount: 1,
        promoCode: '',
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      setExchangeRate(response.body.validExchangeRate);
    } catch (e) {
      console.error(e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const getTopText = (amount) => {
    if (amount >= multiStepContext.rewardsDetails?.whiteCollarMin) {
      return t('IntGame.OrangeReward2');
    } else if (amount < multiStepContext.rewardsDetails?.blueCollarMin) {
      return t('IntGame.BlueReward1', {
        amount: multiStepContext.rewardsDetails?.blueCollarMin,
      });
    } else if (amount >= multiStepContext.rewardsDetails?.blueCollarMin) {
      return t('IntGame.BlueReward2');
    } else return t('IntGame.BlueReward1');
  };

  const getBottomText = (amount) => {
    if (
      amount >= multiStepContext.rewardsDetails?.blueCollarMin &&
      amount < multiStepContext.rewardsDetails?.whiteCollarMin
    ) {
      return t('IntGame.OrangeReward1', {
        amount: multiStepContext.rewardsDetails?.whiteCollarMin,
      });
    } else return undefined;
  };

  // const result = React.useMemo(() => {
  //     if (amount.length > 0){
  //         let a = parseFloat(amount)
  //         return (a/500)*100;
  //     }
  // }, [props.amount]);

  return (
    <View {...getTestId('View.9571071e-5630-49d8-b0d0-cb9a1b29afc4')}>
      <View
        {...getTestId('View.afcf56d9-728a-4c17-b39a-353b04f623c3')}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <ProgressBar
          fillerColor={AppStylesV2.primary}
          percentage={rewardsStatus?.blueRewardPercentage}
          unfilledColor={'rgba(106, 116, 131, 0.20)'}
          style={{width: 150}}
        />
        <PageSpace
          {...getTestId('PageSpace.4e030051-e335-48c7-8e19-a0914d520dcf')}
          size={4}
          isHorizontal={true}
        />
        <Icon
          {...getTestId('Icon.c2065a81-1d9e-4663-8c10-b83e1daa225a')}
          name={'giftFilled'}
          height={26}
          width={26}
          fill={AppStylesV2.primary}
        />
        <PageSpace
          {...getTestId('PageSpace.b5857681-0d12-4771-a211-02b3540679ed')}
          size={4}
          isHorizontal={true}
        />
        <ProgressBar
          fillerColor={AppStylesV2.primary}
          percentage={rewardsStatus?.orangeRewardPercentage}
          unfilledColor={'rgba(106, 116, 131, 0.20)'}
          style={{width: 130}}
        />
        <PageSpace
          {...getTestId('PageSpace.7617980d-bca8-473e-ab15-7b2d2b3d7acf')}
          size={4}
          isHorizontal={true}
        />
        <Icon
          {...getTestId('Icon.193f27b0-5312-486b-aca2-92b876b7c834')}
          name={'GiftFilled'}
          height={26}
          width={26}
          fill={AppStylesV2.primary}
        />
      </View>
      <View
        {...getTestId('View.ace366f0-b3ef-470a-a78f-71ed43141a54')}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginVertical: 8,
        }}>
        {rewardsStatus?.topText !== undefined && (
          <Text
            {...getTestId('Text.97550df8-5702-4da9-b3f7-a474803dde5e')}
            color={AppStylesV2.content_paragraph}
            size={'12'}
            numberOfLines={2}
            style={{marginRight: 10}}>
            {rewardsStatus?.topText}
          </Text>
        )}
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.356dd026-36db-4d24-a2df-27cf06bae89e'
          )}
          onPress={props.openInfoModal}
          style={[
            {
              alignItems: 'center',
              justifyContent: 'center',
              height: 22,
              width: 22,
              backgroundColor: AppStylesV2.background_light,
              borderRadius: 22,
            },
          ]}>
          <Text
            {...getTestId('Text.a0cc1b8e-37d4-4fd7-b0bf-7bb9e567764b')}
            color={AppStylesV2.primary}
            align={'center'}
            weight={'bold'}
            size={'12'}>
            i
          </Text>
        </TouchableOpacity>
      </View>
      {rewardsStatus?.topText !== undefined && (
        <Text
          {...getTestId('Text.50b61c22-b41c-4153-93a1-8b6b056a1b96')}
          color={AppStylesV2.content_paragraph}
          size={'12'}
          numberOfLines={2}>
          {rewardsStatus?.bottomText}
        </Text>
      )}
    </View>
  );
};
