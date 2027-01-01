import getTestId from 'urpay/utils/getTestId';
import React, {useEffect, useState} from 'react';
import {StyleSheet, View, Modal, TouchableOpacity, Image} from 'react-native';
import Icon from '../IconsV2';
import Text from '../TextV2';
import Button from '../ButtonV2';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

type Props = {
  show: boolean,
  showNode: boolean,
  icon?: string,
  iconHeight?: number,
  iconWidth?: number,
  iconColor?: string,
  title?: string,
  description?: string,
  actionButtons?: Array<ActionButtonType>,
  onBackPress?: () => Promise<void> | void,
  containerStyle?: *,
  buttonContainerStyle?: *,
  iconStyle?: *,
  titleStyle?: *,
  descriptionStyle?: *,
  nodeStyle?: *,
};

type ActionButtonType = {
  title?: string,
  type?: string,
  style?: *,
  action?: () => Promise<void> | void,
};

export const BottomSheetWithActionButtons = ({show = false, showNode = true, ...props}: Props) => {

  const {AppStylesV2}  = useTheme()
  const styles = useStyle(style)
  const [showModal, setModalVisibility] = useState(props?.show || false);
  const onBackgroundPress = () => {
    setModalVisibility(false);
    props?.onBackPress();
  };
  useEffect(() => {
    setModalVisibility(props?.show);
  }, [props?.show]);
  return (
    <Modal
      {...getTestId('Modal.b08c678e-ebc9-46a4-b1ee-9736d7f45603')}
      visible={showModal} transparent={true} animationType={'slide'}>
      <TouchableOpacity
        {...getTestId('TouchableOpacity.c7287afe-d6a8-4918-8614-a2ef34e89d31')}
        activeOpacity={0.8}
        onPress={onBackgroundPress}
        style={[styles.modalContainer, props?.containerStyle]}>
        <View
          {...getTestId('View.1691a4de-c36c-4622-8465-eb9b34f5804f')}
          style={[styles.contentContainer, props?.containerStyle]}>
          {props?.showNode && <View
            {...getTestId('View.2b056838-3823-4f8f-8c17-9cb211e537e6')}
            style={[styles.node, props?.nodeStyle]} />
          }
          <View
            {...getTestId('View.24025dc8-9857-4aba-b75b-dd923efe1bcc')}
            style={{
              alignSelf: 'stretch',
              marginTop: 20,
              flex: 1,
              justifyContent: 'space-between',
            }}>
            {typeof props?.icon === 'string' ? (
              <Icon
                {...getTestId('Icon.0bcac78c-64f9-487d-89ce-df221460f77f')}
                name={props?.icon || 'ErrorWarning'}
                width={props?.iconWidth || 100}
                height={props?.iconHeight || 100}
                fill={props?.iconColor}
                style={props?.iconStyle || styles.warningIcon}
              />
            ) : (
              <Image
                {...getTestId('Image.a2fd86bc-bed8-4ad5-b5ac-a4af0e33dd54')}
                source={props?.icon}
                style={props?.iconStyle}
                resizeMode={'contain'}
              />
            )}
            <Text
              {...getTestId('Text.fe4252d6-1d66-4f5b-bc49-d2c2018cdf74')}
              size={'24'} align={'center'} style={props?.titleStyle}>
              {props?.title}
            </Text>
            <Text
              {...getTestId('Text.f6e24e4a-22c8-4ce2-938e-5e66dac6219f')}
              size={'16'}
              color={AppStylesV2.content_paragraph}
              align={'center'}
              style={[styles.description, props?.descriptionStyle]}>
              {props?.description}
            </Text>
            <View
              {...getTestId('View.8e97b20f-d6d1-4715-81d2-384d665026c6')}
              style={[styles.buttonContainer, props?.buttonContainerStyle]}>
              {props?.actionButtons?.map((button, index) => {
                return (
                  <Button
                    {...getTestId(`Button.8e97b20f-d6d1-4795-81d2-324d665926c6-${button?.title}-${index}`)}
                    type={button?.type}
                    label={button?.title}
                    style={button?.style}
                    action={button?.action}
                  />
                );
              })}
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};
export default BottomSheetWithActionButtons;

const style = AppStylesV2 => StyleSheet.create({
  modalContainer: {
    flex: 1,
    alignSelf: 'stretch',
    backgroundColor: AppStylesV2.background_light,
    justifyContent: 'flex-end',
  },
  contentContainer: {
    backgroundColor: AppStylesV2.background_light,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    alignItems: 'center',
    alignSelf: 'stretch',
    paddingBottom: 16,
    paddingHorizontal: 16,
  },
  node: {
    top: 15,
    width: 80,
    height: 5,
    backgroundColor: AppStylesV2.background_light,
    marginTop: 8,
    borderRadius: 100,
  },
  warningIcon: {alignSelf: 'center', marginVertical: 32},
  description: {marginVertical: 16},
  buttonContainer: {marginVertical: 16, alignSelf: 'stretch'},
});
