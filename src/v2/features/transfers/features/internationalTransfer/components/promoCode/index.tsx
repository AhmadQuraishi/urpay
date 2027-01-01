import React from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';
import Card from 'src/v2/components/atoms/card';
import InputField from 'src/v2/components/atoms/inputField';
import Button from 'src/v2/components/atoms/button';
import {
  BUTTON_TYPES,
  BUTTON_APPEARANCE,
} from 'src/v2/components/atoms/button/constants';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import Link from 'src/v2/components/atoms/link';
import Icon from 'src/v2/components/atoms/media/icon';
import { styles } from './styles';
import PromoCodeModal from '../promoCodeModal';
import { useController } from './useController';
import { PROMO_CODE_STATUS } from '../../constants';
import { CARD_SHADOW_STYLES } from 'src/v2/components/atoms/card/constants';

export interface IPromoCodeProps {
  scrollRef?: React.RefObject<{ scrollToEnd?: () => void }>;
  cardStyle?: Record<string, unknown>;
}

const PromoCode: React.FC<IPromoCodeProps> = ({ scrollRef, cardStyle }) => {
  const { t } = useTranslation();
  const { AppStylesV2 } = useTheme();
  const style = useStyle(styles);

  const {
    promoCodeValue,
    promoCodeStatus,
    promoMessage,
    promoCodeModalRef,
    isRemoveAction,
    isLoading,
    isDisabled,
    showViewPromoCodes,
    setPromoCodeValue,
    handlePromoCodeAction,
    handleViewPromoCodes,
    handlePromoCodeSelect,
    handleInputFocus,
  } = useController({
    scrollRef,
  });

  return (
    <>
      <Card style={cardStyle} type={CARD_SHADOW_STYLES.M}>
        <View style={style.container}>
          {showViewPromoCodes && (<View style={style.headerRow}>
            <Text
              label={{ key: 'IntTransfer.Confirmation.Labelpromo' }}
              textSize="M"
              weight="medium"
              color={AppStylesV2.content_heading}
            />
            <Link
              label={{ key: 'neopRemitt.ViewCodes' }}
              onPress={handleViewPromoCodes}
              textSize="S"
            />
          </View>
          )}
          <View style={style.inputWrapper}>
            <InputField
              placeholder={
                promoCodeValue ? undefined : { key: 'IntTransfer.Confirmation.Labelpromo' }
              }
              value={promoCodeValue}
              onTextChange={setPromoCodeValue}
              disabled={promoCodeStatus !== PROMO_CODE_STATUS.IDLE}
              style={style.inputField}
              containerStyle={style.inputFieldContainer}
              inputHeight={48}
              endElement={
                <Button
                  label={
                    isRemoveAction
                      ? { key: 'Remove.Button' }
                      : { key: 'Apply.Button' }
                  }
                  onPress={handlePromoCodeAction}
                  type={
                    isRemoveAction
                      ? BUTTON_TYPES.NEGATIVE_STATE
                      : BUTTON_TYPES.SECONDARY_DEFAULT
                  }
                  appearance={BUTTON_APPEARANCE.SMALL}
                  disabled={isDisabled}
                  loading={isLoading}
                />
              }
              onFocus={handleInputFocus}
            />
          </View>
        </View>
      </Card>
      {promoMessage && (
        <View style={style.messageContainer}>
          <Icon
            name={promoMessage.type === 'success' ? 'TickCircle' : 'CircleInfo'}
            width={16}
            height={16}
            fill={
              promoMessage.type === 'success'
                ? AppStylesV2.content_positive
                : AppStylesV2.content_negative
            }
            style={style.messageIcon}
          />
          <Text
            label={promoMessage.text}
            textSize="XS"
            color={
              promoMessage.type === 'success'
                ? AppStylesV2.content_positive
                : AppStylesV2.content_negative
            }
            style={style.messageText}
          />
        </View>
      )}
      {showViewPromoCodes && (
        <PromoCodeModal
          ref={promoCodeModalRef}
          onPromoCodeSelect={handlePromoCodeSelect}
        />
      )}
    </>
  );
};

export default React.memo(PromoCode);
