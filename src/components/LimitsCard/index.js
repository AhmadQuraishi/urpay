// @flow

import React, {useEffect, useState} from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';

import Card from '../CardV2';
import Text from '../Text';
import {AmountCurrency} from '../AmountCurrency';
import {ProgressBar} from '../cardsComponents/cardLimit/progressBar';
import {Util} from 'urpay/utils';
import API from 'urpay/api';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import getTestId from 'src/util/getTestId';

import styles from './style';
import deriveLimits from './deriveLimits';
import type {DerivedLimit, ConsumedLimitInput} from './deriveLimits';

type Props = {
  walletId: ?string,
  type?: 'INCOMING' | 'OUTGOING',
};

const LimitsCard = ({walletId, type = 'OUTGOING'}: Props) => {
  const {t} = useTranslation();
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const [limit, setLimit] = useState<?ConsumedLimitInput>(null);

  useEffect(() => {
    let mounted = true;
    const run = async () => {
      if (!walletId) {
        return;
      }
      try {
        const res = await API.API_Calls.ConsumerMng.getWalletConsumedLimit({
          walletId,
          transactionGroupId: 'All',
        });
        if (mounted && res && res.withError === false) {
          setLimit(res);
        }
      } catch (e) {
        // Supplementary widget: on failure just stay hidden, no error toast.
      }
    };
    run();
    return () => {
      mounted = false;
    };
  }, [walletId, type]);

  // Nothing to show until a wallet + a fetched consumption response exist.
  const hasData = limit && limit.totalMonthlyOutgoingConsumption !== undefined;
  if (!walletId || !hasData) {
    return null;
  }

  const {daily, monthly} = deriveLimits(limit, type);

  const renderAmount = (value: number, index: number, extraStyle?: any) => (
    <AmountCurrency
      index={index}
      currency={t('general.sar')}
      amount={Util.Functions.MoneyFormat(value)}
      amountColor={AppStylesV2.content_heading}
      currencyColor={AppStylesV2.content_heading}
      amountSize={14}
      currencySize={14}
      decimalSize={12}
      containerStyle={[{alignItems: 'flex-start'}, extraStyle]}
    />
  );

  const renderBlock = (
    labelKey: string,
    hinkKey: string,
    derived: DerivedLimit
  ) => {
    const totalDisplay = derived.total != null ? derived.total : derived.used;
    return (
      <View style={style.block}>
        <View style={style.statGroup}>
          <View style={style.titleRow}>
            <View style={style.dot} />
            <Text size={0} color={AppStylesV2.content_paragraph}>
              {t(labelKey)}
            </Text>
          </View>
          {renderAmount(totalDisplay, 0, style.amountSelfStart)}
        </View>

        <View style={style.usedGroup}>
          <View style={style.usedRow}>
            <Text size={0} color={AppStylesV2.content_paragraph}>
              {t(hinkKey)}
            </Text>
            {renderAmount(derived.used, 1)}
            <Text
              size={1}
              color={AppStylesV2.content_paragraph}
              style={style.slash}>
              /
            </Text>
            {derived.total != null ? (
              renderAmount(derived.total, 2)
            ) : (
              <Text size={1} color={AppStylesV2.content_paragraph}>
                —
              </Text>
            )}
          </View>

          <ProgressBar
            percentage={derived.percent}
            fillerColor={AppStylesV2.border_action}
            unfilledColor={AppStylesV2.neutrals_100}
            style={style.progressBar}
          />
        </View>
      </View>
    );
  };

  return (
    <Card
      style={style.card}
      squircleParams={{
        strokeWidth: 1,
        strokeColor: AppStylesV2.border_default,
      }}
      onPress={() => {}}
      isDisabled={true}>
      {renderBlock(
        'neopUrDash.Salaries.Hint1',
        'neopUrDash.Salaries.Hint2',
        daily
      )}
      <View style={style.divider} />
      {renderBlock(
        'neopUrDash.Salaries.Hint3',
        'neopUrDash.Salaries.Hint4',
        monthly
      )}
    </Card>
  );
};

export default (React.memo(LimitsCard): React$AbstractComponent<Props, mixed>);
