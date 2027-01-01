//@flow
import getTestId from 'src/util/getTestId';
import * as React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {Util} from 'src/util';
import Icon from 'src/components/IconsV2';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import Text from 'src/components/TextV2/TextV2';
import {useTheme} from 'src/Theme/useTheme';
import {Avatar} from 'src/components/Avatar';
import Button from 'src/components/ButtonV2';
import type {ButtonProps} from 'src/components/ButtonV2';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import FastImage from 'react-native-fast-image';
import type {ImageStyle, Source} from 'react-native-fast-image';
import type {Props as IconProps} from 'src/components/IconsV2';

const deviceHeight = Util.Functions.GetDeviceDimensions().height;

type ButtonT = Pick<ButtonProps, 'action' | 'type' | 'label'>;

type ImageT = {
  source: Source,
  style?: ImageStyle,
};

type Props = {
  modalRef: any,
  title: string,
  icon?: IconProps,
  image?: ImageT,
  description: string,
  buttons: ButtonT[],
  onClose?: () => void,
};

const ActionSheet = (props: Props): React.Node => {
  const {
    onClose,
    buttons = [],
    modalRef,
    description,
    title,
    image,
    icon,
  } = props;

  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  const closeModal = () => {
    modalRef.current.close();
  };

  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.03e3da0c-8c1c-46db-a45b-904de3eaf90d')}
      ref={modalRef}
      onClose={onClose}
      snapPoint={0}
      withPaddingBottom={false}
      panGestureEnabled={false}
      withHeader={false}
      modalHeight={deviceHeight}
      backgroundColor={'transparent'}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={closeModal}
        style={style.overlay}>
        <View
          {...getTestId('View.d6357fcd-67de-4908-aaf0-ca8d3540399c')}
          style={style.body}>
          <View style={style.header}>
            {!!icon?.name && (
              <Icon
                name={'WarningTriangleV1'}
                width={30}
                height={30}
                fill={AppStylesV2.content_paragraph}
                {...icon}
              />
            )}
            {!!image?.source && <FastImage style={style.image} {...image} />}
            <Text
              size={22}
              align={'center'}
              weight={'bold'}
              color={AppStylesV2.content_body}
              style={style.title}>
              {title}
            </Text>
            <Avatar
              size={38}
              name={'CrossV4'}
              color={AppStylesV2.header_icon_fill}
              bgColor={AppStylesV2.header_icon_background}
              onPress={closeModal}
            />
          </View>
          <Text
            size={14}
            weight={'light'}
            color={AppStylesV2.content_paragraph}
            style={style.text}>
            {description}
          </Text>
          <View style={style.buttons}>
            {buttons.map((button, index) => {
              const {type = 'secondary', label, action} = button;
              return (
                <Button
                  key={index}
                  type={type}
                  label={label}
                  action={action}
                  containerStyle={style.btnContainer}
                  style={style.button}
                />
              );
            })}
          </View>
        </View>
      </TouchableOpacity>
    </SliderModalV2>
  );
};

export default ActionSheet;
