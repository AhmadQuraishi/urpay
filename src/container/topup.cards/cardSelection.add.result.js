// @flow
import * as React from 'react';
import {AppState, View} from 'react-native';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import Icon from '../../components/Icons';
import style from './cardSelection.style';
import {Util} from '../../util';
import Card from '../../components/Card';

type Props = {
  icon: () => void,
  messages: () => void,
};
export const _AddCardResult = (props: Props) => {
  return (
    <View style={{width: '100%', paddingRight: 20}}>
      <Card
        style={{
          width: '98%',
          backgroundColor: '#56A3A6',

          borderRadius: 20,
        }}>
        <View
          style={{
            width: 350,
            height: 250,
            alignSelf: 'center',
            marginTop: -40,
          }}>
          {props.icon()}
        </View>
        <View
          style={{
            alignSelf: 'center',
            justifyContent: 'center',
            marginTop: -60,
          }}>
          <Text
            size={9}
            weight={'bold'}
            style={{color: 'white', textAlign: 'center'}}>
            {props.message()}
          </Text>
          <View style={{justifyContent: 'center'}} />
          <Text
            size={6}
            weight={'regular'}
            style={[
              style.bigText,
              {marginBottom: 10, color: 'white', textAlign: 'center'},
            ]}>
            {Util.Functions.DateTimeFormat(new Date(), true)}
          </Text>
        </View>
      </Card>
    </View>
  );
};
