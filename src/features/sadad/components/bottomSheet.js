//@flow

import * as React from 'react';
import {View} from 'react-native';

import getTestId from 'src/util/getTestId';

import Button from 'src/components/ButtonV2';
import Icon, {type Props as IconProps} from 'src/components/IconsV2';
import PageContainer from 'src/components/PageContainer';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import Text from 'src/components/TextV2';

import styles from './styles';
import {useTheme} from 'src/Theme/useTheme';
import {Avatar} from 'src/components/Avatar';
import type {ButtonProps} from 'src/components/ButtonV2';
import FastImage from 'react-native-fast-image';
import type {Source, ImageStyle} from 'react-native-fast-image';

type ButtonT = Pick<ButtonProps, 'action' | 'type' | 'label'>;

type ImageT = {
  source: Source,
  style?: ImageStyle,
};

type Props = {
  modalRef: any,
  modalHeight?: number,
  icon?: IconProps,
  avatar?: IconProps,
  image?: ImageT,
  title: string,
  description?: string,
  closeClickOutSide?: boolean,
  panGestureEnabled?: boolean,
  onOpened?: () => any,
  onClose?: () => any,
  buttonTop?: ButtonT,
  buttonBottom?: ButtonT,
  buttonMiddle?: ButtonT,
};

const BottomSheet = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const {
    modalRef,
    description,
    title,
    icon,
    image,
    avatar,
    modalHeight,
    buttonBottom,
    buttonMiddle,
    buttonTop,
    closeClickOutSide,
    panGestureEnabled,
    onOpened,
    onClose,
  } = props;

  return (
    <>
      <SliderModalV2
        {...getTestId('SliderModalV2.580b454f-ebdf-4c8f-b379-e758f97fff04')}
        scrollEnabled={false}
        maxHeight={modalHeight ?? 410}
        ref={modalRef}
        bgColor={AppStylesV2.background_light}
        closeClickOutSide={closeClickOutSide}
        panGestureEnabled={panGestureEnabled}
        onOpened={onOpened}
        onClose={onClose}>
        <PageContainer
          bgColor={AppStylesV2.background_default}
          {...getTestId('PageContainer.8aa60fa3-9c58-4297-9365-3407d3eed441')}
          withBottomPadding={false}
          withScroll={false}>
          {!!image?.source && <FastImage style={styles.image} {...image} />}
          {!!icon?.name && (
            <Icon
              {...getTestId('Icon.225d375f-f6a4-49ba-8a6e-b87ab64728b6')}
              width={70}
              height={70}
              fill={AppStylesV2.content_action}
              style={styles.icon}
              {...icon}
            />
          )}
          {!!avatar?.name && (
            <Avatar disabled size={80} style={styles.icon} {...avatar} />
          )}
          <View
            {...getTestId('View.4f9d3c19-0255-498e-8a46-168e50e6449a')}
            style={styles.textContainer}>
            {!!title && (
              <Text
                {...getTestId('Text.c553d90a-363e-48a9-ad98-a2b95b36ca69')}
                size={24}
                weight={'regular'}
                align={'center'}
                color={AppStylesV2.content_heading}
                style={styles.title}>
                {title}
              </Text>
            )}
            {!!description && (
              <Text
                {...getTestId('Text.9b695076-09b5-4c04-9d08-71c799253fda')}
                size={16}
                weight={'light'}
                align={'center'}
                color={AppStylesV2.content_paragraph}>
                {description}
              </Text>
            )}
          </View>
          {!!buttonTop?.label && (
            <Button
              key={'top'}
              type={'secondary'}
              containerStyle={styles.button}
              {...buttonTop}
            />
          )}
          {!!buttonMiddle?.label && (
            <Button
              key={'middle'}
              type={'secondary'}
              containerStyle={styles.button}
              {...buttonMiddle}
            />
          )}
          {!!buttonBottom?.label && (
            <Button
              key={'bottom'}
              type={'primary'}
              containerStyle={styles.button}
              {...buttonBottom}
            />
          )}
        </PageContainer>
      </SliderModalV2>
    </>
  );
};

export default BottomSheet;
