// @flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import Text from '../Text';
import {useTranslation} from 'react-i18next';
import moment from 'moment';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'urpay/utils/index';

type Props = {
  action: () => void,
  setForceResend: () => void,
  forceResend: boolean,
  activation: boolean,
  amount: number,
  fullAmount: string,
  title: string,
  resendButton: string,
};
export const OTP_ResendAction = ({activation = false, ...props}: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const [counter, setCounter] = React.useState('');
  const [isEnabled, setIsEnabled] = React.useState(false);
  const intervalVar = React.useRef();

  React.useEffect(() => {
    startCounter();
  }, []);

  React.useEffect(() => {
    if (props.forceResend) {
      props.setForceResend(false);
      clearInterval(intervalVar.current);
      startCounter();
    }
  }, [props.forceResend]);
  const startCounter = () => {
    let fullAmount = props.fullAmount && props.fullAmount.split(':');
    let counter;
    const time = Util.RemoteConfig.getOtpTimeoutInSec() / 60 || 2;
    props.fullAmount
      ? (counter = moment().add({
          minutes: fullAmount[0],
          seconds: fullAmount[1],
        }))
      : (counter = moment().add(props.amount ? props.amount : time, 'minutes'));
    setCounter('00:00');
    intervalVar.current = setInterval(() => {
      const now = moment();
      let result = counter.diff(now);
      result = moment.duration(result);
      const seconds = result.seconds();
      const minutes = result.minutes();
      setCounter(`${minutes}:${seconds}`);

      if (seconds < 0) {
        clearInterval(intervalVar.current);
        setCounter('00:00');
        setIsEnabled(true);
      }
    }, 1000);
  };

  const resetCounter = () => {
    setIsEnabled(false);
    startCounter();
    props.action();
  };
  return (
    <View style={{alignItems: 'center', marginTop: activation ? 0 : 40}}>
      <Text
        size={7}
        style={{color: AppStylesV2.content_paragraph, textAlign: 'center'}}>
        {activation === true
          ? t('beneficiaries.bankConfirm.remainingTime', {time: counter})
          : props.title
            ? props.title
            : t('general.timeRemaining')}
      </Text>
      {activation === true ? null : (
        <Text size={5} style={{color: AppStylesV2.content_paragraph}}>
          {counter}
        </Text>
      )}
      <TouchableOpacity
        {...getTestId('resend-otp')}
        onPress={resetCounter}
        disabled={isEnabled === false}
        style={{marginTop: 15, opacity: isEnabled === false ? 0.5 : 1}}>
        {activation === true ? null : (
          <Text size={7} color={AppStylesV2.secondary_yellow}>
            {props.resendButton ? props.resendButton : t('general.resend')}
          </Text>
        )}
      </TouchableOpacity>
      {/*<Button*/}
      {/*  label={t('general.resend')}*/}
      {/*  action={resetCounter}*/}
      {/*  disabled={isEnabled === false}*/}
      {/*  type={'primary'}*/}
      {/*  style={{maxWidth: 200, marginTop: 25}}*/}
      {/*/>*/}
    </View>
  );
};