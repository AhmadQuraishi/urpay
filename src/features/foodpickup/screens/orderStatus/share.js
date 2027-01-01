// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import Icon from 'src/components/Icons';
import i18n from 'src/i18next/i18n';
import {Util} from 'urpay/utils';
import moment from 'moment/moment';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  orderDetails?: {},
};

export const Share: * = React.forwardRef((props: Props, ref): * => {
  const {AppStylesV2} = useTheme();
  const order = props?.order;
  const serial = order?.serial.split('-');

  const shareMessageDependOnStatus = () => {
    let titleMessage = i18n?.t(`foodPickup.shareTitle.${order?.status}`, {
      orderNo:
        i18n.language === 'ar'
          ? `${serial[1]}-${serial[0]}`
          : `${serial[0]}-${serial[1]}`,
    });
    if (Util.Functions.isCanceledNGOOrder(order?.status)) {
      return {
        title: i18n?.t(`foodPickup.shareTitle.${order?.status}`, {
          orderNo:
            i18n.language === 'ar'
              ? `${serial[1]}-${serial[0]}`
              : `${serial[0]}-${serial[1]}`,
        }),
        cancelReason: `${i18n?.t('foodPickup.shareCancelataionReason')}\n ${
          order?.userCancelMessage
        }\n`,
        thankMessage: '',
      };
    }

    return {
      title: titleMessage,
      cancelReason: '',
      thankMessage: i18n?.t('foodPickup.shareText5'),
    };
  };

  const share = () => {
    const messagesDependonStatus = shareMessageDependOnStatus();
    Util.Functions.Share(`
${messagesDependonStatus.title}\n
${i18n?.t('foodPickup.merchantName')} ${
      i18n.language === 'ar' ? order?.merchantNameAr : order?.merchantName
    }\n
${i18n?.t('foodPickup.orderItems')}\n${order?.orderDetails?.map((elm) => {
      return `${elm.menuQuantity || elm.summary.qty}X - ${
        i18n.language === 'ar' ? elm.menuNameAr : elm.menuName
      } - ${elm.menuPrice} ${i18n?.t('foodPickup.sar')}\n`;
    })}
${i18n?.t('foodPickup.totalAmount')} ${order?.totalAmount} ${i18n?.t(
      'foodPickup.sar'
    )}\n
${i18n?.t('foodPickup.orderDate')}${Util.Functions.FormatDateRelativeToToday2(
      moment.utc(order?.createdAt).local()
    )} - ${moment(moment.utc(order?.createdAt).local()).format('hh:mm A')}\n
${messagesDependonStatus?.thankMessage}`);
  };

  return (
    <TouchableOpacity
      {...getTestId('TouchableOpacity.2f931e96-5dde-41a1-8441-8624e7885a37')}
      onPress={share}
      style={{
        marginVertical: 38,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <View
        {...getTestId('View.ba03acdf-dad2-4309-ae27-8b57bc0745cd')}
        style={{
          width: 56,
          height: 56,
          borderRadius: 56,
          backgroundColor: AppStylesV2.background_light,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Icon
          {...getTestId('Icon.9146e093-e64e-4499-af98-074442c03000')}
          name="Share"
          width={20}
          height={20}
          fill={AppStylesV2.primary}
        />
      </View>
    </TouchableOpacity>
  );
});
