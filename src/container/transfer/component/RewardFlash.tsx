import getTestId from 'urpay/utils/getTestId';
import Icon from 'src/components/Icons';
import Text from 'src/components/TextV2';
import {View} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import API from 'src/api';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  deliveryOption?: string;
  countryCode?: string;
  mto?: string;
  amount?: number;
  style?: any;
};

export default ({style, deliveryOption, countryCode, mto, amount}: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const [hasRewardEligibility, setRewardEligibility] = useState(false);

  useEffect(() => {
    setRewardEligibility(false);
    (async function () {
      const rewardResponse = await API.API_Calls.Games.rewardsEligibility({
        deliveryOption: deliveryOption || '',
        countryIsoCode: countryCode || '',
        mto: mto || '',
        transactionAmount: Number(amount) || 0,
      });

      if (!rewardResponse.withError) {
        setRewardEligibility(true);
      }
    })();
  }, [amount, countryCode, deliveryOption, mto]);
  return hasRewardEligibility ? (
    <View
      {...getTestId('View.df0e88c0-3a42-4ba4-b524-57bb1b29845e')}
      style={[
        {
          flexDirection: 'row',
          alignSelf: 'flex-start',
          justifyContent: 'center',
          alignItems: 'center',
        },
        style,
      ]}>
      <Icon
        {...getTestId('Icon.4cce68fe-9810-48b0-ae88-4aa977048238')}
        name={'Gift-Orange'}
        fill={AppStylesV2.content_secondary}
      />
      <Text
        {...getTestId('Text.f3cf389d-cbae-4353-b714-2031daca91cc')}
        weight={'regular'}
        color={AppStylesV2.content_secondary}>
        {t('ExcitingReward.Hint')}
      </Text>
    </View>
  ) : undefined;
};
