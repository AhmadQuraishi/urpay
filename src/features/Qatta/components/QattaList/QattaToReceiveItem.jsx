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
import type {SentExpense} from '../../api/splitwise.types';
import moment from 'moment';
import {SvgXml} from 'react-native-svg';
import {Util} from 'urpay/utils/index';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  data: SentExpense,
  icons: {},
  onAction: (data: SentExpense) => void,
};

export const QattaToReceiveItem = ({data, icons, onAction}: Props): Node => {
  const {t} = useTranslation();
  const {AppStylesV2} = useTheme();
  const icon = data.expenseIconId
    ? icons[data.expenseIconId]
    : icons['receiptItem'];

  return (
    <Card
      withShadow={true}
      style={styles.container}
      onPress={() => onAction(data)}>
      <View
        style={[
          styles.svgIconContainer,
          {
            backgroundColor: Util.Functions.GetNameBgColor(
              data.expenseIconId || 'receiptItem'
            ),
          },
        ]}>
        <SvgXml
          xml={icon?.replace(
            /stroke="#[0-9a-f]{6}"/g,
            `stroke="${AppStylesV2.isDark ? AppStylesV2.dark : AppStylesV2.light}"`
          )}
          width={22}
          height={22}
        />
      </View>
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
          {moment(data.expenseCreationTimestamp)
            .locale('en')
            .format('DD.MM.YYYY')}
        </Text>
      </View>
      <View style={styles.tail}>
        <AmountCurrency
          index={1}
          amount={data.expenseAmount}
          currency={t('general.sar')}
          amountSize={18}
          currencySize={18}
          amountColor={AppStylesV2.content_heading}
          currencyColor={AppStylesV2.content_heading}
        />
        <QattaStatus status={data.expenseStatus} />
      </View>
    </Card>
  );
};
