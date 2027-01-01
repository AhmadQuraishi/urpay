// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import styles from './_style';
import Text from '../../components/Text';
import Icon from '../../components/Icons';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  title: string,
  seeAllAction?: () => void,
  style?: any,
  iconName?: string,
  iconStyle?: Object,
  titleSize?: number,
  titleWeight?: string,
  titleStyle?: Object,
  capitalized?: boolean,
  iconTextStyle?: string,
  disabled?: boolean,
  isIconBeforeText?: boolean,
};
export const Dashboard_HeaderText = ({titleSize = 4, titleWeight = 'bold', capitalized = true, RenderExpense = false, isIconBeforeText = true, ...props}: Props) => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const returnDisabled = () => {
    if (props.disabled) {
      return {
        opacity: AppStylesV2.disabled_opacity,
        // backgroundColor: AppStylesV2.content_paragraph,
      };
    }

    return {};
  };
  const iconTitle = () => {
    return (
      <View
        {...getTestId('View.2fe5927f-7f2f-441c-9b3c-61796867487d')}
        style={{flexDirection: 'row', alignItems: 'center'}}>
        {props.icon ? (
          <View
            {...getTestId('View.6c8118f8-1236-40ac-a8d9-1f108a284365')}
            style={[
              {
                width: 22,
                height: 22,
                borderRadius: 12,
                overflow: 'hidden',
                alignItems: 'center',
                justifyContent: 'center',
              },
              returnDisabled(),
            ]}>
            <Icon
              {...getTestId('Icon.9a943218-7345-47b7-8dd1-5b5901333d12')}
              name={props.icon}
              width={40}
              height={40}
            />
          </View>
        ) : null}
        <Text
          {...getTestId('Text.5bfb4c7e-3c3a-49bb-aba3-4d683beb8fbd')}
          size={titleSize}
          color={AppStylesV2.content_paragraph}
          weight={titleWeight}
          style={[props.titleStyle]}>
          {capitalized ? props.title?.toUpperCase() : props.title}
        </Text>
      </View>
    );
  };
  return (
    <View
      {...getTestId('View.4e49ca99-b6e9-4e75-b192-14fa4ad3c879')}
      style={[style.headers, props.style]}>
      {iconTitle()}
      {typeof props.seeAllAction === 'function' && (
        <TouchableOpacity
          {...getTestId(
            'TouchableOpacity.d54842fe-644b-4d5a-be73-c4d852b4fe53'
          )}
          disabled={props.disabled}
          onPress={props.seeAllAction}
          hitSlop={{top: 20, left: 20, bottom: 20, right: 20}}
          style={{flexDirection: 'row', alignItems: 'center'}}>
          {isIconBeforeText && (
            <Icon
              {...getTestId('Icon.c7176908-aabf-4f50-b436-28568d1fb17d')}
              name={props.iconName}
              width={20}
              height={20}
              fill={AppStylesV2.secondary_yellow}
              style={[props.iconStyle, returnDisabled()]}
            />
          )}
          {props.iconText && (
            <Text
              {...getTestId('Text.e25a5ca3-eff7-4a3c-96c1-e29703dbec29')}
              size={5}
              weight={'bold'}
              style={[
                props.iconTextStyle,
                {
                  color: AppStylesV2.secondary_yellow,
                },
                returnDisabled(),
              ]}>
              {'  ' + props.iconText}
            </Text>
          )}
          {!isIconBeforeText && (
            <Icon
              {...getTestId('Icon.58ed7c38-30cb-4df1-944c-6725537e781c')}
              name={props.iconName}
              width={20}
              height={20}
              fill={AppStylesV2.secondary_yellow}
              style={[props.iconStyle, returnDisabled()]}
            />
          )}
        </TouchableOpacity>
      )}
    </View>
  );
};
