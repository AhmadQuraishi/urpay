import getTestId from 'src/util/getTestId';
import TextV2 from 'src/components/TextV2';
import Button from 'src/components/ButtonV2';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useRef,
} from 'react';
import {useTranslation} from 'react-i18next';
import Icon from 'src/components/IconsV2';
import {View} from 'react-native';
import {useTheme} from 'src/Theme/useTheme';

export default forwardRef(function (props, ref) {
  const {AppStylesV2} = useTheme();
  const modalRef = useRef();
  const {t} = useTranslation();

  useImperativeHandle(ref, () => ({
    open: () => modalRef.current?.open(),
  }));

  const closeModal = useCallback(() => {
    modalRef.current?.close();
  }, []);

  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.eecf2d6e-7c13-4e42-9094-43c05925aa65')}
      ref={modalRef}
      snapPoint={500}
      maxHeight={450}>
      <View
        {...getTestId('View.b49c74ae-007d-46e6-9414-e58884cb5aec')}
        style={{
          justifyContent: 'space-between',
          alignItems: 'center',
          flex: 1,
          height: 350,
          marginTop: 30,
          marginHorizontal: 0,
        }}>
        <Icon
          {...getTestId('Icon.3ae391a4-7596-401e-913a-d7a9dbc43d60')}
          name={'Info'}
          width={90}
          height={90}
          fill={AppStylesV2.primary}
        />
        <View
          {...getTestId('View.5b72a820-0809-4ee0-bf0f-fa68c096d9d8')}
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            paddingVertical: 15,
          }}>
          <TextV2
            {...getTestId('TextV2.d68bf86f-2af4-4b61-86b7-1d7eb3047ead')}
            size={24}
            weight={'bold'}
            color={AppStylesV2.content_heading}
            style={{marginBottom: 15, textAlign: 'center'}}>
            {props?.errorCode === 'E570017'
              ? t('MoneyReq.Currency.Title')
              : t('MoneyReq.Trans2Count.Title')}
          </TextV2>
          <TextV2
            {...getTestId('TextV2.e336af49-bb77-41dd-bd41-c76e003f622c')}
            size={16}
            weight={'light'}
            color={AppStylesV2.content_paragraph}
            style={{textAlign: 'center', paddingHorizontal: 12}}>
            {props?.errorCode === 'E570016'
              ? t('MoneyReq.Trans2Delivery', {
                  deliveryOption: t(`beneficiaries.${props?.deliveryOption}`),
                  country: props?.country,
                })
              : t('MoneyReq.Trans2Currency', {
                  deliveryOption: t(`beneficiaries.${props?.deliveryOption}`),
                  country: props?.country,
                  currency: props?.currency,
                })}
          </TextV2>
        </View>
        <View
          {...getTestId('View.15e71a78-ca06-47ce-8444-25bd376b16f0')}
          style={{
            bottom: 0,
            width: '100%',
            justifyContent: 'flex-end',
            paddingHorizontal: 16,
          }}>
          <Button
            {...getTestId('Button.15e71a78-ca06-47ce-8444-25bd376b16f1')}
            label={t('Done.Button')}
            action={closeModal}
            type={'secondary'}
          />
        </View>
      </View>
    </SliderModalV2>
  );
});
