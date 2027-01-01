// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View, TouchableOpacity} from 'react-native';
import TextV2 from '../../components/TextV2';
import ButtonV2 from '../../components/ButtonV2';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import {useTranslation} from 'react-i18next';
import {useRef} from 'react';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import Icon from '../../components/IconsV2';
import {Util} from 'urpay/utils';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  firstBarProgress: number,
  secondBarProgress: number,
};
export const HowToRedeemModal = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();

  //TODO fix icon of CircleInfo
  const {t} = useTranslation();
  const howToRedeemModal = useRef();
  const {height, width} = Util.Functions.GetDeviceDimensions();
  return (
    <>
      <TouchableOpacity
        {...getTestId('TouchableOpacity.543f2109-4128-4cd9-841f-3f1386ee21e8')}
        style={{flexDirection: 'row', alignItems: 'center', zIndex: 400}}
        onPress={() => howToRedeemModal.current.open()}>
        <Icon
          {...getTestId('Icon.c73111ce-d97a-4dbb-9526-9f3b3fc0c9ae')}
          name={'info-circle-i'}
          height={20}
          width={20}
        />
        <PageSpace
          {...getTestId('PageSpace.bc800dfb-782e-4871-991b-051e9f977122')}
          size={4}
          isHorizontal={true}
        />
        <TextV2
          {...getTestId('TextV2.bf0f5a2b-2fd4-4b7b-b170-1b0dbe7dfdad')}
          size={'14'}
          weight={'light'}
          align={'center'}
          color={AppStylesV2.primary}>
          {t('HowToGet.Button')}
        </TextV2>
      </TouchableOpacity>
      <SliderModalV2
        {...getTestId('SliderModalV2.1636899e-d7d3-4511-9f4c-38dc4eda6b09')}
        ref={howToRedeemModal}
        bgColor={AppStylesV2.background_light}
        withPaddingBottom={false}
        scrollEnabled={false}
        maxHeight={height / 1.5}>
        <View
          {...getTestId('View.a861ec69-25ac-4f25-af6b-7462886d45fc')}
          style={{
            justifyContent: 'space-around',
            alignItems: 'center',
            height: height / 2.2,
            paddingHorizontal: AppStylesV2.page_padding,
          }}>
          <Icon
            {...getTestId('Icon.8bacc6b6-710a-482e-b237-33e6fbeb37a3')}
            name={'info-circle-i'}
            width={100}
            height={100}
          />
          <View {...getTestId('View.d5ecc602-645e-4773-b1d0-30277b9e4ec8')}>
            <TextV2
              {...getTestId('TextV2.d44dcf16-7746-4499-8cf6-60c2cfa46e81')}
              color={AppStylesV2.content_heading}
              size={'24'}
              align={'center'}>
              {t('InteGame.Hint.Title')}
            </TextV2>
            <TextV2
              {...getTestId('TextV2.e85d0c8b-e736-44dc-86ab-59c82b875c41')}
              color={AppStylesV2.content_paragraph}
              size={'14'}
              weight={'light'}
              align={'center'}
              style={{marginTop: 16}}>
              {t('InteGame.Hint.Description')}
            </TextV2>
          </View>
          <View
            {...getTestId('View.d00dbbe6-8bf1-4d5c-932e-208f237ce5b0')}
            style={{width: '100%'}}>
            <ButtonV2
              {...getTestId('ButtonV2.78e37146-69a3-487a-8fb9-54faacfc320e')}
              label={t('GotIt.Button')}
              action={() => howToRedeemModal.current.close()}
            />
          </View>
        </View>
      </SliderModalV2>
    </>
  );
};
