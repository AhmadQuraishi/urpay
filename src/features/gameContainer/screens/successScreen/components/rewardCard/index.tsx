import {t} from 'i18next';
import React from 'react';
import {View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import {TextV2} from 'urpay/components';
import styles from './styles';
import {RewardsType} from '../..';
import Config from 'src/features/gameContainer/utils/config';
import FastImage from 'react-native-fast-image';
import {AmountCurrency} from 'src/components/AmountCurrency';

type Props = {
  rewardType: RewardsType;
  showImage?: boolean;
  rewardTitle: string;
};
const RewardCard = ({rewardType, rewardTitle, showImage}: Props) => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  const instance = Config.getInstance();

  if (showImage) {
    return (
      <View
        style={[
          style.container,
          {
            backgroundColor:
              rewardType === RewardsType.CASH
                ? AppStylesV2.primary_turquoise
                : AppStylesV2.secondary_purple,
          },
        ]}>
        <View style={style.imageCard}>
          <FastImage
            source={{uri: instance.getImageUrl('rewardsScreenCover')}}
            style={{
              flex: 1,
            }}
          />
        </View>
      </View>
    );
  }

  return (
    <View
      style={[
        style.container,
        {
          backgroundColor:
            rewardType === RewardsType.CASH
              ? AppStylesV2.primary_turquoise
              : AppStylesV2.secondary_purple,
        },
      ]}>
      <View style={style.card}>
        <TextV2
          size="16"
          align="center"
          numberOfLines={2}
          color={
            rewardType === RewardsType.CASH
              ? AppStylesV2.new_color_72
              : AppStylesV2.content_inverted
          }
          weight="bold">
          {t('AdhaEid.Unlocked.Title3')}
        </TextV2>

        <AmountCurrency
          currency={t('general.sar')}
          index={0}
          amount={rewardTitle}
          amountColor={AppStylesV2.content_inverted}
          currencyColor={AppStylesV2.content_inverted}
          amountSize={42}
          currencySize={32}
          style={{alignSelf: 'center'}}
          amountStyle={{marginTop: 4}}
        />

        <TextV2
          size="10"
          align="center"
          numberOfLines={2}
          color={
            rewardType === RewardsType.CASH
              ? AppStylesV2.new_color_72
              : AppStylesV2.content_inverted
          }>
          {t('AdhaEid.Opened.Description2')}
        </TextV2>
      </View>
    </View>
  );
};

export default RewardCard;
