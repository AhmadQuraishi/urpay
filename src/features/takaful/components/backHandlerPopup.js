// @flow

import {useNavigation} from '@react-navigation/native';
import * as React from 'react';
import {useTranslation} from 'react-i18next';

import {View} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';
import Button from 'src/components/ButtonV2';
import IconsV2 from 'src/components/IconsV2';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import Text from 'src/components/TextV2/TextV2';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {PageSpace} from 'urpay/components';

const BackHandlerPopup = (props): React.Node => {
  const {AppStylesV2} = useTheme();

  const {modalRef} = props || {};
  const navigation = useNavigation();
  const {t} = useTranslation();

  const onBackPress = async() => {
    if (props.crossPress) {
      if (props.onCrossPress) {
        await props.onCrossPress(props.crossPress);
        return;
      }
      navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
      return;
    }
    if (props?.backPressAction) {
      props?.backPressAction();
    } else {
      navigation.goBack();
    }
  };

  return (
    <>
      <SliderModalV2
        ref={modalRef}
        maxHeight={400}
        onClose={() => props?.setIsCrossClicked?.(false)}>
        <View style={{justifyContent: 'center', alignItems: 'center'}}>
          <IconsV2
            name="WarningTriangleV1"
            height={64}
            width={68}
            fill={AppStylesV2.content_action}
          />
          <PageSpace size={32} />
          <Text color={AppStylesV2.content_heading} size={24}>
            {t('Takaful.DataLo.Title1')}
          </Text>
          <PageSpace size={16} />
          <Text color={AppStylesV2.content_paragraph} size={16}>
            {t('Takaful.DataLo.Des1')}
          </Text>
        </View>
        <PageSpace size={32} />
        <View style={{paddingHorizontal: AppStylesV2.page_padding}}>
          <Button
            label={t('NoThanks.Button')}
            type={'secondary'}
            action={() => modalRef.current.close()}
          />
          <PageSpace size={8} />
          <Button label={t('Back.Button')} action={onBackPress} />
        </View>
      </SliderModalV2>
    </>
  );
};

export default BackHandlerPopup;
