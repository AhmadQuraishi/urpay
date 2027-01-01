// @flow

import getTestId from 'urpay/utils/getTestId';
import {useNavigation} from '@react-navigation/core';
import moment from 'moment';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {Util} from 'urpay/utils';
import ProgressBar from './progressBar';
import {Avatar} from 'src/components/Avatar';
import TextV2 from 'src/components/TextV2';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  orderStatus?: string,
  merchantLogo?: string,
  merchantName?: string,
  merchantNameAr?: string,
  incrementId?: string,
  detailsDispute?: any,
  openDispute?: any,
  orderTime?: number,
  prepTime?: number,
  handleEndTimer?: any,
  createdAt?: string,
  paidAt?: string,
  rejectedReason?: string,
  setDisabled?: (value: boolean) => void,
};

export const StatusBar: * = React.forwardRef((props: Props, ref): * => {
  const {AppStylesV2} = useTheme();
  const navigation = useNavigation();
  const {t, i18n} = useTranslation();
  const intervalVar = React.useRef(null);
  const timerRef = React.useRef(null);
  const [counter, setCounter] = React.useState(0);

  React.useEffect(() => {
    if (intervalVar.current) {
      clearInterval(intervalVar.current);
    }
    getInitialCounterValue();
  }, [props.orderStatus, props.paidAt]);
  const getInitialCounterValue = () => {
    const updateCounter = () => {
      if (!moment(props.createdAt).isValid()) {
        setCounter(300);
      }

      const now = moment();
      let updatedCounter = 0;

      if (props?.orderStatus === 'pending') {
        const createdAt = moment(props?.createdAt);
        const diff = now.diff(createdAt, 'seconds');
        updatedCounter = Math.max(0, props?.orderTime - diff);
      } else if (props?.orderStatus === 'paid') {
        const paidAt = moment(props.paidAt);
        const diff = now.diff(paidAt, 'seconds');
        updatedCounter = Math.max(0, props?.prepTime * 60 - diff);
      }
      return updatedCounter;
    };

    const initializeCounter = () => {
      const initialCounterValue = updateCounter();
      setCounter(initialCounterValue);

      intervalVar.current = setInterval(() => {
        const updatedCounter = updateCounter();

        if (updatedCounter === 0) {
          props.handleEndTimer();
          if (props.setDisabled) {
            props.setDisabled(false);
          }
          clearInterval(intervalVar.current);
        } else {
          setCounter(updatedCounter);
          if (props.setDisabled && updatedCounter > 0) {
            props.setDisabled(true);
          }
        }
      }, 1000);

      if (props.setDisabled) {
        if (props?.orderStatus === 'pending' || props?.orderStatus === 'paid') {
          const diff = moment().diff(moment(props?.createdAt), 'seconds');
          const remainingTime = Math.max(0, props?.orderTime - diff);
          props.setDisabled(remainingTime > 0);
        } else {
          props.setDisabled(false);
        }
      }
    };

    initializeCounter();
  };

  const formatTime = (time) => {
    if (isNaN(time)) {
      return '0:00';
    }
    return moment
      .utc(time * 1000)
      .local()
      .format('m:ss');
  };

  return (
    <>
      <View
        {...getTestId('View.b5ca8161-a47e-4ad1-a3ff-e06ae89051f0')}
        style={[
          {
            paddingHorizontal: 10,
            justifyContent: 'center',
            alignItems: 'center',
          },
        ]}>
        <Avatar
          name={props.merchantLogo}
          type={'img'}
          size={82}
          handleError={true}
          style={{marginBottom: 18, marginTop: 16}}
        />
        <View
          {...getTestId('View.eabbb5e9-137b-46c3-88b6-fd2da676a769')}
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            paddingVertical: 0,
          }}>
          <TextV2
            {...getTestId('TextV2.1d48aa43-2aa6-4a91-b85a-23ceeedc5f15')}
            color={AppStylesV2.content_heading}
            size={'24'}
            weight={'bold'}
            style={{textAlign: 'center'}}>
            {i18n.language === 'ar' ? props.merchantNameAr : props.merchantName}
            {/*{t(`foodPickup.ordersTitle.${props.orderStatus}`, {
              orderNo: props.incrementId,
            })}*/}
          </TextV2>
          {Util.Functions.isWaitingForNGOAcceptance(props?.orderStatus) ||
          Util.Functions.isPreparationNGOOrder(props?.orderStatus) ? (
            <TextV2
              {...getTestId('TextV2.2ad32fc9-4b5c-4717-ade7-1b7dac0e7b7c')}
              size={'16'}
              weight={'regular'}
              color={AppStylesV2.new_background_color_5}
              style={{
                textAlign: 'center',
                marginHorizontal: 15,
                marginTop: 10,
              }}>
              {formatTime(counter)}
            </TextV2>
          ) : null}
          <TextV2
            {...getTestId('TextV2.f4e005c6-f72c-4227-b6cd-f709a19ff9b6')}
            size={16}
            weight={'regular'}
            color={AppStylesV2.content_paragraph}
            style={{
              textAlign: 'center',
              marginHorizontal: 15,
              marginTop: 10,
              marginBottom: 5,
            }}>
            {t(`foodPickup.ordersMessagesV2.${props.orderStatus}`, {
              orderNo: props.incrementId,
            })}
          </TextV2>
          {props.orderStatus === 'pending' ||
          props.orderStatus === 'paid' ||
          props.orderStatus === 'accepted' ? (
            <View
              {...getTestId('View.e2646f9b-14f7-450e-a1a1-b914194f1b12')}
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                marginVertical: 20,
                marginHorizontal: 40,
                marginBottom: 25,
              }}>
              <ProgressBar
                orderStatus={props?.orderStatus}
                counterValue={counter}
                prepTime={props?.prepTime * 60}
              />
            </View>
          ) : null}
          {props.orderStatus === 'rejected' && (
            <>
              <TextV2
                {...getTestId('TextV2.c7ddb0c2-8fb4-4aa5-87ee-ffe1d876a03f')}
                size={16}
                weight={'regular'}
                color={AppStylesV2.content_paragraph}
                style={{
                  textAlign: 'center',
                  marginHorizontal: 15,
                  marginBottom: 10,
                }}>
                {props?.rejectedReason}
              </TextV2>
            </>
          )}
        </View>
      </View>
    </>
  );
});
