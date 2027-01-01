import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {DeviceEventEmitter} from 'react-native';
import {useTranslation} from 'react-i18next';
import Card from '../Card';
import Text from '../Text';
import Button from '../ButtonV2';
import {Util} from 'urpay/utils';
import {SliderModalV2} from '../SliderModalV2/sliderModalV2';
import {useTheme} from 'src/Theme/useTheme';

const GenericModalAlert = () => {
  const {AppStylesV2} = useTheme();
  const [showingData, setShowingData] = React.useState({});
  const modalRef = React.useRef();
  const {i18n} = useTranslation();

  React.useEffect(() => {
    const eventListener = DeviceEventEmitter.addListener(
      Util.Constants.EVENTS_LIST.NAV_BLOCKED_ALERT,
      listenerExecuted
    );

    //remove the listener
  }, []);

  const listenerExecuted = (params) => {
    if (params) {
      setShowingData(params);
    }
    modalRef?.current?.open();
  };

  const onClose = () => {
    modalRef?.current?.close();
  };

  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.ba55ad5a-d4ad-4c05-afde-8796cf7e378d')}
      ref={modalRef}
      Icon={'Alert'}
      header={i18n.language === 'ar' ? showingData.arName : showingData.enName}>
      <Card
        style={{
          marginHorizontal: AppStylesV2.page_padding,
          paddingVertical: 60,
          paddingHorizontal: 40,
          marginVertical: 20,
        }}>
        <Text
          {...getTestId('Text.e622a7f3-4415-4041-9b98-8d6325310c15')}
          size={10}
          weight={'bold'}
          color={AppStylesV2.content_heading}
          align={'center'}>
          {i18n.language === 'ar' ? showingData.arDesc : showingData.enDesc}
        </Text>
        <Button
          style={{marginTop: 30}}
          label={i18n.language === 'ar' ? 'مقفل' : 'Close'}
          action={onClose}
          type={'primary'}
        />
      </Card>
    </SliderModalV2>
  );
};

export default GenericModalAlert;
