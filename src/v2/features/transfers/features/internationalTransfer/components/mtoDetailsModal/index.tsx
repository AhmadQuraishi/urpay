import React, {
  forwardRef,
  useImperativeHandle,
  useRef,
  useMemo,
  useState,
  useCallback,
} from 'react';
import {View, ScrollView} from 'react-native';
import {
  BottomSheet,
  BottomSheetRef,
} from 'src/v2/components/organisms/bottomSheet';
import {useTheme} from 'src/Theme/useTheme';
import {useTranslation} from 'react-i18next';
import {useStyle} from 'src/Theme/useStyle';
import Text from 'src/v2/components/atoms/text';
import Image from 'src/v2/components/atoms/media/image';
import Icon from 'src/v2/components/atoms/media/icon';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import Markdown from 'react-native-markdown-display';
import {Util} from 'urpay/utils';
import languageUtil from 'src/util/languageUtil';
import {mtoFactory} from 'src/v2/features/transfers/business/factories';
import {getMTOName} from '../../utils/mtoUtils';
import {
  DeliveryOption,
  getDeliveryOptionConstant,
} from 'src/v2/features/transfers/business/constants';
import {
  IBeneficiaryDetails,
} from 'src/v2/features/transfers/business/types';
import {transferService} from 'src/v2/features/transfers/business';
import {styles as createStyles} from './styles';
import Loader from 'src/v2/components/atoms/loader';

export interface IMTODetailsModalProps {
  metadata:any
  mto: string;
  icon: string;
  serviceDetails?: {
    descriptionEn?: string;
    descriptionAr?: string;
  };
  deliveryOption?: string;
  beneficiaryDetails?: IBeneficiaryDetails;
}

export interface IMTODetailsModalRef {
  open: () => void;
  close: () => void;
}

const MTODetailsModal = forwardRef<IMTODetailsModalRef, IMTODetailsModalProps>(
  (
    {metadata, mto, icon, serviceDetails, deliveryOption, beneficiaryDetails},
    ref
  ) => {
    const {AppStylesV2} = useTheme();
    const {t, i18n} = useTranslation();
    const style = useStyle(createStyles);
    const bottomSheetRef = useRef<BottomSheetRef>(null);
    const [mtosOffers, setMTOsOffers] = useState<Record<
      string,
      string[]
    > | null>(null);
    const [isOffersLoading, setIsOffersLoading] = useState(true);

    // Fetch MTO offers when modal opens
    // Supports both transfer mode (beneficiaryDetails) and estimator mode (needs to be passed via props)
    const fetchMTOsOffers = useCallback(async () => {
      // Extract countryCode and currency from beneficiaryDetails
      const countryCode = beneficiaryDetails?.countryCode;
      const currency = beneficiaryDetails?.receiverCurrency;

      if (!countryCode || !currency || !deliveryOption) {
        return;
      }

      try {
        setIsOffersLoading(true);
        const response = await transferService.getMTOsOffers({
          countryCode,
          currency,
          deliveryOption: deliveryOption,
        });
        const body = response?.withError ? null : (response?.body ?? response);
        setMTOsOffers(body?.mtoOffers || null);
      } catch (error) {
        // Silently fail - offers are optional
        console.warn('Failed to fetch MTO offers:', error);
      } finally {
        setTimeout(() => {
          setIsOffersLoading(false);
        }, 500); // Add slight delay for better UX when loading state is brief
      }
    }, [
      beneficiaryDetails?.countryCode,
      beneficiaryDetails?.receiverCurrency,
      deliveryOption,
    ]);

    useImperativeHandle(ref, () => ({
      open: () => {
        bottomSheetRef.current?.open();
      },
      close: () => {
        bottomSheetRef.current?.close();
      },
    }));

    // Fetch offers when modal opens
    const handleModalOpened = useCallback(() => {
      fetchMTOsOffers();
    }, [fetchMTOsOffers]);

    const mtoName = useMemo(() => {
      return getMTOName(mto);
    }, [mto]);

    const isWesternUnion = useMemo(() => {
      return mtoFactory.isWesternUnionMTO(mto);
    }, [mto]);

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

    return (
      <BottomSheet
        ref={bottomSheetRef}
        withDragHandle={true}
        panGestureEnabled={true}
        adjustToContentHeight
        scrollEnabled={true}
        onOpened={handleModalOpened}
        title={{key: 'neopRemitt.ProviderDets.Header'}}
        subtitle={{key: 'neopRemitt.ProviderDets.Des1'}}>
        <ScrollView
          style={style.container}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="always"
          contentContainerStyle={style.scrollContent}>
          {/* Header with MTO Icon and Name */}

          {isOffersLoading ? (
            <View style={style.loadingView}>
              <Loader size="medium" />
            </View>
          ) : (
            <>
              <View style={style.header}>
                <Image
                  name={icon}
                  resizeMode="contain"
                  style={[style.icon, isWesternUnion && style.iconWU]}
                />
                <Text
                  textSize="XL"
                  weight="regular"
                  label={{key: mtoName}}
                  style={style.mtoName}
                />
              </View>

              {mtosOffers?.[mto] && mtosOffers[mto].length > 0 && (
                <View style={style.section}>
                  <Text
                    textSize="M"
                    weight="regular"
                    label={{key: 'IntTransfer.TransferAmount.Title1'}}
                  />
                  <PageSpace size={10} />
                  {mtosOffers[mto].map((offer, index) => (
                    <Text
                      key={index}
                      textSize="S"
                      weight="light"
                      color={AppStylesV2.content_paragraph}
                      label={{key: offer}}
                    />
                  ))}
                  <PageSpace size={24} />
                </View>
              )}

                        {serviceDetails && (
            <>
              <View>
                <Text
                  textSize="M"
                  weight="regular"
                  label={deliveryOptionTitle}
                />
                <Text
                  textSize="S"
                  weight="light"
                  color={AppStylesV2.content_paragraph}
                  style={style.serviceDescription}
                  label={deliveryOptionDescription}
                />
                <Markdown>
                  {i18n.language === 'ar'
                    ? serviceDetails.descriptionAr || ''
                    : serviceDetails.descriptionEn || ''}
                </Markdown>
              </View>
              <PageSpace size={24} />
            </>
          )}

          {metadata && metadata.length > 0 && (
            <View style={style.section}>
              <Text
                textSize="M"
                weight="regular"
                label={{key: 'IntTransfer.TransferAmount.Title2'}}
              />
              <PageSpace size={10} />
              {metadata.map((md, index) => {
                const iconName = Util.Functions.getCompetitiveDetailIcon(
                  md.key,
                  false,
                  false
                );
                const headerText =
                  md.iconHeaderEn && md.iconHeaderAr
                    ? languageUtil.translate({
                        en: md.iconHeaderEn as string,
                        ar: md.iconHeaderAr as string,
                      })
                    : Util.Functions.mtoDetailTextMapping(
                        t,
                        md.key,
                        md.valueEn || '',
                        true,
                        languageUtil.translate({
                          en: md.valueEn || '',
                          ar: md.valueAr || '',
                        })
                      );
                const descriptionKey =
                  i18n.language === 'ar' ? 'descriptionAr' : 'descriptionEn';
                const description = md[descriptionKey] as string | undefined;

                return (
                  <React.Fragment key={index}>
                    <View style={style.metadataHeader}>
                      <Icon
                        name={iconName}
                        width={20}
                        height={20}
                        style={style.metadataIcon}
                      />
                      <Text textSize="S" label={headerText} />
                    </View>
                    {description && (
                      <View style={style.metadataDescription}>
                        <Text
                          textSize="S"
                          weight="light"
                          color={AppStylesV2.content_paragraph}
                          label={{key: description}}
                        />
                      </View>
                    )}
                    <PageSpace />
                  </React.Fragment>
                );
              })}
            </View>
          )}
            </>
          )}
        </ScrollView>
      </BottomSheet>
    );
  }
);

export default React.memo(MTODetailsModal);
