//@flow
import React, {useMemo} from 'react';
import {View} from 'react-native';
import Text from '../TextV2';
import TextV2 from '../TextV2';
import Icon, {type Props as IconProps} from '../IconsV2';
import {useTranslation} from 'react-i18next';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {CircleIconView} from '../CircleIconView';
import styles from './style';
import {Avatar} from '../Avatar';
import getTestId from 'src/util/getTestId';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import FastImage from 'react-native-fast-image';
import LottieReactView from 'lottie-react-native';

type props = {
  onPress: () => void,
  label: string,
  icon: string,
  type: 'white' | 'whiteOpacity' | 'dashed',
  iconBgColor: string,
  contentColor: string,
  labelSize?: string,
  style?: any,
  textContainerStyle?: any,
  iconFill?: string,
  iconType?: 'icon' | 'text' | 'img',
  isNew?: boolean,
  imageHeaders?: boolean,
  handleError?: boolean,
  pageId?: string,
  asIconWithNoBG?: boolean,
  isPopular?: boolean,
  iconProps?: Partial<IconProps>,
  sourceUrl?: string,
  sourceType?: 'icon' | 'image' | 'gif' | 'json',
};

export const CardWithIcon = ({labelSize = '14', asIconWithNoBG = false, ...props}: props) => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();

  const {t} = useTranslation();
  const setBtnStyle = () => {
    switch (props.type) {
      case 'white':
        return {
          ...AppStylesV2.shadow(),
          backgroundColor: AppStylesV2.background_light,
        };
      case 'whiteOpacity':
        return {
          backgroundColor: AppStylesV2.background_light_10,
        };
      case 'dashed':
        return {
          borderWidth: 2,
          borderStyle: 'dashed',
          borderColor: AppStylesV2.background_light,
          backgroundColor: 'transparent',
        };
      default:
        return {
          backgroundColor: AppStylesV2.background_light_10,
        };
    }
  };

  //todo remove this logic after Eiyed
  if (props.type === 'dashed') {
    return <View />;
  }

  const ImageView = useMemo(() => {
    return props.sourceUrl &&
      (props.sourceType === 'gif' || props.sourceType === 'image') ? (
      <FastImage
        source={{uri: props.sourceUrl}}
        style={[
          style.imageStlye,
          props.sourceWidth
            ? {width: props.sourceWidth, height: props.sourceHeight}
            : null,
        ]}
        resizeMode={'contain'}
      />
    ) : props.sourceUrl && props.sourceType === 'json' ? (
      <LottieReactView
        source={{uri: props.sourceUrl}}
        style={style.imageStlye}
        resizeMode={'contain'}
        autoPlay={true}
        loop={false}
      />
    ) : (
      <Icon
        name={props.icon}
        width={32}
        height={32}
        fill={props?.iconFill}
        {...(props.iconProps || {})}
      />
    );
  }, [props, style]);

  return (
    <TouchableOpacity
      {...getTestId(`viewElemen${props.icon}`)}
      key={props.pageId + props.icon} // props.icon is a string not an object
      onPress={props.onPress}
      style={[
        style.mainContainer,
        {backgroundColor: setBtnStyle().backgroundColor},
        props.style,
        props.type == 'dashed' ? setBtnStyle() : '',
      ]}>
      {(props.isNew === true || props.isPopular === true) && (
        <View style={style.IsNew}>
          <TextV2
            size={8}
            color={AppStylesV2.solid_color_10}
            weight={510}
            align={'center'}>
            {props.isPopular ? t('Trending.Status') : t('eidiya.new')}
          </TextV2>
        </View>
      )}
      {asIconWithNoBG ? (
        ImageView
      ) : (
        <Avatar
          type={props.iconType || 'icon'}
          name={props.icon}
          size={42}
          imageHeaders={props.imageHeaders}
          handleError={props.handleError}
          bgColor={props.iconBgColor}
          color={
            props?.iconFill ? props.iconFill : AppStylesV2.content_inverted
          }
          {...(props.iconProps || {})}
        />
      )}
      {props.label ? (
        <View style={[style.lableStyle, props?.textContainerStyle]}>
          <Text
            color={props.contentColor}
            numberOfLines={2}
            size={labelSize}
            align={'center'}>
            {props?.label}
          </Text>
          {props.SeconedText && (
            <Text align={'center'} color={props.contentColor} size={14}>
              {props.SeconedText}
            </Text>
          )}
        </View>
      ) : null}
    </TouchableOpacity>
  );
};
