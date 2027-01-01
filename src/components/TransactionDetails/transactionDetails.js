// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {ActionCard} from '../Cards.Action/actionCard';
import LabelValue from '../LabelValue/labelValue';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  style?: any,
  actions: {
    label: string,
    icon: string,
    action: () => void,
    iconFill?: string,
  }[],
  data: {key: string, value: string}[],
};

export const TransactionDetails = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  return (
    <View
      {...getTestId(
        'View.acbf7afb-d7a9-426b-b2d6-5aab411f7e18.' + props.mainIndex
      )}
      style={props.style}>
      <View
        {...getTestId(
          'View.429eb729-99e3-4c0b-90f9-84a7afa4d687.' + props.mainIndex
        )}>
        <LabelValue
          testIDsKey={props.mainIndex}
          data={props?.data.map((x) => ({
            label: x.key || x.key1 || x.label,
            value: x.value || x.value1,
            type: x.type,
            valueColor: AppStylesV2.content_body,
          }))}
        />
      </View>
      <View
        {...getTestId(
          'View.b0ee421e-9ada-4fa2-aab1-471e6e76840b.' + props.mainIndex
        )}
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
        {props.actions?.map((action, index) => {
          return (
            <ActionCard
              index={`${props.mainIndex}-${index}`}
              key={`Action-Card-${index}`}
              style={{marginHorizontal: 5}}
              label={action.label}
              icon={action.icon}
              action={action.action}
              iconFill={action.iconFill}
            />
          );
        })}
      </View>
    </View>
  );
};
