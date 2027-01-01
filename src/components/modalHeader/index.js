// @flow
import * as React from 'react';
import {View} from 'react-native';
import {Util} from 'urpay/utils';
import {Button_Icon} from '../Button.Icon';
import Text from '../Text';
import styles from './style';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  onClose: () => void,
  title: string,
  subTitle?: string,
  isSmallTitle?: string,
  // to render back icon
  withBack?: boolean,
  backAction?: () => {},
  style?: any,
  forceCloseIcon: boolean,
};

const ModalHeader = ({withBack = false, isSmallTitle = false, ...props}: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  return (
    <View style={{backgroundColor: AppStylesV2.background_default}}>
      {Util.Functions.IsIOS() === true && props.forceCloseIcon !== true ? (
        <>
          <View {...getTestId('withBack')} style={style.mainContainer} />
          {withBack === true ? (
            <View style={{alignItems: 'flex-start', paddingLeft: 5}}>
              <Button_Icon
                icon={'Back'}
                color={AppStylesV2.secondary_yellow}
                size={15}
                onPress={props.backAction}
              />
            </View>
          ) : null}
        </>
      ) : (
        <View
          {...getTestId('LeftArrow')}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 20,
            paddingTop: 30,
            justifyContent: 'space-between',
            // backgroundColor: AppStylesV2.background_light,
            paddingVertical: Util.Functions.IsIOS() === true ? 30 : 0,
            top: Util.Functions.IsIOS() === true ? 20 : 0,
          }}>
          {withBack === true ? (
            <View style={{flex: 1, alignItems: 'flex-start', marginLeft: -5}}>
              <Button_Icon
                icon={'LeftArrow'}
                color={AppStylesV2.secondary_yellow}
                size={20}
                onPress={props.backAction}
              />
            </View>
          ) : (
            <View style={{flex: 1}} />
          )}
          {/* <View style={[style.mainContainer]} /> */}
          {props?.onClose ? (
            <View
              {...getTestId('withBack')}
              style={{flex: 1, alignItems: 'flex-end'}}>
              <Button_Icon
                icon={'Cancel'}
                color={AppStylesV2.content_paragraph}
                size={15}
                onPress={props?.onClose}
              />
            </View>
          ) : (
            <View style={{flex: 1}} />
          )}
        </View>
      )}
      {/* Modal title container */}
      <View style={props.style}>
        {props.title ? (
          <Text
            weight={isSmallTitle ? 'light' : 'bold'}
            color={AppStylesV2.content_heading}
            size={isSmallTitle ? 6 : 20}
            align={'center'}>
            {props.title}
          </Text>
        ) : null}
        {props.subTitle ? (
          <Text
            weight={'regular'}
            color={AppStylesV2.content_paragraph}
            size={isSmallTitle ? 6 : 8}
            style={{marginTop: 10}}
            align={'center'}>
            {props.subTitle}
          </Text>
        ) : null}
      </View>
    </View>
  );
};
export default ModalHeader;
