// @flow
import React from 'react';
import {View} from 'react-native';
import {Avatar} from 'src/components/Avatar';
import Card from 'src/components/CardV2';
import type {Node} from 'react';
import Text from 'src/components/TextV2/TextV2';
import {AmountCurrency} from 'src/components/AmountCurrency';
import {styles} from './qattaItem.style';
import {QattaStatus} from './QattaStatus';
import {PageSpace} from 'urpay/components';
import {useTranslation} from 'react-i18next';
import type {ReceivedExpenseQatta} from '../../api/splitwise.types';
import moment from 'moment';
import {useGetQattaMemberName} from '../../hooks/useGetQattaMemberName';
import {Util} from 'urpay/utils/index';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  data: ReceivedExpenseQatta,
  onAction: (data: ReceivedExpenseQatta) => void,
};

export const QattaToPayItem = ({data, onAction}: Props): Node => {
  const {t} = useTranslation();
  const {getQattaMemberName} = useGetQattaMemberName();
  const _payToName = getQattaMemberName(
    data.payToMobile,
    data.isPayToNameMasked,
    data.payToFirstName,
    data.payToLastName,
    data.payToNickName,
    true
  );
  const {AppStylesV2} = useTheme();

  return (
    <Card
      withShadow={true}
      style={styles.container}
      onPress={() => onAction(data)}>
      <Avatar
        size={42}
        disabled={true}
        bgColor={Util.Functions.GetNameBgColor(_payToName)}
        name={
          data.payToPartyProfilePicture
            ? Util.Functions.GetProfileImageURI(data.payToPartyProfilePicture)
            : _payToName
        }
        type={data.payToPartyProfilePicture ? 'img' : 'text'}
      />
      <View style={styles.content}>
        <Text
          weight="regular"
          size="16"
          color={AppStylesV2.content_heading}
          numberOfLines={1}>
          {data.expenseName}
        </Text>
        <PageSpace size={5} />
        <Text
          weight="regular"
          size="12"
          color={AppStylesV2.content_paragraph}
          numberOfLines={1}>
          {_payToName} |
          {' ' +
            moment(data.expenseCreationTimestamp)
              .locale('en')
              .format('DD.MM.YYYY')}
        </Text>
      </View>
      <View style={styles.tail}>
        <AmountCurrency
          index={1}
          amount={data.shareAmount}
          currency={t('general.sar')}
          amountSize={18}
          currencySize={18}
          amountColor={AppStylesV2.content_heading}
          currencyColor={AppStylesV2.content_heading}
        />
        <QattaStatus status={data.shareStatusCategory} />
      </View>
    </Card>
  );
};
