//@flow
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import type {TextStyle} from 'react-native';

import {PageSpace} from 'src/components';
import getTestId from 'src/util/getTestId';

import IconsV2 from 'src/components/IconsV2';

import Text from 'src/components/TextV2';
import {useTheme} from 'src/Theme/useTheme';

export type CardTitleProps = {
  title?: string,
  description?: string,
  titleSpace?: number,
  descriptionWithIcon?: boolean,
  titleWithIcon?: boolean,
  titleStyle?: TextStyle,
  iconAction?: () => any,
};

const CardTitle = (props: CardTitleProps): React.Node => {
  const {AppStylesV2} = useTheme();
  const {
    title,
    description,
    descriptionWithIcon,
    iconAction,
    titleSpace = 24,
    titleWithIcon,
    titleStyle,
  } = props;

  if (!title && !description) {
    return null;
  }

  return (
    <>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'flex-end',
          alignContent: 'center',
          gap: 8,
        }}>
        <Text
          {...getTestId('Text.6bae8371-55ad-4ce9-8952-99065b147255')}
          size={24}
          weight={'regular'}
          align={'left'}
          color={AppStylesV2.content_body}
          style={[{marginTop: 16}, titleStyle]}>
          {title}
        </Text>
        {titleWithIcon && (
          <TouchableOpacity onPress={iconAction}>
            <IconsV2 name="editWithCircle" width={29} height={29} />
          </TouchableOpacity>
        )}
      </View>
      {!!description && (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            alignContent: 'center',
          }}>
          <Text
            {...getTestId('Text.e6063427-044e-41fa-9ea4-afac36c426e9')}
            size={14}
            weight={'light'}
            align={'left'}
            color={AppStylesV2.content_paragraph}
            style={{marginTop: 8}}>
            {description}
          </Text>
          {descriptionWithIcon && (
            <TouchableOpacity onPress={iconAction}>
              <IconsV2 name="editWithCircle" width={29} height={29} />
            </TouchableOpacity>
          )}
        </View>
      )}
      <PageSpace
        {...getTestId('PageSpace.72460a6a-cdd8-42ad-ab98-5bec421170fb')}
        size={titleSpace}
      />
    </>
  );
};

export default CardTitle;
