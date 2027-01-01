// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, TouchableOpacity, Animated, FlatList} from 'react-native';
import Text from '../TextV2';
import {Util} from 'urpay/utils';
import {PageSpace} from '../PageSpace/pageSpace';
import {ActivityIndicator} from '../ActivityIndicator';
import Icon from '../IconsV2';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
type Props = {
  children: any,
  withHideAction: boolean,
  hideColor?: string,
  onExpand?: (boolean) => void,
};
export const ExpandingListWrapper = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const [expand, setExpand] = React.useState(false);
  const {t, i18n} = useTranslation();
  const expandAction = () => {
    Util.Functions.LayoutAnimation('easeInEaseOut');
    setExpand(true);
    props.onExpand ? props.onExpand(true) : null;
  };

  const collapseAction = () => {
    Util.Functions.LayoutAnimation('easeInEaseOut');
    setExpand(false);
    props.onExpand ? props.onExpand(false) : null;
  };

  if (!props.children || !props.children?.length) {
    return (
      <ActivityIndicator
        {...getTestId('ActivityIndicator.7fc48937-57e0-4f63-b882-46d04a9e42a2')}
      />
    );
  }
  return (
    <>
      <TouchableOpacity
        {...getTestId('TouchableOpacity.725438ff-9cbf-481c-83f6-a33f66f9d362')}
        activeOpacity={1}
        onPress={expandAction}
        disabled={props.children?.length < 2}>
        {props.children[0]}
        {expand === false && props.children?.length > 1 && (
          <View
            {...getTestId('View.48f1eb4a-6eeb-46da-b993-767b1cbd5bbd')}
            style={{
              transform: [{scale: 0.9}],
              zIndex: -10,
              bottom: -15,
              width: '100%',
              position: 'absolute',
            }}>
            {props.children[0]}
          </View>
        )}
        {expand === true
          ? props.children.slice(1).map((x) => {
              return x;
            })
          : null}
      </TouchableOpacity>
      {expand === true ? (
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.2e1b2def-3996-43ac-96f1-2b675971fd11'
          )}
          onPress={collapseAction}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 20,
          }}>
          <Icon
            {...getTestId('Icon.94d645ba-527b-46cb-a928-7c2af746e3d6')}
            name={'ArrowSquareUp'}
            width={20}
            height={20}
            fill={props.hideColor || AppStylesV2.primary}
          />
          <PageSpace
            {...getTestId('PageSpace.07b143e3-ca84-41b7-8ae2-1295df076306')}
            isHorizontal={true}
            size={5}
          />
          <Text
            {...getTestId('Text.eafeb8ac-eb3b-47e1-a11e-ba31f0b3a303')}
            size={'14'}
            color={props.hideColor || AppStylesV2.primary}>
            {t('Hide.Button', 'Hide')}
          </Text>
        </TouchableOpacity>
      ) : null}
    </>
  );
};
