//@flow
import * as React from 'react';
import {memo} from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';

import {AmountCurrency} from 'src/components/AmountCurrency';
import {Avatar} from 'src/components/Avatar';
import Icon from 'src/components/Icons';
import {Loader} from 'src/components/Loader';
import Text from 'src/components/TextV2';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

import styles from '../transactionItem/styles';
import {useController} from './useController';
import type {Props} from './types';
import {PageSpace} from 'src/components';
import Button from "src/v2/components/atoms/button";

const PrizeItem = (props: Props): React.Node => {
  const {index, item} = props;

  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  const {loading, config, isPending, onPlayGame, title} = useController(props);
  return (
    <View style={style.container}>
      <Avatar
        name={'Diamond'}
        color={AppStylesV2.content_inverted}
        bgColor={AppStylesV2.primary_turquoise_500}
        size={42}
      />
      <View style={style.info}>
        <Text numberOfLines={1} color={AppStylesV2.content_heading} size={16}>
          {title}
        </Text>
        <AmountCurrency
          currencyColor={AppStylesV2.content_heading}
          amountColor={AppStylesV2.content_heading}
          amount={Number(item.prizeSpendingThreshold ?? 0)}
          decimalSize={12}
          currencySize={10}
          amountSize={12}
          currency={t('general.sar')}
          index={index}
          containerStyle={style.amount}
        />
        {!!config.rewardWon && (
          <View style={style.rewardWon}>
            <AmountCurrency
              currencyColor={config.colors.subTitle}
              amountColor={config.colors.subTitle}
              amount={Number(config.rewardWon ?? 0)}
              decimalSize={12}
              currencySize={10}
              amountSize={12}
              currency={t('general.sar')}
              index={index}
              containerStyle={style.amount}
            />
            <PageSpace size={2} isHorizontal />
            <Text color={config.colors.subTitle} size={12}>
              {t('neoCards.RewardType.Label2')}
            </Text>
          </View>
        )}
        {!!config.subTitle && (
          <Text color={config.colors.subTitle} size={12}>
            {config.subTitle}
          </Text>
        )}
      </View>
      {isPending && !config.rewardWon ? (
        <Button
          label={`${t('PlayV.Button')} (1/1)`}
          type={'secondary_default'}
          appearance={'button_small'}
          onPress={onPlayGame}
        />
      ) : config.title ? (
        <View style={[style.statusView, {backgroundColor: config.colors.bg}]}>
          <Icon
            fill={config.colors.content}
            name={config.icon}
            width={12}
            height={12}
            style={{marginRight: 2}}
          />
          <Text size={12} color={config.colors.content} weight={'light'}>
            {config.title}
          </Text>
        </View>
      ) : null}
      <Loader visible={loading} />
    </View>
  );
};

export default memo(PrizeItem);
