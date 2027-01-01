// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import Text from '../TextV2';
import {useTranslation} from 'react-i18next';
import moment from 'moment';
import Icon from '../IconsV2';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';

import {Util} from 'urpay/utils/index';
type Props = {
  action: () => void,
  setForceResend: () => void,
  forceResend: boolean,
  activation: boolean,
  amount: number,
  title: string,
  resendButton: string,
};
export const OTP_ResendAction = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const [counter, setCounter] = React.useState('');
  const [isEnabled, setIsEnabled] = React.useState(false);
  const intervalVar = React.useRef();

  React.useEffect(() => {
    startCounter();
    return () => {
      if (intervalVar.current) {
        clearInterval(intervalVar.current);
      }
    };
  }, []);

  React.useEffect(() => {
    if (props.forceResend) {
      props.setForceResend(false);
      if (intervalVar.current) {
        clearInterval(intervalVar.current);
      }
      startCounter();
    }
  }, [props.forceResend]);

  const startCounter = () => {
    const time = Util.RemoteConfig.getOtpTimeoutInSec() / 60 || 2;
    const counter = moment().add(props.amount ? props.amount : time, 'minute');
    setCounter('00:00');
    
    if (intervalVar.current) {
      clearInterval(intervalVar.current);
    }
    
    intervalVar.current = setInterval(() => {
      const now = moment();
      let result = counter.diff(now);
      result = moment.duration(result);
      const seconds = result.seconds();
      const formattedSeconds =
        String(seconds).length === 1 ? `0${seconds}` : seconds;
      const minutes = result.minutes();
      
      if (seconds < 0 || minutes < 0) {
        clearInterval(intervalVar.current);
        setCounter('00:00');
        setIsEnabled(true);
      } else {
        setCounter(`${minutes}:${formattedSeconds}`);
      }
    }, 1000);
  };

  const resetCounter = () => {
    setIsEnabled(false);
    startCounter();
    props.action();
  };
  return (
    <View style={{alignItems: 'center', marginTop: 40}}>
      <Text size={'12'} color={AppStylesV2.content_paragraph}>
        {props.title ? props.title : t('VerificationCode.Hint2')}
      </Text>
      {!isEnabled ? (
        <View style={{marginTop: 15}}>
          <Text size={'42'} style={{color: AppStylesV2.content_action}}>
            {counter}
          </Text>
        </View>
      ) : (
        props.action && (
          <TouchableOpacity
            {...getTestId('VerificationCode.Link')}
            onPress={resetCounter}
            style={{marginTop: 15}}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Icon
                name={'RotateRight'}
                height={15}
                width={15}
                fill={AppStylesV2.content_action}
                style={{marginRight: 5}}
              />
              <Text size={'14'} color={AppStylesV2.content_action}>
                {props.resendButton
                  ? props.resendButton
                  : t('VerificationCode.Link')}
              </Text>
            </View>
          </TouchableOpacity>
        )
      )}
    </View>
  );
};
