// @ts-nocheck
import React, {useRef, useCallback, useMemo} from 'react';
import Card from 'src/v2/components/atoms/card';
import {useStyle} from 'src/Theme/useStyle';
import {styles as createStyles} from './styles';
import Text from 'src/v2/components/atoms/text';
import Divider from 'src/v2/components/atoms/divider';
import Image from 'src/v2/components/atoms/media/image';
import Icon from 'src/v2/components/atoms/media/icon';
import RadioButton from 'src/v2/components/atoms/radioButton';
import {RADIO_SIZE} from 'src/v2/components/atoms/radioBase/constants';
import {useTheme} from 'src/Theme/useTheme';
import {Util} from 'urpay/utils';
import {useTranslation} from 'react-i18next';
import View from 'src/v2/components/atoms/view';
import SkeletonBase from 'src/v2/components/atoms/base/skeletonBase';
import Button from 'src/v2/components/atoms/button';
import {
  BUTTON_TYPES,
  BUTTON_APPEARANCE,
} from 'src/v2/components/atoms/button/constants';
import CashbackTag from '../cashbackTag';
import {useController} from './useController';
import {INTERNATIONAL_TRANSFER_CONSTANTS, MTO_STATUS} from '../../constants';
import AmountLabel from 'src/v2/components/atoms/amountLabel';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import {IDropDownOption} from 'src/v2/components/organisms/form/dropDownListField';
import {IInternationalTransferContext} from '../../types';
import {IMetadataItem} from 'src/v2/features/transfers/business/types';
import MTODetailsModal, {type IMTODetailsModalRef} from '../mtoDetailsModal';

export {useController};
export type {IMTOCardController} from './useController';

export interface IMTOCardProps {
  option: IDropDownOption;
  selected: boolean;
  onSelect: (option: IDropDownOption) => void;
  context: IInternationalTransferContext;
  onRefresh?: (id: string) => void;
}

const MTOCard: React.FC<IMTOCardProps> = ({
  option,
  selected,
  onSelect,
  context,
  onRefresh,
}) => {
  const style = useStyle(createStyles);
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const mtoDetailsModalRef = useRef<IMTODetailsModalRef>(null);

  const {
    status,
    meta,
    rate,
    fee,
    vat,
    iconPath,
    mainMetadata,
    fromSAR,
    includeFeesAndVatOnSender,
    receiverCurrency,
    providerName,
    displayAmount,
    isDisabledCondition,
    hasRequiredData,
    getHintMessage,
    getIconPath,
  } = useController({option, context});

  const handleSelect = useCallback(() => {
    if (status === MTO_STATUS.FAILED || isDisabledCondition || !hasRequiredData)
      return;
    onSelect(option);
  }, [status, isDisabledCondition, hasRequiredData, onSelect, option]);

  const onMoreInfo = useCallback(() => {
    mtoDetailsModalRef?.current?.open();
  }, []);

  const beneficiaryDetailsObj = useMemo(() => {
    return (
      context?.states?.beneficiaryDetails ||
      (context?.states?.receiverCountry?.countryCode &&
      context?.states?.receiverCurrency?.currencyIso3Code
        ? {
            countryCode: context.states.receiverCountry.countryCode,
            receiverCurrency: context.states.receiverCurrency.currencyIso3Code,
            deliveryOption: context.states.deliveryOption,
          }
        : undefined)
    );
  }, [
    context?.states?.beneficiaryDetails,
    context?.states?.receiverCountry?.countryCode,
    context?.states?.receiverCurrency?.currencyIso3Code,
    context?.states?.deliveryOption,
  ]);

  return (
    <View style={style.cardWrapper}>
      <Card
        style={[
          style.card,
          selected ? style.cardSelected : style.cardDefault,
          !hasRequiredData && style.skeletonCard,
        ]}
        onPress={handleSelect}
        disabled={
          status === MTO_STATUS.FAILED ||
          isDisabledCondition ||
          !hasRequiredData
        }>
        {/* CashbackTag — part of layout, rendered at top of card */}
        {meta.cashbackEligible && (
          <CashbackTag
            eligible={meta.cashbackEligible}
          />
        )}

        {status === MTO_STATUS.FAILED ? (
          <View style={style.failedRow}>
            <View style={style.logoWrapperCenter}>
              <Image
                name={getIconPath()}
                style={[style.logoImage, style.logoImageFailed]}
                resizeMode="contain"
              />
            </View>
            <View style={style.errorMessage}>
              <Icon
                name="Info"
                width={15}
                height={15}
                fill={AppStylesV2.content_body}
              />
              <Text
                textSize="XXS"
                color={AppStylesV2.content_paragraph}
                style={style.errorText}
                label={{key: 'beneficiaries.messages.serviceUnavailable'}}
              />
            </View>
            {onRefresh && (
              <Button
                label={{key: 'beneficiaries.refresh'}}
                onPress={() => onRefresh(option.value)}
                type={BUTTON_TYPES.SECONDARY_DEFAULT}
                appearance={BUTTON_APPEARANCE.SMALL}
              />
            )}
          </View>
        ) : !hasRequiredData ? (
          <SkeletonBase
            skeletonShape={
              <>
                {/* Section 1: Logo + Amount block + Radio */}
                <View style={style.skeletonBody}>
                  <View style={style.skeletonLogo} />
                  <View style={style.skeletonLines}>
                    <View style={style.skeletonLine1} />
                    <View style={style.skeletonLine2} />
                    <View style={style.skeletonLine3} />
                  </View>
                  <View style={style.skeletonRadio} />
                </View>

                {/* Section 2: Divider */}
                <View style={style.skeletonDivider} />

                {/* Section 3: Badge row (3 icon+text pairs + button) */}
                <View style={style.skeletonBadgeRow}>
                  {[0, 1, 2].map(i => (
                    <View key={i} style={style.skeletonBadge}>
                      <View style={style.skeletonBadgeIcon} />
                      <View style={style.skeletonBadgeText} />
                    </View>
                  ))}
                  <View style={style.skeletonButton} />
                </View>
              </>
            }
          />
        ) : (
          <View style={style.topRow}>
            <View style={style.leftBlock}>
              {!!iconPath && (
                <Image
                  name={getIconPath()}
                  style={style.logoImage}
                  resizeMode="contain"
                />
              )}
              <View style={style.amountBlock}>
                <AmountLabel
                  amountSize="XL"
                  currencySize="XL"
                  decimalSize="M"
                  amount={displayAmount}
                  currency={
                    fromSAR
                      ? receiverCurrency
                      : INTERNATIONAL_TRANSFER_CONSTANTS.defaultCurrencySAR
                  }
                  containerStyle={style.amountLabel}
                />
                <PageSpace size={4} />
                {!!rate && (
                  <View style={style.rateBlock}>
                    <AmountLabel
                      amountSize="XXS"
                      currencySize="XXS"
                      decimalSize="XXS"
                      amount={1}
                      textColor={AppStylesV2.content_paragraph}
                    />
                    <Text
                      textSize="XXS"
                      color={AppStylesV2.content_paragraph}
                      label="="
                    />
                    <AmountLabel
                      amountSize="XXS"
                      currencySize="XXS"
                      decimalSize="XXS"
                      amount={rate}
                      textColor={AppStylesV2.content_paragraph}
                      currency={receiverCurrency}
                    />
                  </View>
                )}
                {fee !== undefined && (
                  <View style={style.feeBlock}>
                    <Text
                      textSize="XXS"
                      style={style.feeVatText}
                      color={AppStylesV2.content_paragraph}
                      label={{key: 'transfer.fee'}}
                    />
                    <Text
                      textSize="XXS"
                      style={style.feeVatText}
                      color={AppStylesV2.content_paragraph}
                      label={': '}
                    />
                    <AmountLabel
                      amountSize="XXS"
                      currencySize="XXS"
                      decimalSize="XXS"
                      amount={fee}
                      textColor={AppStylesV2.content_paragraph}
                    />
                  </View>
                )}
                {vat !== undefined && (
                  <View style={style.feeBlock}>
                    <Text
                      textSize="XXS"
                      style={style.feeVatText}
                      color={AppStylesV2.content_paragraph}
                      label={{key: 'transfer.vat'}}
                    />
                    <Text
                      textSize="XXS"
                      style={style.feeVatText}
                      color={AppStylesV2.content_paragraph}
                      label={': '}
                    />
                    <AmountLabel
                      amountSize="XXS"
                      currencySize="XXS"
                      decimalSize="XXS"
                      amount={vat}
                      textColor={AppStylesV2.content_paragraph}
                    />
                  </View>
                )}
              </View>
            </View>
            <View style={style.radioContainer}>
              <RadioButton
                style={style.radioButton}
                id={String(option.value)}
                selected={selected}
                onSelect={handleSelect}
                size={RADIO_SIZE.LARGE}
              />
            </View>
          </View>
        )}

        {mainMetadata &&
          mainMetadata.length > 0 &&
          hasRequiredData &&
          status !== MTO_STATUS.FAILED && (
            <>
              <PageSpace size={8} />
              <Divider type="cell_divider" />
              <PageSpace size={8} />
              <View style={style.badgesRow}>
                {mainMetadata.map((metadata: IMetadataItem, idx: number) => {
                  const iconName = Util.Functions.getCompetitiveDetailIcon(
                    metadata.key,
                    true,
                  );
                  const label = Util.Functions.mtoDetailTextMapping(
                    t,
                    metadata.key,
                    metadata.valueEn,
                    false,
                    context?.states?.language === 'ar'
                      ? metadata.valueAr
                      : metadata.valueEn,
                  );
                  return (
                    <View
                      key={`${option.value}-meta-${idx}`}
                      style={style.badge}>
                      <Icon
                        width={16}
                        height={16}
                        name={iconName}
                        style={style.badgeIcon}
                      />
                      <Text
                        textSize="XS"
                        color={AppStylesV2.content_paragraph}
                        label={label}
                      />
                    </View>
                  );
                })}
                <View style={style.moreInfoButtonContainer}>
                  <Button
                    style={style.moreInfoButton}
                    label={{key: 'MoreInfo.Button'}}
                    onPress={() => onMoreInfo()}
                    type={BUTTON_TYPES.TEXT_ACTION}
                    appearance={BUTTON_APPEARANCE.SMALL}
                  />
                </View>
              </View>
            </>
          )}
      </Card>

      {isDisabledCondition &&
        hasRequiredData &&
        status !== MTO_STATUS.FAILED && (
          <View style={style.hintContainer}>
            <Icon
              name="Info"
              width={15}
              height={15}
              fill={AppStylesV2.button_primary}
              style={style.hintIcon}
            />
            <Text
              textSize="XXS"
              color={AppStylesV2.content_paragraph}
              label={getHintMessage()}
            />
          </View>
        )}

      <MTODetailsModal
        ref={mtoDetailsModalRef}
        metadata={mainMetadata}
        mto={option.value || providerName}
        icon={getIconPath(true)}
        serviceDetails={
          meta.serviceDetails as
            | {descriptionEn?: string; descriptionAr?: string}
            | undefined
        }
        deliveryOption={context?.states?.deliveryOption}
        beneficiaryDetails={beneficiaryDetailsObj}
      />
    </View>
  );
};

export default React.memo(MTOCard);
