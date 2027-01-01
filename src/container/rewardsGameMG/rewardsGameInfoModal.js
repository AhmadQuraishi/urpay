// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {Image, View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import TextV2 from '../../components/TextV2';
import IconsV2 from '../../components/IconsV2';
import ButtonV2 from '../../components/ButtonV2';
import type {SendMoneyToInternationalBeneficiaryProcessContextType} from '../sendMoney/sendMoneyToInternationalBeneficiaryProcess';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import Images from 'src/components/images';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};
export const RewardsGameInfo = React.forwardRef(
  (props: Props, ref): React.Node => {
    const {AppStylesV2} = useTheme();
    const {t} = useTranslation();
    const {width, height} = Util.Functions.GetDeviceDimensions();
    const multiStepContext: SendMoneyToInternationalBeneficiaryProcessContextType =
      React.useContext(MultiStepFlowContext);

    return (
      <>
        <SliderModalV2
          {...getTestId('SliderModalV2.908cf096-b1ce-43d4-906c-d04f73346fad')}
          ref={ref}
          bgColor={AppStylesV2.background_light}
          withPaddingBottom={false}
          maxHeight={height - 140}>
          <View
            {...getTestId('View.15fad533-f0ad-4f06-a4c1-8f391856a6cc')}
            style={{
              paddingHorizontal: AppStylesV2.page_padding,
              alignItems: 'center',
              justifyContent: 'space-between',
              height: height - 240,
            }}>
            <Images
              {...getTestId('Images.cdcefbff-b2f4-4831-9ab4-7ba0873ffa3b')}
              name={'mgRewardsplayNowModalImg'}
              width={width - 30}
              height={250}
              resizeMethod={'resize'}
              resizeMode={'contain'}
            />
            <View
              {...getTestId('View.32614869-9b60-4299-92a7-caa9922dede0')}
              style={{alignItems: 'center'}}>
              <TextV2
                {...getTestId('TextV2.15f39321-e2e9-4189-855c-6135690b6ff8')}
                color={AppStylesV2.content_heading}
                size={'24'}>
                {t('InteGame.Spin.Title1')}
              </TextV2>
              <TextV2
                {...getTestId('TextV2.7edbb99a-8af9-4e19-90fc-cff4ef83ddcc')}
                color={AppStylesV2.content_paragraph}
                size={'16'}
                align={'center'}
                style={{marginTop: 16}}>
                {t('InteGame.Spin.Description')}
              </TextV2>
              <View
                {...getTestId('View.f308fe4a-0122-4285-a254-5b836c2860c4')}
                style={{paddingHorizontal: 10, marginTop: 24, width: '100%'}}>
                <View
                  {...getTestId('View.65fffcd5-a365-4baa-8f53-3213f677bf39')}
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'flex-start',
                    width: '100%',
                  }}>
                  <IconsV2
                    {...getTestId(
                      'IconsV2.d0fe7973-7ab4-4e48-a1c4-4d8844f44719'
                    )}
                    name={'GiftFilled'}
                    height={20}
                    width={20}
                    fill={AppStylesV2.primary}
                  />
                  <TextV2
                    {...getTestId(
                      'TextV2.41fd7ee6-5e59-4f42-b5da-27a9b81d14c6'
                    )}
                    color={AppStylesV2.content_paragraph}
                    weight={'light'}
                    size={'16'}
                    style={{marginHorizontal: 4}}
                    numberOfLines={3}>
                    <TextV2
                      {...getTestId(
                        'TextV2.8684a205-fff2-4acd-ab1f-5bb0d6a78563'
                      )}
                      color={AppStylesV2.primary}
                      size={'16'}
                      weight={'bold'}
                      numberOfLines={3}>
                      {t('InteGame.Spin.BlueLable')}
                    </TextV2>
                    {' ' +
                      t('InteGame.Spin.Lable1', {
                        amount: multiStepContext.rewardsDetails?.blueCollarMin,
                      })}
                  </TextV2>
                </View>
                <View
                  {...getTestId('View.8f77951a-79ff-4bc7-ba43-d786d1ab2d59')}
                  style={{
                    marginTop: 24,
                    flexDirection: 'row',
                    justifyContent: 'flex-start',
                    width: '100%',
                  }}>
                  <IconsV2
                    {...getTestId(
                      'IconsV2.4e0d174d-faef-4f05-a731-8082023da297'
                    )}
                    name={'GiftFilled'}
                    height={20}
                    width={20}
                    fill={AppStylesV2.primary}
                  />
                  <TextV2
                    {...getTestId(
                      'TextV2.14404eb5-2763-45dc-be05-7e7d5efdc071'
                    )}
                    color={AppStylesV2.content_paragraph}
                    weight={'light'}
                    size={'16'}
                    style={{marginHorizontal: 4}}
                    numberOfLines={3}>
                    <TextV2
                      {...getTestId(
                        'TextV2.53d2fa38-4735-4ea9-b242-608996fb1ef7'
                      )}
                      color={AppStylesV2.primary}
                      size={'16'}
                      weight={'bold'}
                      numberOfLines={3}>
                      {t('InteGame.Spin.OrangeBlue')}
                    </TextV2>
                    {' ' +
                      t('InteGame.Spin.Lable2', {
                        amount1: multiStepContext.rewardsDetails?.blueCollarMin,
                        amount2:
                          multiStepContext.rewardsDetails?.whiteCollarMin,
                      })}
                  </TextV2>
                </View>
              </View>
            </View>
            <View
              {...getTestId('View.182332ba-e88b-4454-adaf-4b9449ac7768')}
              style={{width: '100%', marginTop: 5}}>
              <ButtonV2
                {...getTestId('ButtonV2.4dec3ac6-e075-40c6-8d89-5d1f3b965110')}
                label={t('GotIt.Button')}
                action={() => ref.current.close()}
              />
            </View>
          </View>
        </SliderModalV2>
      </>
    );
  }
);
