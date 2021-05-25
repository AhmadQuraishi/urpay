import React from 'react';
import {StyleSheet, View} from 'react-native';
import style from './style';
import Card from '../Card/index';
import {AppStyles} from '../../App.style';
import Text from '../Text';
import {Util} from '../../util';

type Props = {
  style?: *,
  firstRow: {leftValue: string, rightValue: String},
  secRow: {leftValue: string, rightValue: String},
  currency: string,
};

const Cards_Transaction = (props: Props) => {
  const {firstRow, secRow} = props;
  return (
    <Card style={[style.basicCard, props.style]}>
      <View style={style.border}>
        <View style={style.sameLine}>
          <Text
            size={5}
            weight={'regular'}
            style={{color: AppStyles.primary_color_2}}>
            {firstRow.leftValue}
          </Text>
          <Text
            size={2}
            weight={'light'}
            style={{color: AppStyles.base_color_5}}>
            {firstRow.rightValue}
          </Text>
        </View>
      </View>
      <View style={style.sameLine}>
        <View>
          <Text
            size={2}
            weight={'light'}
            style={{color: AppStyles.content_heading_color_3}}>
            {secRow.leftLabel}
          </Text>
          <Text
            size={5}
            weight={'regular'}
            style={{color: AppStyles.base_color_2}}>
            {secRow.leftValue}
          </Text>
        </View>
        <Text
          size={8}
          weight={'regular'}
          style={{color: AppStyles.base_color_1}}>
          {Util.Functions.MoneyFormat(secRow.rightValue)} {props.currency}
        </Text>
      </View>
    </Card>
  );
};

Cards_Transaction.defaultProps = {
  currency: 'SAR',
};
export default Cards_Transaction;
