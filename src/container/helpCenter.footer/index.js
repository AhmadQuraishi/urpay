import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, Linking, Platform} from 'react-native';
import {useTranslation} from 'react-i18next';
import {SetToast} from 'urpay/redux/redux.actions';
import API from '../../api';
import {useDispatch} from 'react-redux';
import {CardButton} from '../../components/Button.CardButton';
import {useTheme} from 'src/Theme/useTheme';

export const Footer = (props) => {
  const {AppStylesV2} = useTheme();
  const {item} = props;
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const data = [
    {
      icon: 'CallUs',
      label: t('helpCenter.ksaSupport'),
      IconWidth: 25,
      IconHeight: 25,
      action: () => callNumber('80018000'),
    },
    {
      icon: 'CallUs',
      label: t('helpCenter.intSupport'),
      IconWidth: 25,
      IconHeight: 25,
      action: () => callNumber('+96680018000'),
    },
  ];

  const callNumber = (phone) => {
    let phoneNumber = phone;
    if (Platform.OS !== 'android') {
      phoneNumber = `telprompt:${phone}`;
    } else {
      phoneNumber = `tel:${phone}`;
    }
    Linking.canOpenURL(phoneNumber)
      .then((supported) => {
        if (!supported) {
          dispatch(
            SetToast(
              API.getErrorMessage('Phone number is not available'),
              'danger'
            )
          );
        } else {
          return Linking.openURL(phoneNumber);
        }
      })
      .catch((err) => console.error(err));
  };

  const textReformat = (str) => {
    return str.split('-')[0];
  };

  const textReformat2 = (str) => {
    return str.split('-')[1];
  };

  return (
    <View
      {...getTestId('View.29303670-8279-4366-b5a0-5b5ebd09d710')}
      style={{
        backgroundColor: AppStylesV2.background_default,
        padding: 10,
        height: '100%',
      }}>
      {data.map((row, index) => {
        return (
          <View
            {...getTestId('View.0bd615ae-83ac-441c-97b5-24006b58c3e6')}
            key={`Footer-${index}`}
            style={{marginBottom: 10, justifyContent: 'space-between'}}>
            <CardButton
              {...getTestId('CardButton.61b33d0a-26fd-478c-b30a-c108d2377cc0')}
              label={row.label}
              labelAlign={'left'}
              iconName={'Phone'}
              iconSize={30}
              iconFill={AppStylesV2.secondary_yellow}
              style={{justifyContent: 'flex-start', height: 65}}
              onPress={row.action}
            />
          </View>
        );
      })}
    </View>
  );
};
