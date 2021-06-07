import * as React from 'react';
import {View} from 'react-native';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import Icon from '../../components/Icons';
import style from './style';
import {useTranslation} from 'react-i18next';

export const Footer = (props) => {
  const {item} = props;
  const {t} = useTranslation();
  const data = [
    {
      icon: 'CallUs',
      label: t('helpCenter.callUs'),
      IconWidth: 25,
      IconHeight: 25,
    },
    {
      icon: 'SendRequest',
      label: t('helpCenter.sendreq'),
      IconWidth: 25,
      IconHeight: 25,
    },
    {
      icon: 'WhatsApp',
      label: t('helpCenter.whatsapp'),
      IconWidth: 25,
      IconHeight: 20,
    },
  ];
  return (
    <View style={style.footer}>
      <View style={style.footerHeadContainer}>
        <Text style={{color: AppStyles.base_color_10}} weight={'bold'} size={5}>
          {t('helpCenter.messages.3')}
        </Text>
      </View>
      {data.map((row) => {
        return (
          <View style={style.footerlinksContainer}>
            <View
              style={{
                flexDirection: 'row',
                maxWidth: '80%',
                justifyContent: 'space-evenly',
                alignItems: 'center',
              }}>
              <Icon
                style={{marginRight: 15}}
                name={row.icon}
                width={row.IconWidth}
                height={row.IconHeight}
                fill={'#fff'}
              />
              <Text
                style={{color: AppStyles.base_color_10, flex: 2}}
                weight={'bold'}
                size={5}>
                {row.label}
              </Text>
            </View>
            <Icon name={'Next'} width={10} height={10} fill={'#fff'} />
          </View>
        );
      })}
    </View>
  );
};
