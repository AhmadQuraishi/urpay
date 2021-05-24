import React from 'react';
import {View, TouchableOpacity} from 'react-native';
import style from './style';
import Card from '../Card';
import Text from '../Text';
import {AppStyles} from '../../App.style';

const Amount_Card = (props) => {
  return (
    <Card
      style={{
        width: 105,
        height: 110,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
      }}
      onPress={props.onPress}>
      <Text size={14} style={{color: AppStyles.primary_color_1}}>
        {props.topContent}
      </Text>
      <Text size={8} style={{color: AppStyles.primary_color_1}}>
        {props.bottomContent}
      </Text>
    </Card>
  );
};

export default Amount_Card;
