// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {forwardRef} from 'react';
import {View} from 'react-native';
import Icon from '../../../components/IconsV2';
import {SliderModalV2} from '../../../components/SliderModalV2/sliderModalV2';
import {PageSpace} from '../../../components/PageSpace/pageSpace';
import ButtonV2 from '../../../components/ButtonV2';
import Text from '.././../../components/TextV2';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  firstButton: {
    action: () => void,
    label: string,
    type: string,
  },
  secondButton: {
    action: () => void,
    label: string,
    type: string,
  },
  icon?: string,
  title: string,
  desc: string,
};

const HelpAndSupportModal = forwardRef<Props, any>((props, ref) => {
  const {AppStylesV2} = useTheme();

  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.1bfbeb14-664e-4d2c-a9ea-1b65be74d997')}
      ref={ref}
      snapPoint={500}
      selectedHeightIndex={1}
      maxHeight={450}
      headerLineColor={AppStylesV2.background_light}
      headerLineWidth={80}>
      <View
        {...getTestId('View.0377b9af-1874-40a3-a117-93d8e37b394e')}
        style={{
          height: '100%',
          width: '100%',
          alignItems: 'center',
          padding: AppStylesV2.page_padding,
        }}>
        <Icon
          {...getTestId('Icon.b9a08bfd-3ad2-48fd-85f2-4ddf134fc6b5')}
          name={props.icon || 'alertCheck'}
          width={100}
          height={100}
        />
        <View
          {...getTestId('View.dd2ce01a-3b44-4ce8-935b-57aae3866632')}
          style={{marginTop: 15}}>
          <Text
            {...getTestId('Text.7787b0ac-2308-45fb-9de6-04da907e7cd1')}
            align={'center'}
            size={25}>
            {props.title}
          </Text>
          <PageSpace
            {...getTestId('PageSpace.34f2844f-67df-4660-bb1b-fef978dff1cd')}
          />
          <Text
            {...getTestId('Text.85b0f862-18da-4211-ae3f-4609b57691d6')}
            align={'center'}
            size={18}
            color={AppStylesV2.content_paragraph}
            weight={'light'}>
            {props.desc}
          </Text>
        </View>
        <PageSpace
          {...getTestId('PageSpace.baf3d581-94db-490b-a839-0208fea3e1cd')}
          size={40}
        />
        <View
          {...getTestId('View.bd217c68-5e06-4473-9dbd-1326d1da3735')}
          style={{width: '100%'}}>
          <ButtonV2
            {...getTestId('ButtonV2.a1ad543d-7150-46da-9da5-ff48cbcf3569')}
            label={props.firstButton.label}
            fontStyle={{fontWeight: '500'}}
            type={props.firstButton.type}
            textColor={AppStylesV2.primary}
            action={props.firstButton.action}
          />
          <PageSpace
            {...getTestId('PageSpace.0f18315c-3cbd-4ec3-b8ed-6852a0e68776')}
            size={10}
          />
          {!!props.secondButton && (
            <ButtonV2
              {...getTestId('ButtonV2.6b6bcdb8-8661-4871-9bd2-7681f8c0f329')}
              label={props.secondButton.label}
              fontStyle={{fontWeight: '500'}}
              type={props.secondButton.type}
              textColor={AppStylesV2.primary}
              action={props.secondButton.action}
            />
          )}
        </View>
      </View>
    </SliderModalV2>
  );
});

export default HelpAndSupportModal;
