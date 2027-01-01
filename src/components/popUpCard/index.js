// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {
  Animated,
  View,
  Modal,
  TouchableWithoutFeedback,
  Easing,
} from 'react-native';
import style from './style';
import Text from '../TextV2';
import { Util } from 'urpay/utils';
import { BlurContainer } from '../BlurContainer';
import Button from '../ButtonV2';
import { Avatar } from '../Avatar';
import { SquircleView } from 'react-native-figma-squircle';
import { PageSpace } from '../PageSpace/pageSpace';
import { useTheme } from 'src/Theme/useTheme';

export type PopUpCardProps = {
  ref: any,
  headerText: string,
  subText: string,
  height: number | string,
  buttonsHorizantal?: boolean,
  buttons?: {
    label: string,
    action(): () => void | string,
    type?: string,
    style?: {},
    textColor?: any,
  }[],
  containerTopPosition?: number,
  onClose: () => {},
};

export const PopUpCard: * = React.forwardRef(
  (
    {
      height = 630,
      buttonsHorizantal = false,
      buttons = [
        {
          label: '-',
          action: () => {},
          type: 'primary',
        },
        {
          label: '-',
          action: () => {},
          type: 'tertiary',
          style: { marginTop: 10 },
        },
      ],
      headerText = '-',
      subText = '-',
      ...props
    }: PopUpCardProps,
    ref
  ): * => {
    const { AppStylesV2 } = useTheme();
    const { width, height: screenHeight } =
      Util.Functions.GetDeviceDimensions();
    const openCloseAnimationRef = React.useRef(new Animated.Value(0)).current;
    const modalRef = React.useRef();
    const [modal, setModal] = React.useState(false);

    React.useImperativeHandle(ref, () => ({
      close: onModalClose,
      open: onModalOpen,
    }));

    const onModalOpen = () => {
      // modalRef.current?.open();
      openCloseAnimationRef.setValue(0);
      setModal(true);
      Animated.timing(openCloseAnimationRef, {
        toValue: 1,
        duration: 250,
        easing: Easing.elastic(1),
        useNativeDriver: true,
      }).start();
    };

    const onModalClose = () => {
      // modalRef.current?.close();
      if (typeof props.onClose === 'function') {
        props.onClose();
      }
      openCloseAnimationRef.setValue(1);
      Animated.timing(openCloseAnimationRef, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }).start(() => {
        setModal(false);
      });
    };

    return (
      <Modal
        {...getTestId('Modal.54127e2c-7488-42b2-ab3b-07363b7dc0cf')}
        ref={modalRef}
        visible={modal}
        transparent={true}
      >
        <BlurContainer
          {...getTestId('BlurContainer.bebb2b79-5e5b-4458-847b-83df759472e4')}
          type={'light'}
          blurAmount={5}
          withBlure={false}
        >
          <View
            {...getTestId('View.c2e851de-094d-434a-9851-60df9661f748')}
            style={{
              alignItems: 'center',
              height: '100%',
              padding: 10,
              backgroundColor: `rgba(${Util.Functions.HexToRgb(
                AppStylesV2.background_dark
              )},0.5)`,
            }}
          >
            <TouchableWithoutFeedback
              {...getTestId(
                'TouchableWithoutFeedback.7ccef860-7f37-4819-84cd-25acc4c65fb4'
              )}
              onPress={onModalClose}
            >
              <View
                {...getTestId('View.efb9014c-5923-4bdb-9688-daf9350d474b')}
                style={style.touchableContainer}
              />
            </TouchableWithoutFeedback>
            <Animated.View
              {...getTestId(
                'Animated.View.6193141d-825a-4fc6-8505-d21eaaab5e14'
              )}
              style={[
                {
                  top: props.containerTopPosition ?? height / 3,
                  overflow: 'hidden',
                  backgroundColor: 'transparent',
                  width: '100%',
                  transform: [
                    {
                      scale: openCloseAnimationRef.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, 1],
                      }),
                    },
                  ],
                },
              ]}
            >
              <SquircleView
                {...getTestId(
                  'SquircleView.70090f29-4187-4f88-8e5f-350e9c7341e3'
                )}
                style={[
                  {
                    ...AppStylesV2.shadow(),
                    padding: 16,
                    height: height,
                    justifyContent: 'space-between',
                  },
                ]}
                squircleParams={{
                  cornerSmoothing: 1,
                  cornerRadius: AppStylesV2.border_radius,
                  fillColor: AppStylesV2.background_light,
                }}
              >
                <View
                  {...getTestId('View.e6661160-a8c7-4506-8e2f-a3d8b6a2d4e9')}
                >
                  <View
                    {...getTestId('View.18cea5d0-eca7-4cef-b9a1-315a72b178f1')}
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Text
                      {...getTestId(
                        'Text.1510434c-17d5-465b-bf44-7f845d593294'
                      )}
                      size={'24'}
                      weight={'regular'}
                      style={{ maxWidth: '90%' }}
                    >
                      {headerText}
                    </Text>
                    <Avatar
                      size={34}
                      color={AppStylesV2.primary}
                      bgColor={AppStylesV2.background_light}
                      name={'Cancel'}
                      type={'icon'}
                      onPress={onModalClose}
                    />
                  </View>
                  <Text
                    {...getTestId('Text.3179fe87-05d2-4e48-a6e9-a7bb293a3e71')}
                    size={'16'}
                    weight={'light'}
                    color={AppStylesV2.content_paragraph}
                    style={{ marginVertical: 20 }}
                  >
                    {props?.subText}
                  </Text>
                </View>
                <View
                  {...getTestId('View.b63e5eb4-ebf7-437e-90ce-4c69aa49585d')}
                  style={{
                    flexDirection: buttonsHorizantal ? 'row' : 'column',
                    width: '100%',
                  }}
                >
                  {buttons.map((button) => {
                    return (
                      <>
                        <Button
                          containerStyle={[
                            button.style,
                            buttonsHorizantal
                              ? { width: '49%' }
                              : { width: '100%' },
                          ]}
                          label={button.label}
                          action={button.action}
                          textColor={button.textColor}
                          type={button.type}
                        />
                        <PageSpace
                          {...getTestId(
                            'PageSpace.2a60e6b1-6de7-43d1-ab66-b95dd46f2bdd'
                          )}
                          isHorizontal={buttonsHorizantal}
                          size={8}
                        />
                      </>
                    );
                  })}
                </View>
              </SquircleView>
            </Animated.View>
          </View>
        </BlurContainer>
      </Modal>
    );
  }
);
