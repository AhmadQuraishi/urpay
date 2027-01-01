import React, {forwardRef} from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
import Icon from 'src/components/IconsV2';
import ButtonV2 from 'src/components/ButtonV2';
import Text from 'src/components/TextV2/TextV2';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import {PageSpace} from 'src/components/PageSpace/pageSpace';
import getTestId from 'urpay/utils/getTestId';

const RejectNonMandatoryModal = forwardRef(({onClose, onNoThanks, onReject}, ref) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  return (
    <SliderModalV2
      {...getTestId('SliderModalV2.reject-pro-modal')}
      ref={ref}
      snapPoint={500}
      selectedHeightIndex={1}
      maxHeight={450}
      headerLineColor={AppStylesV2.background_light}
      headerLineWidth={80}>
      <View
        {...getTestId('View.reject-pro-modal-content')}
        style={{
          height: '100%',
          width: '100%',
          alignItems: 'center',
          padding: AppStylesV2.page_padding,
        }}>
        <View
          {...getTestId('View.reject-pro-text-container')}
          style={{marginTop: 15}}>
          <Text
            {...getTestId('Text.reject-pro-title')}
            align={'center'}
            weight={'510'}
            size={24}>
            {t('Consent.RejectPro.Title')}
          </Text>
          <PageSpace
            {...getTestId('PageSpace.reject-pro-title-spacing')}
          />
          <Text
            {...getTestId('Text.reject-pro-description')}
            align={'center'}
            size={18}
            color={AppStylesV2.content_paragraph}
            weight={'40'}
>
            {t('Consent.RejectPro.Description')}
          </Text>
        </View>
        <PageSpace
          {...getTestId('PageSpace.reject-pro-description-spacing')}
          size={40}
        />
        <View
          {...getTestId('View.reject-pro-buttons-container')}
          style={{width: '100%'}}>
          <ButtonV2
            {...getTestId('Button.no-thanks')}
            label={t('NoThanks.Button')}
            fontStyle={{fontWeight: '500'}}
            type="secondary"
            textColor={AppStylesV2.primary}
            action={onNoThanks}
          />
          <PageSpace
            {...getTestId('PageSpace.reject-pro-button-spacing')}
            size={10}
          />
          <ButtonV2
            {...getTestId('Button.reject')}
            label={t('Reject.Button')}
            fontStyle={{fontWeight: '500'}}
            type="primary"
            action={onReject}
          />
        </View>
      </View>
    </SliderModalV2>
  );
});

export default RejectNonMandatoryModal;
