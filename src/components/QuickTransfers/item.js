// @flow
import * as React from 'react';
import {View, Image} from 'react-native';
import style from './style';
import Card from '../Card';
import Text from '../Text';
import {Util} from '../../util';
import {CircleIconView} from '../CircleIconView';
import {AppStyles} from '../../App.style';

type Props = {
  id: string,
  action: (id: any) => void,
  profileType: 'img' | 'text',
  label: string,
};
export const QuickTransfers_Item = (props: Props): any => {
  return (
    <Card
      style={style.singleItemContainer}
      onPress={props.action.bind(this, props.id)}>
      <CircleIconView
        type={props.profileType}
        size={40}
        bg={Util.Functions.GetNameBgColor(props.label)}
        label={props.label}
        style={{marginTop: -20}}
        icon={{color: AppStyles.base_color_10}}
      />
      <Text style={style.label} size={3} weight={'bold'} numberOfLines={1}>
        {props.label}
      </Text>
    </Card>
  );
};
