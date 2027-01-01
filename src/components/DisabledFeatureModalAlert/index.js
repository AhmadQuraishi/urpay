import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {DeviceEventEmitter, View} from 'react-native';
import Text from '../Text';
import Button from '../ButtonV2';
import {Util} from 'urpay/utils';
import {SliderModalV2} from '../SliderModalV2/sliderModalV2';
import {useTranslation} from 'react-i18next';
import Icon from '../Icons';
import {useTheme} from 'src/Theme/useTheme';

const DisabledFeatureModalAlert = () => {
  const {AppStylesV2} = useTheme();
  const modalRef = React.useRef();
  const {t} = useTranslation();

  React.useEffect(() => {
    DeviceEventEmitter.addListener(
      Util.Constants.EVENTS_LIST.FEATURE_DISABLED_ALERT,
      listenerExecuted
    );
  }, []);

  const listenerExecuted = () => {
    modalRef?.current?.open();
  };

  const onClose = () => {
    modalRef?.current?.close();
  };

  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.2c68dec0-62a3-4ba0-a249-db0a533593e4')}
      ref={modalRef}
      Icon={'Alert'}>
      <View
        {...getTestId('View.5b6a457b-6cdb-40da-ae5c-137cf90c4b9d')}
        style={{
          flexDirection: 'column',
          justifyContent: 'space-around',
          alignItems: 'center',
          height: 450,
          paddingHorizontal: 40,
        }}>
        <Icon
          {...getTestId('Icon.583f7dd2-5641-40e6-b1de-f2888ef9c88c')}
          name={'DisabledFeature'}
          width={100}
          height={100}
        />
        <View {...getTestId('View.e32f4df3-4204-4d07-bff2-d2859ec7c3bc')}>
          <Text
            {...getTestId('Text.f3ee9d7b-a860-4659-9d97-0ce2d6a6c3bf')}
            size={18}
            weight={'bold'}
            color={AppStylesV2.content_heading}
            align={'center'}>
            {t('family.disabledFeature')}
          </Text>
          <Text
            {...getTestId('Text.b6c026ff-04f0-4a60-9376-189631e826a6')}
            size={6}
            weight={'regular'}
            color={AppStylesV2.content_body}
            align={'center'}>
            {t('family.disabledFeatureDesc')}
          </Text>
        </View>
        <Button
          style={{marginTop: 30}}
          label={t('general.done')}
          action={onClose}
          type={'primary'}
          containerStyle={{width: '100%'}}
        />
      </View>
    </SliderModalV2>
  );
};

export default DisabledFeatureModalAlert;
