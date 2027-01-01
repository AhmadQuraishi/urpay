// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {styles} from './style';
import {SliderModal} from '../SliderModal';
import Text from '../Text';
import type {InfoLimitsType} from './index';
import {Util} from 'urpay/utils';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  onClose: () => void,
  infoLimit: InfoLimitsType,
};
export const EnterAmount_LimitInfo = (props: Props) => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  return (
    <SliderModal
      {...getTestId('SliderModal.600e4e5f-70fc-4c0c-97c7-332ec32ba6fb')}
      onClose={props.onClose}
      isModal={true}
      showClose={true}
      bgColor={AppStylesV2.background_light}
      closeOnClickOutside={true}
      title={'Transaction Limit'}
      isCurvyHeader={true}
      heightSizes={[400]}
      selectedHeightIndex={1}>
      <View
        {...getTestId('View.f797a887-a5ee-4d41-8679-8c98ed0d1c8e')}
        style={{padding: AppStylesV2.page_padding}}>
        <Text
          {...getTestId('Text.2302ddcd-ea8a-4fec-98ae-387a6d0c8a03')}
          size={6}
          numberOfLines={4}
          weight={'regular'}
          style={{textAlign: 'left', color: AppStylesV2.content_paragraph}}>
          {t('limit.messages.1')}
        </Text>
        <View
          {...getTestId('View.f37eb3aa-f095-4bbe-8051-5f1b07013b14')}
          style={style.limitInfo_tb_container}>
          <View
            {...getTestId('View.1564cc04-c947-40c1-8384-9645208a85e3')}
            style={style.limitInfo_tb_row}>
            <Text
              {...getTestId('Text.37895a89-78ab-4d75-9de7-3f60cc1c2a23')}
              size={6}
              weight={'regular'}>
              {t('limit.groupIncome')}
            </Text>
            <Text
              {...getTestId('Text.8150dcbe-339f-4c5a-8c02-21a72a6c2554')}
              size={6}
              weight={'bold'}>
              {Util.Functions.MoneyFormat(props.infoLimit.groupInMaxLimit)}/
              {t('general.perMonth')}
            </Text>
          </View>
          <View
            {...getTestId('View.e256e2ea-2615-46cf-99be-99b5267f856a')}
            style={style.limitInfo_tb_row}>
            <Text
              {...getTestId('Text.d9d010fa-61bc-4cc2-9d05-1eb3264869ec')}
              size={6}
              weight={'regular'}>
              {t('limit.groupOutgoing')}
            </Text>
            <Text
              {...getTestId('Text.6029180b-958c-46a8-9fb5-b61e855d0aa6')}
              size={6}
              weight={'bold'}>
              {Util.Functions.MoneyFormat(props.infoLimit.groupOutMaxLimit)}/
              {t('general.perMonth')}
            </Text>
          </View>
          <View
            {...getTestId('View.389f36e4-d8d3-4b99-8d30-17bf523963b9')}
            style={style.limitInfo_tb_row}>
            <Text
              {...getTestId('Text.9ec6d216-4d10-4c23-953e-eba2173dc9b8')}
              size={6}
              weight={'regular'}>
              {t('limit.totalIn')}
            </Text>
            <Text
              {...getTestId('Text.5f79df66-d4f9-4af8-852c-c2ecee9aa6d0')}
              size={6}
              weight={'bold'}>
              {Util.Functions.MoneyFormat(props.infoLimit.walletInLimit)}/
              {t('general.perMonth')}
            </Text>
          </View>
          <View
            {...getTestId('View.63f46786-a0ba-4189-b5b0-3e1e14b79ed6')}
            style={style.limitInfo_tb_row}>
            <Text
              {...getTestId('Text.ea1582ab-fb06-4022-90ad-c18cbee3eef2')}
              size={6}
              weight={'regular'}>
              {t('limit.totalOut')}
            </Text>
            <Text
              {...getTestId('Text.f3fdd4e9-ad06-43a5-ba64-d18ae151195e')}
              size={6}
              weight={'bold'}>
              {Util.Functions.MoneyFormat(props.infoLimit.walletOutLimit)}/
              {t('general.perMonth')}
            </Text>
          </View>
        </View>
      </View>
    </SliderModal>
  );
};
