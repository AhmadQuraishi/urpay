import React, {forwardRef} from 'react';
import {View, Linking} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
import Icon from 'src/components/IconsV2';
import ButtonV2 from 'src/components/ButtonV2';
import Text from 'src/components/TextV2/TextV2';
import {SliderModalV2} from 'src/components/SliderModalV2/sliderModalV2';
import {PageSpace} from 'src/components/PageSpace/pageSpace';
import getTestId from 'urpay/utils/getTestId';

const RejectMandatoryModal = forwardRef(
  ({onClose, onInsideSaudiArabia, onOtherCountry, isPrivacy = false}, ref) => {
    const {AppStylesV2} = useTheme();
    const {t} = useTranslation();
    const titleKey = isPrivacy
      ? 'Consent.RejectPolicy.Title'
      : 'Consent.RejectTerms.Title';
    const descriptionKey = isPrivacy
      ? 'Consent.RejectPolicy.Description'
      : 'Consent.RejectTerms.Description';

    return (
      <SliderModalV2
        {...getTestId('SliderModalV2.reject-terms-modal')}
        ref={ref}
        snapPoint={700}
        selectedHeightIndex={1}
        maxHeight={570}
        headerLineColor={AppStylesV2.background_light}
        headerLineWidth={80}>
        <View
          {...getTestId('View.reject-terms-modal-content')}
          style={{
            height: '100%',
            width: '100%',
            alignItems: 'center',
            padding: AppStylesV2.page_padding,
          }}>
          <Icon
            {...getTestId('Icon.reject-terms-warning')}
            name="WarningTriangleRed"
            width={100}
            height={100}
            fill="red"
          />
          <View
            {...getTestId('View.reject-terms-text-container')}
            style={{marginTop: 15}}>
          <Text
              {...getTestId('Text.reject-terms-title')}
              align={'center'}
              weight={'510'}
              size={24}>
              {t(titleKey)}
            </Text>
            <PageSpace {...getTestId('PageSpace.reject-terms-title-spacing')} />
          <Text
              {...getTestId('Text.reject-terms-description')}
              align={'center'}
              size={16}
              weight={'400'}
              color={AppStylesV2.content_paragraph}>
              {t(descriptionKey)}
            </Text>
          </View>
          <PageSpace
            {...getTestId('PageSpace.reject-terms-description-spacing')}
            size={40}
          />
          <View
            {...getTestId('View.reject-terms-buttons-container')}
            style={{width: '100%'}}>
            <ButtonV2
              {...getTestId('Button.other-country')}
              label={t('OtherCountry.Button')}
              fontStyle={{fontWeight: '500'}}
              type="secondary"
              textColor={AppStylesV2.content_action}
              action={onOtherCountry}
            />

            <PageSpace
              {...getTestId('PageSpace.reject-terms-button-spacing')}
              size={10}
            />
            <ButtonV2
              {...getTestId('Button.inside-ksa')}
              label={t('InsideKSA.Button')}
              fontStyle={{fontWeight: '500'}}
              type="secondary"
              textColor={AppStylesV2.content_action}
              action={onInsideSaudiArabia}
            />
          </View>
        </View>
      </SliderModalV2>
    );
  }
);

export default RejectMandatoryModal;
