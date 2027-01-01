// @flow

import React from 'react';
import Text from '../../components/Text';
import {View} from 'react-native';
import {style} from './chatMessage.style';
import moment from 'moment';
import {useSelector} from 'react-redux';
import Icon from '../../components/Icons';
import {getUserConsumerId} from 'urpay/redux/redux.selectors';
import getTestId from 'src/util/getTestId';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  index: number,
  item: any,
};
export const ChatMessage = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const userConsumerId = useSelector(getUserConsumerId);
  const convertDate = (time) => {
    const momentDate = moment(time).locale('en');
    return moment(momentDate).calendar(null, {
      lastDay: '[Yesterday]',
      sameDay: '[Today]',
      nextDay: '[Tomorrow]',
      lastWeek: 'DD-MM-YYYY',
      nextWeek: 'DD-MM-YYYY',
      sameElse: 'DD-MM-YYYY',
    });
  };
  const convertTime = (time) => {
    const momentDate = moment(time);
    return momentDate.format('hh:mm');
  };
  const checkTime = (firstDate, secondDate) => {
    const momentFirstDate = moment(firstDate).isSame(moment(secondDate), 'day');
  };

  const messageUserStyle = () => {
    if (userConsumerId === props.item.from) {
      return {
        alignSelf: 'flex-end',
        backgroundColor: AppStylesV2.background_default,
        borderTopLeftRadius: 15,
        borderTopRightRadius: 0,
      };
    }
    return {
      alignSelf: 'flex-start',
      backgroundColor: AppStylesV2.background_light,
      borderTopLeftRadius: 0,
      borderTopRightRadius: 15,
    };
  };
  return (
    <View {...getTestId('View.4b39a4b6-0523-4fe6-aa12-fbf4a6bcac43')}>
      {(props.index === 0 ||
        checkTime(props.item.time, props.item.previousItem.time)) && (
        <View
          {...getTestId('View.54417689-af01-448f-b806-998363386d43')}
          style={style.mainContainer}>
          <View
            {...getTestId('View.ad8d2078-5993-40c5-97b0-31d5b6054bb3')}
            style={style.dateContainer}
          />
          <Text
            {...getTestId('Text.23debe2d-d3e8-45b1-a8bf-b5fafae7356c')}
            size={2}
            style={{color: AppStylesV2.content_inverted, textAlign: 'center'}}>
            {convertDate(props.item.time)}
          </Text>
        </View>
      )}
      <View
        {...getTestId('View.e8f3c997-0c2f-4144-8da3-00bffd7d18a5')}
        style={[
          style.chatRow,
          messageUserStyle(),
          {
            marginBottom: 8,
          },
        ]}>
        <View
          {...getTestId('View.286826bc-c911-47e9-a3ff-3a12205c522e')}
          style={{maxWidth: '80%'}}>
          <Text
            {...getTestId('Text.0ba1e3ba-d312-42e0-b2d1-1e016cf6fe94')}
            size={4.5}
            style={{
              color: AppStylesV2.content_heading,
            }}>
            {props.item.message}
          </Text>
        </View>
        <View
          {...getTestId('View.423d52f4-3f31-436a-92f2-079c219de861')}
          style={style.timeContainer}>
          <Text
            {...getTestId('Text.904de85c-24c9-46e5-ae7d-613dfab7c350')}
            size={1}
            style={{marginRight: 5, color: AppStylesV2.content_paragraph}}>
            {convertTime(props.item.time)}
          </Text>
          {props.item.from === userConsumerId && (
            <Icon
              {...getTestId('Icon.953286af-50f4-4a03-bf05-f5edcbbb92b3')}
              name={props.item.readStatus ? 'TwoTicks' : 'OneTick'}
              width={13}
              height={13}
              fill={AppStylesV2.content_paragraph}
            />
          )}
        </View>
      </View>
    </View>
  );
};
