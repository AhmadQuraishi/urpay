import React, {forwardRef} from 'react';
import {View} from 'react-native';
import IconsV2 from 'src/components/IconsV2';
import {Loader} from 'src/components/Loader';
import {PageSpace, TextV2} from 'urpay/components';
import getTestId from 'urpay/utils/getTestId';
import {Util} from 'urpay/utils';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import Images from 'src/components/images';
import {useTheme} from 'src/Theme/useTheme';
import Markdown from 'react-native-markdown-display';
import languageUtil from 'src/util/languageUtil';

type MTOCompetitiveDetailsSliderProps = {
  isOffersLoading: boolean;
  metadata: Array<{key: string; value: string}>;
  mtosOffers: any;
  mto: string;
  icon: any;
  t: any;
  i18n: any;
  serviceDetails?: string,
  deliveryOption?: string
}

export const MTOCompetitiveDetailsSlider = forwardRef((props: MTOCompetitiveDetailsSliderProps, ref) => {

  const {AppStylesV2} = useTheme();
  const {isOffersLoading, metadata, mtosOffers, mto, icon, t, i18n} = props;

  return (<SliderModalV2
    {...getTestId('SliderModalV2.b11f1fc4-60a7-4d4c-b426-40fe18a5accd')}
    ref={ref}
    withPaddingBottom={true}
    bgColor={AppStylesV2.background_light}
    headerLineWidth={80}
    panGestureEnabled={true}>
    <View style={{paddingHorizontal: 22}}>
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'row',
          paddingBottom: 16,
        }}>
        <Images
          name={icon}
          resizeMode={'contain'}
          style={{height: 42, width: mto === Util.Constants.TRANSFER_OPTIONS.WU ? '100%' : 42, marginEnd: 8}} />

        <TextV2 weight='regular' size='24'>
          {t(Util.Functions.getMTOName(mto))}
        </TextV2>
      </View>
      {mtosOffers?.[mto] && (
        <>
          <View>
            <TextV2 weight='regular' size='16'>
              {t('IntTransfer.TransferAmount.Title1')}
            </TextV2>
            <PageSpace size={10} />

            {mtosOffers?.[mto]?.map((offer, index) => (
              <TextV2
                key={index}
                weight='light'
                size='14'
                color={AppStylesV2.content_paragraph}>
                {t(offer)}
              </TextV2>
            ))}
            <PageSpace size={24} />
          </View>
        </>
      )}
      {props?.serviceDetails && (
        <>
          <View
            style={{
              backgroundColor: AppStylesV2.page_padding,
              borderRadius: 16,
              padding: 16,
            }}>
            <TextV2 weight="regular" size={16}>
              {props.deliveryOption ===
              Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.CASH_PICKUP
                ? t('IntTransaction.SupportedPayout.Title')
                : props.deliveryOption ===
                Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT
                  .WALLET_TRANSFER
                  ? t('IntTransaction.SupportedWallets.Title')
                  : t('IntTransaction.SupportedBank.Title')}
            </TextV2>
            <TextV2
              weight="light"
              color={ AppStylesV2.content_paragraph}
              style={{marginTop: 8}}
              size={14}>
              {props.deliveryOption ===
              Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.CASH_PICKUP
                ? t('IntTransaction.SupportedPayout.Des')
                : props.deliveryOption ===
                Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT
                  .WALLET_TRANSFER
                  ? t('IntTransaction.SupportedWallets.Des')
                  : t('IntTransaction.SupportedBank.Des')}
            </TextV2>
            <Markdown style={{
              body: {
                fontSize: 14,
                fontFamily: 'SF Pro',
                color: AppStylesV2.content_paragraph,
                fontWeight: '400',
                marginTop: 8,
                textAlign: 'left',
              },
            }}>{i18n.language === 'en'
              ? props?.serviceDetails?.descriptionEn
              : props?.serviceDetails?.descriptionAr}</Markdown>
          </View>
          <PageSpace size={24} />
        </>
      )}
      <Loader
        {...getTestId('Loader.62416342-7195-4573-be96-d135f4d2162e')}
        visible={isOffersLoading}
      />

      {metadata?.length > 0 && (<View>
        <TextV2 weight='regular' size='16'>
          {t('IntTransfer.TransferAmount.Title2')}
        </TextV2>
        <PageSpace size={10} />

        {metadata?.map((md, index) => (
          <React.Fragment key={index}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginEnd: 18,
                marginBottom: 2,
              }}>
              <IconsV2
                style={{marginEnd: 8}}
                name={Util.Functions.getCompetitiveDetailIcon(
                  md.key,
                  false,
                )}
              />

              <TextV2 size='14'>
                {md.iconHeaderEn && md.iconHeaderAr
                  ? languageUtil.translate({
                    en: md.iconHeaderEn,
                    ar: md.iconHeaderAr,
                  }) : Util.Functions.mtoDetailTextMapping(
                    t,
                    md.key,
                    md.valueEn,
                    true,
                    languageUtil.translate({
                      en: md.valueEn,
                      ar: md.valueAr,
                    }),
                  )}
              </TextV2>
            </View>

            <View style={{marginStart: 29}}>
              <TextV2
                weight='light'
                size='14'
                color={AppStylesV2.content_paragraph}>
                {t(
                  md[
                    `${i18n.language === 'ar' ? 'descriptionAr' : 'descriptionEn'}`
                    ],
                )}
              </TextV2>
            </View>
            <PageSpace />
          </React.Fragment>
        ))}
      </View>)}
    </View>
  </SliderModalV2>);
});
