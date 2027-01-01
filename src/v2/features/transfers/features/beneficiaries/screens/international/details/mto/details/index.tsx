import React, {useCallback, useMemo, useRef} from 'react';
import {useTranslation} from 'react-i18next';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import i18n from 'src/i18next/i18n';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';
import Icon from 'src/v2/components/atoms/media/icon';
import Loader from 'src/v2/components/atoms/loader';
import Text from 'src/v2/components/atoms/text';
import View from 'src/v2/components/atoms/view';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import BottomSheet, {
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import {Util} from 'urpay/utils';
import languageUtil from 'urpay/utils/languageUtil';
import Markdown from 'react-native-markdown-display';
import {
  DeliveryOption,
  getDeliveryOptionConstant,
} from 'src/v2/features/transfers/business/constants';
import styles from '../styles';

interface DetailsTabProps {
  cashbackValue: string | null;
  mtoDetails: any;
  mtoOffers: string[];
  deliveryOption?: string;
  loading: boolean;
}

const DetailsTab: React.FC<DetailsTabProps> = React.memo(
  ({cashbackValue, mtoDetails, mtoOffers, deliveryOption, loading}) => {
    const style = useStyle(styles);
    const {t} = useTranslation();
    const {AppStylesV2} = useTheme();
    const bottomSheetRef = useRef<BottomSheetRef>(null);

    const featureList = useMemo(() => {
      return mtoDetails?.metadata || mtoDetails?.mainMetadata || [];
    }, [mtoDetails]);

    const serviceDetails = useMemo(() => {
      return mtoDetails?.serviceDetails || null;
    }, [mtoDetails]);

    const markdownStyles = useMemo(
      () => ({
        body: {
          color: AppStylesV2.content_paragraph,
          fontSize: 13,
        },
        heading1: {
          color: AppStylesV2.content_heading,
        },
        heading2: {
          color: AppStylesV2.content_heading,
        },
        strong: {
          color: AppStylesV2.content_body,
        },
        list_item: {
          color: AppStylesV2.content_paragraph,
        },
        bullet_list_icon: {
          color: AppStylesV2.content_paragraph,
        },
        ordered_list_icon: {
          color: AppStylesV2.content_paragraph,
        },
      }),
      [AppStylesV2],
    );

    const deliveryOptionTitle = useMemo(() => {
      if (!deliveryOption) return {key: ''};
      const deliveryOptionEnum =
        deliveryOption === getDeliveryOptionConstant(DeliveryOption.CASH_PICKUP)
          ? DeliveryOption.CASH_PICKUP
          : deliveryOption ===
              getDeliveryOptionConstant(DeliveryOption.WALLET_TRANSFER)
            ? DeliveryOption.WALLET_TRANSFER
            : DeliveryOption.BANK_DEPOSIT;

      switch (deliveryOptionEnum) {
        case DeliveryOption.CASH_PICKUP:
          return {key: 'IntTransaction.SupportedPayout.Title'};
        case DeliveryOption.WALLET_TRANSFER:
          return {key: 'IntTransaction.SupportedWallets.Title'};
        default:
          return {key: 'IntTransaction.SupportedBank.Title'};
      }
    }, [deliveryOption]);

    const deliveryOptionDescription = useMemo(() => {
      if (!deliveryOption) return {key: ''};
      const deliveryOptionEnum =
        deliveryOption === getDeliveryOptionConstant(DeliveryOption.CASH_PICKUP)
          ? DeliveryOption.CASH_PICKUP
          : deliveryOption ===
              getDeliveryOptionConstant(DeliveryOption.WALLET_TRANSFER)
            ? DeliveryOption.WALLET_TRANSFER
            : DeliveryOption.BANK_DEPOSIT;

      switch (deliveryOptionEnum) {
        case DeliveryOption.CASH_PICKUP:
          return {key: 'IntTransaction.SupportedPayout.Des'};
        case DeliveryOption.WALLET_TRANSFER:
          return {key: 'IntTransaction.SupportedWallets.Des'};
        default:
          return {key: 'IntTransaction.SupportedBank.Des'};
      }
    }, [deliveryOption]);

    const handleShowTermsAndConditions = useCallback(() => {
      bottomSheetRef.current?.open();
    }, []);

    if (loading) {
      return (
        <View style={style.loadingContainer}>
          <Loader size="large" />
        </View>
      );
    }

    return (
      <View style={style.detailsTabContent}>
        <BottomSheet
          ref={bottomSheetRef}
          title={{key: 'neopInterna.Term.Title'}}
          closeButton={true}
          sheetSize="L"
          adjustToContentHeight={false}
          closeClickOutSide
          panGestureEnabled>
          <View style={style.termsSheetContent}>
            <View style={style.termsContainer}>
              <Text
                label={{key: 'neopInterna.Term.Title2'}}
                textSize="M"
                weight="bold"
                color={AppStylesV2.content_body}
              />
            </View>
            <View style={style.termsContainer}>
              <Text
                label={{key: 'neopInterna.Term.Label1'}}
                textSize="S"
                color={AppStylesV2.content_paragraph}
              />
            </View>
            <View style={style.termsContainer}>
              <Text
                label={{key: 'neopInterna.Term.Label2'}}
                textSize="S"
                color={AppStylesV2.content_paragraph}
              />
            </View>
          </View>
        </BottomSheet>

        {cashbackValue ? (
          <View style={style.offerCard}>
            <Text
              label={{key: 'neopInterna.MGram.Title2'}}
              textSize="M"
              weight="bold"
              color={AppStylesV2.content_body}
            />
            <Text
              label={{
                key: 'neopInterna.MGram.Cashback',
                interpolationMap: {
                  value: `$${cashbackValue}`,
                },
              }}
              textSize="S"
              color={AppStylesV2.content_paragraph}
            />
            <TouchableOpacity onPress={handleShowTermsAndConditions}>
              <Text
                label={{key: 'Terms&Conditions.Button'}}
                textSize="S"
                color={AppStylesV2.content_action}
                style={style.termsLink}
              />
            </TouchableOpacity>
          </View>
        ) : null}

        {mtoOffers.length > 0 && (
          <View style={style.moreDetailsCard}>
            <Text
              label={{key: 'IntTransfer.TransferAmount.Title1'}}
              textSize="M"
              weight="bold"
              color={AppStylesV2.content_heading}
              style={style.sectionTitle}
            />
            {mtoOffers.map((offer, index) => (
              <Text
                key={index}
                textSize="S"
                weight="light"
                color={AppStylesV2.content_paragraph}
                label={{key: offer}}
              />
            ))}
          </View>
        )}

        {serviceDetails && (
          <View style={style.moreDetailsCard}>
            <Text
              textSize="M"
              weight="bold"
              color={AppStylesV2.content_heading}
              label={deliveryOptionTitle}
              style={style.sectionTitle}
            />
            <Text
              textSize="S"
              weight="light"
              color={AppStylesV2.content_paragraph}
              label={deliveryOptionDescription}
            />
            <PageSpace size={8} />
            <Markdown style={markdownStyles}>
              {i18n.language === 'ar'
                ? serviceDetails.descriptionAr || ''
                : serviceDetails.descriptionEn || ''}
            </Markdown>
          </View>
        )}

        <View style={style.moreDetailsCard}>
          <Text
            label={{key: 'IntTransfer.TransferAmount.Title2'}}
            textSize="M"
            weight="bold"
            color={AppStylesV2.content_heading}
            style={style.sectionTitle}
          />
          {featureList?.length > 0 ? (
            featureList.map((item: any, idx: number) => {
              const iconName = Util.Functions.getCompetitiveDetailIcon(
                item.key,
                item.isMain,
                false,
              );
              const title = Util.Functions.mtoDetailTextMapping(
                t,
                item.key,
                i18n.language === 'ar' ? item.valueAr : item.valueEn,
                true,
                i18n.language === 'ar' ? item.valueAr : item.valueEn,
              );

              return (
                <View key={`${item.key}-${idx}`} style={style.detailItem}>
                  <Icon name={iconName || 'info'} width={24} height={24} />
                  <View style={style.detailTextContainer}>
                    <Text
                      label={title}
                      textSize="S"
                      weight="bold"
                      color={AppStylesV2.content_heading}
                    />
                    {item.descriptionEn ? (
                      <Text
                        label={languageUtil.translate({
                          en: item.descriptionEn,
                          ar: item.descriptionAr,
                        })}
                        textSize="XS"
                        color={AppStylesV2.neutrals_1000}
                      />
                    ) : null}
                  </View>
                </View>
              );
            })
          ) : (
            <Text
              label={{key: 'beneficiaries.details'}}
              textSize="S"
              color={AppStylesV2.content_body}
            />
          )}
        </View>
      </View>
    );
  },
);

export default DetailsTab;
