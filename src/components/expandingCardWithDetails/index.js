// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {Util} from 'urpay/utils';
import Text from '../TextV2';
import IconV2 from '../IconsV2';
import {PageDivider} from '../PageDivider';
import Tags from '../TagsV2';
import {PageSpace} from '../PageSpace/pageSpace';
import styles from './styles';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  title: string,
  titleTextWeight?: 'bold' | 'light' | 'regular',
  subText: string,
  children: any,
  tags: any,
  withDivider?: boolean,
  style?: any,
  defaultExpanded?: boolean,
};

const ExpandingCardWitDetails = ({withDivider = true, defaultExpanded = false, ...props}: Props) => {
  const {AppStylesV2} = useTheme();
  const [expand, setExpand] = React.useState(defaultExpanded);
  const expandAction = () => {
    Util.Functions.LayoutAnimation('easeInEaseOut');
    setExpand(!expand);
  };

  return (
    <TouchableOpacity
      {...getTestId('TouchableOpacity.f16cfbd8-0524-44fe-93f8-a33ad4b9dca2')}
      onPress={expandAction}
      style={[props.style, styles.touchableOpacity]}>
      <>
        <View
          {...getTestId('View.c3b293c0-6d04-43a6-8b59-2403fcd25e7e')}
          style={styles.viewContainer}>
          <View
            {...getTestId('View.87df0a6d-ee6f-40f6-9580-5c4ff202635e')}
            style={styles.leftView}>
            {props.leftIcon && (
              <>
                <IconV2
                  {...getTestId('IconV2.497ab56f-9a13-4fa7-9c74-3b4e75a4071e')}
                  name={props.leftIcon}
                  fill={AppStylesV2.content_paragraph}
                  height={22}
                  width={22}
                />
                <PageSpace
                  {...getTestId(
                    'PageSpace.a9250a04-ede7-42cb-bee4-e71b3fc1384d'
                  )}
                  isHorizontal={true}
                  size={10}
                />
              </>
            )}
            <View
              {...getTestId('View.b7a09df4-c8c3-44f6-aadf-0efa897400fe')}
              style={styles.rightView}>
              {props.subText && (
                <Text
                  {...getTestId('Text.c082ab68-8896-422f-bcb6-9e2638332113')}
                  size={'10'}
                  color={AppStylesV2.content_paragraph}
                  numberOfLines={1}
                  style={styles.subText}>
                  {props.subText}
                </Text>
              )}
              <Text
                {...getTestId('Text.ef9f1898-285d-4b20-a741-a39941899ee7')}
                size={'16'}
                weight={props?.titleTextWeight}
                color={AppStylesV2.content_heading}
                numberOfLines={1}>
                {props.title}
              </Text>
              {props.tags && (
                <Tags
                  {...getTestId('Tags.281a24d3-0015-495d-baec-dd7f64d3f88c')}
                  text={props.tags?.text}
                  bgColor={props.tags?.bgColor}
                  textSize={'12'}
                  icon={props.tags?.icon}
                  iconColor={props.tags?.iconColor}
                  textColor={props.tags?.textColor}
                  iconSize={14}
                  style={[props.tags?.style, styles.tagStyle]}
                />
              )}
            </View>
          </View>
          <IconV2
            {...getTestId('IconV2.b07711e9-b4ac-4e1f-8e3c-f0d36f280b10')}
            name={expand ? 'UpArrow' : 'DownArrow'}
            fill={AppStylesV2.content_paragraph}
            height={22}
            width={22}
            style={styles.iconContainer}
          />
        </View>
        {withDivider && (
          <PageDivider
            {...getTestId('PageDivider.84ca3108-3dcf-4589-88af-b2128058df7d')}
          />
        )}
      </>
      {expand && props.children}
    </TouchableOpacity>
  );
};
export default ExpandingCardWitDetails;
