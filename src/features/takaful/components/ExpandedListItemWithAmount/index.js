// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {Fragment, useCallback} from 'react';
import {View} from 'react-native';
import CardV2 from 'src/components/CardV2';
import {PageSpace} from 'src/components/PageSpace';

import {Util} from 'src/util';
import {useTheme} from 'src/Theme/useTheme';
import { ListItem } from './item';

type Props = {
  data: Array<Object>,
  style?: any,
  onPress: (...any[]) => any,
  changeCardColor?: boolean,
  listContainerStyle?: any,
  marignBottomSize?: number,
  selectedItem: Object,
  children?: any,
  bottomLeftTextType?: 'text' | 'amount',
};
export const ExpandedList_ItemWithAmount = ({changeCardColor = false, bottomLeftTextType = 'text', ...props}: Props) => {
  const getItemStyleStatus = useCallback(
    (item) => {
      return changeCardColor && item?.id === props.selectedItem?.id;
    },
    [props.selectedItem]
  );

  const onPress = (item) => {
    Util.Functions.LayoutAnimation('easeInEaseOut');
    props.onPress(item);
  };

  const {AppStylesV2} = useTheme();

  return (
    <View
      {...getTestId('View.c4745885-ba50-4995-b989-537828632b18')}
      style={[props.listContainerStyle]}>
      {props.data.map((item, index) => (
        <Fragment
          {...getTestId('Fragment.69d4c1f0-f37a-4c79-8aab-9f15036d1656')}
          key={`List_ItemWithAmount-${index}`}>
          <CardV2
            {...getTestId(
              'CardV2.4abab08e-b989-4c61-8b12-aaa950493c89.' + index
            )}
            index={index}
            style={[props.style]}
            backgroundColor={
              getItemStyleStatus(item) && props?.withChildComponent
                ? props?.childColor
                : AppStylesV2.background_light
              // getItemStyleStatus(item)
              //   ? AppStylesV2.background_default
              //   : AppStylesV2.background_light
            }
            isSelected={
              !props?.withChildComponent ? getItemStyleStatus(item) : null
            }
            onPress={onPress.bind(this, item)}
            withShadow={!getItemStyleStatus(item)}>
            <ListItem
              {...getTestId(
                'List_ItemWithAmount_Item.e85b610a-b6ef-405c-bf74-ee3116418341'
              )}
              key={`List_ItemWithAmount_Item.${index}`}
              index={index}
              bottomLeftTextType={props?.bottomLeftTextType}
              item={item}
              isSelected={getItemStyleStatus(item)}
              {...props}
            />
          </CardV2>
          <PageSpace
            {...getTestId('PageSpace.e53be3d5-48e9-4c1c-9f8d-0789af1b9f5d')}
            size={props.marignBottomSize ?? 8}
          />
        </Fragment>
      ))}
    </View>
  );
};
