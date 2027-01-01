// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { View } from 'react-native';
import { Util } from 'urpay/utils';

import { AppStylesV2 } from 'src/AppV2.style';
import { useTranslation } from 'react-i18next';
import LabelValue from 'src/components/LabelValue/labelValue';
import { Dashboard_HeaderText } from 'src/container/dashboard/headerText';
import CardV2 from 'src/components/CardV2';
import LabelValueV2 from 'src/components/LabelValueV2';

type Props = {};
export const PaymentDetails = (props: Props): React.Node => {
  const { t } = useTranslation();
  React.useEffect(() => {
    return () => {};
  }, []);

  const data = [
    {
      label: t('foodPickup.cart.amount'),
      value: Util.Functions.MoneyFormat(
        props?.payment?.summary?.total_price_before_discount
      ),
      currency: t('general.sar'),
      type: 'amount',
      amountBold: true,
    },
    {
      label: 'line',
      value: '',
    },
    {
      label: t('foodPickup.vat'),
      value: t('foodPickup.InclusiveOfVAT'),
      itemColor: AppStylesV2.content_paragraph,
      amountBold: true,
    },
    {
      label: 'line',
      value: '',
    },
    {
      label: t('foodPickup.totalAmount'),
      value: Util.Functions.MoneyFormat(
        props?.payment?.summary?.total_price_after_discount
      ),
      currency: t('general.sar'),
      type: 'amount',
      amountSize: 24,
      size: '24',
    },
  ];
  const discountData = [
    {
      label: t('foodPickup.cart.amount'),
      value: Util.Functions.MoneyFormat(
        props?.payment?.summary?.total_price_before_discount
      ),
      currency: t('general.sar'),
      type: 'amount',
      amountBold: true,
    },
    {
      label: 'line',
      value: '',
    },
    {
      label: t('FoodPickup.Discount', 'Discount'),
      value: Util.Functions.MoneyFormat(
        props?.payment?.summary?.total_discount
      ),
      currency: t('general.sar'),
      type: 'discount',
      valueColor: AppStylesV2.content_positive,
    },
    {
      label: 'line',
      value: '',
    },
    {
      label: t('foodPickup.vat'),
      value: t('foodPickup.InclusiveOfVAT'),
      itemColor: AppStylesV2.content_paragraph,
      amountBold: true,
    },
    {
      label: 'line',
      value: '',
    },
    {
      label: t('foodPickup.totalAmount'),
      value: Util.Functions.MoneyFormat(
        props?.payment?.summary?.total_price_after_discount
      ),
      currency: t('general.sar'),
      type: 'amount',
      amountSize: 24,
      size: 24,
    },
  ];
  //const summery = () => props.payment.summary.total_discount !== 0 ? dataWithDiscount : data;

  return (
    <View
      {...getTestId('View.3bea342d-edbf-4986-b3e1-62970ced2dda')}
      style={[
        {
          paddingHorizontal: 20,
        },
      ]}
    >
      <CardV2 {...getTestId('CardV2.b864c25b-500a-4c49-8380-600d4b942eff')}>
        <LabelValueV2
          {...getTestId('LabelValueV2.41fbfd9b-4bd1-4f68-9989-8c950524b9db')}
          data={
            props.payment?.summary?.total_discount !== 0 ? discountData : data
          }
          withDiscount={props.payment?.summary?.total_discount !== 0}
          valueColor={AppStylesV2.content_heading}
          keyColor={AppStylesV2.content_paragraph}
          columnFormat={true}
        />
      </CardV2>
    </View>
  );
};
