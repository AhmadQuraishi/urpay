// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {Button_Icon} from '../../components/Button.Icon';
import {useTranslation} from 'react-i18next';
import {SliderModalTitle} from '../../components/SliderModalV2/sliderModalV2';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import PageContainer from '../../components/PageContainer';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  title: string,
  activeStep: number,
  goBack: () => void,
  listOfActiveStepTitle: Array<number>,
};
export const ExpandGroupHeader = ({listOfActiveStepTitle = [0], ...props}: Props): * => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  return (
    <PageContainer
      {...getTestId('PageContainer.858d552f-eb90-4da4-919b-1f254fe50b17')}
      withPadding={false}
      style={{paddingHorizontal: AppStylesV2.page_padding}}
      bgColor={AppStylesV2.background_light}
      withBottomPadding={false}>
      <View
        {...getTestId('View.644d3a6f-6525-4ecd-8f64-cff21f3e6fc5')}
        style={[{marginBottom: 0}]}>
        {props.activeStep == 1 && (
          <Button_Icon
            icon={'Back'}
            color={AppStylesV2.secondary_yellow}
            size={15}
            onPress={() => {
              props.goBack();
            }}
          />
        )}
      </View>
      {listOfActiveStepTitle.includes(props.activeStep) && (
        <View {...getTestId('View.2a2e7271-7cee-4e70-a2dd-55dbd5c13372')}>
          <SliderModalTitle
            {...getTestId(
              'SliderModalTitle.a7fad97c-1469-4608-8770-fa9a903ea4a2'
            )}
            title={props.title}
            style={{marginTop: 0}}
          />
          <PageSpace
            {...getTestId('PageSpace.ec1b4fa2-f4bf-4e85-9562-986b03e1d319')}
          />
        </View>
      )}
    </PageContainer>
  );
};