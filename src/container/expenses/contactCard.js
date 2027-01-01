// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {CircleIconView} from '../../components/CircleIconView';
import {Util} from 'urpay/utils';
import {View} from 'react-native';
import Text from '../../components/Text';
import {CheckBox} from '../../components/Checkbox';
import Card from '../../components/Card';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  item: Object,
  id: string,
  name: string,
  isSelected: boolean,
  secondRow: string,
  img?: string,
  onClick?: (id: string, isURPay: boolean) => void,
  isURPay?: boolean,
  type?: string,
  isHighlighted?: boolean,
  isExpense?: boolean, // if expense display amount
  showCheckBox?: boolean, // if not group expense do not display checkbox
  showRemoveOption?: boolean, // if user is group owner when used for showing group members
  isAlreadyAdded?: boolean,
};
export const ContactCard = React.memo(
  (props: Props) => {
    const {AppStylesV2} = useTheme();
    return (
      <Card
        onPress={props.onClick?.bind(this, props.item)}
        isDisabled={props.isAlreadyAdded}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          marginBottom: 5,
          borderColor: AppStylesV2.secondary_yellow,
          paddingHorizontal: 0,
          paddingVertical: 6,
        }}>
        <CircleIconView
          {...getTestId('CircleIconView.83100d79-4781-4ddd-8578-9043eb8df1e0')}
          type={props.img ? 'img' : 'text'}
          icon={
            props.img
              ? {name: props.img}
              : {color: AppStylesV2.content_inverted}
          }
          size={50}
          ratio={0.5}
          withUrPayLogo={props.isURPay}
          bg={Util.Functions.GetNameBgColor(props.name)}
          label={props.name}
        />
        <View
          {...getTestId('View.7cb03c3b-1147-4e71-a615-fc1413522fc9')}
          style={{
            flex: 1,
            flexDirection: 'column',
            marginStart: 10,
            paddingEnd: 20,
          }}>
          <Text
            {...getTestId('Text.15efd700-206b-4dae-8b1c-b1ef3c0f2403')}
            size={5}
            numberOfLines={1}
            weight={'regular'}
            style={{color: AppStylesV2.primary_600}}>
            {props.name}
          </Text>
          {props.secondRow ? (
            <Text
              {...getTestId('Text.9b41ffcd-d5dd-4aae-9292-f3621ce9cd28')}
              size={3}
              weight={'light'}
              style={{color: AppStylesV2.content_paragraph}}>
              {props.secondRow}
            </Text>
          ) : null}
        </View>
        {props.showCheckBox && (
          <View
            {...getTestId('View.d4b81182-8611-4434-b17f-3fd625cd2863')}
            style={{
              marginStart: 'auto',
              // flexDirection: 'row',
              alignItems: 'flex-end',
            }}>
            <CheckBox
              isActive={props.isSelected}
              color={
                props.isAlreadyAdded
                  ? AppStylesV2.content_paragraph
                  : AppStylesV2.secondary_yellow
              }
              size={25}
              id={props.id}
              style={{borderColor: AppStylesV2.border_default}}
              onClick={props.onClick?.bind(this, props.item)} // test if isAlreadyAdded then not clickable
              isDisabled={props.isAlreadyAdded}
            />
            {props.isAlreadyAdded && (
              <Text
                {...getTestId('Text.d7fdc4ff-5a0f-4dbd-973b-9a6d563d1e30')}
                style={{color: AppStylesV2.content_paragraph, fontSize: 10}}>
                Already Added
              </Text>
            )}
          </View>
        )}
      </Card>
    );
  },
  (pre, next) => pre.isSelected === next.isSelected
);
