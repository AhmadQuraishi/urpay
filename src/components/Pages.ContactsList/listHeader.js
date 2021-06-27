//@flow
import {View} from 'react-native';
import Frequent from './freequent';
import style from './style';
import Text from '../Text';
import React from 'react';
import {AppStyles} from '../../App.style';
import {useTranslation} from 'react-i18next';
type Props = {
  withFreq: boolean,
};

const ListHeader = (props: Props) => {
  const {t} = useTranslation();

  return (
    <View>
      {props.withFreq && <Frequent onContactClick={props.onContactClick}/>}

      <Text
        size={5}
        weight={'regular'}
        style={{color: AppStyles.base_color_5, marginBottom: 20}}>
        {props.URPayUserDetails !== null
          ? t('sendMoney.foundInURPay')
          : t('sendMoney.yourContacts')}
      </Text>
    </View>
  );
};

export default ListHeader;
