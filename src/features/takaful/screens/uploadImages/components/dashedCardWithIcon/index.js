//@flow
import React, {useMemo} from 'react';
import {View} from 'react-native';
import TextV2 from 'src/components/TextV2';
import Icon, {type Props as IconProps} from 'src/components/IconsV2';
import {useTranslation} from 'react-i18next';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {CircleIconView} from 'src/components/CircleIconView';
import styles from './style';
import getTestId from 'src/util/getTestId';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import FastImage from 'react-native-fast-image';
import LottieReactView from 'lottie-react-native';
import { Avatar } from 'src/components/Avatar';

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
  disabled?: boolean,
};

export const DashedCardWithIcon = ({labelSize = '14', asIconWithNoBG = false, disabled = false, ...props}: props) => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();

  const {t} = useTranslation();

  const ImageView = useMemo(() => {
    return props.sourceUrl &&
      (props.sourceType === 'image') ? (
      <View>
        <FastImage
          source={{uri: props.sourceUrl}}
          style={[
            style.imageStlye,
            props.imageStyle,
            props.sourceWidth
              ? {width: props.sourceWidth, height: props.sourceHeight}
              : null,
          ]}
          resizeMode={props.resizeMode ? props.resizeMode : 'contain'}
        />
        {props.withImageOverlay ? props.withImageOverlay() : null}
      </View>
    ) : props.sourceUrl ? (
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
      onPress={props.onPress}
      style={[
        style.mainContainer,
        {
          backgroundColor: 'transparent',
          borderWidth: 1,
          borderStyle: 'dashed',
          borderColor: props.borderColor || AppStylesV2.background_light,
        },
        props.style,
      ]}
      disabled={disabled}>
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
          <TextV2
            color={props.contentColor}
            numberOfLines={2}
            size={props?.labelSize}
            align={'center'}>
            {props?.label}
          </TextV2>
          {props.SeconedText && (
            <TextV2 align={'center'} color={props.contentColor} size={14}>
              {props.SeconedText}
            </TextV2>
          )}
        </View>
      ) : null}
    </TouchableOpacity>
  );
};
