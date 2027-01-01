import React, { useMemo, useRef } from 'react';
import { useStyle } from 'src/Theme/useStyle';
import { IScreenHeaderProps } from 'src/v2/components/molecules/screenHeader';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import { useController } from './useController';
import { styles } from './styles';
import Loader from 'src/v2/components/atoms/loader';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import { CellType } from 'src/v2/components/organisms/cardDetails/constants';
import { PageSpace } from 'src/v2/components/molecules/pageSpace';
import { IScreenFooterProps } from 'src/v2/components/molecules/screenFooter';
import {
  PromoCode,
  TermsAndConditions,
  FeeChangeModal,
  type IFeeChangeModalRef,
} from '../../components';
import { StackActions, useNavigation } from '@react-navigation/core';
import CardWithCell from 'src/v2/components/organisms/cardWithCell';
import { mtoFactory } from 'src/v2/features/transfers/business/factories';
import { ICellViewProps } from 'src/v2/components/molecules/cellView';
import { InternationalTransferScreenNames } from '../../types';
import FxFeeChangeBanner from '../../components/feeAndVatChangeBanner';
import {View} from "react-native";

const Confirmation: React.FC = () => {
  const style = useStyle(styles);
  const scrollRef = useRef<any>(null);
  const navigation = useNavigation();
  const {
    beneficiaryDetails,
    transferOption,
    receiverCurrency,
    accountHolderName,
    countryCode,
    amountYoullPayData,
    recipientWillReceiveData,
    providerIconPath,
    providerName,
    exchangeRate,
    deliveryOptionLabel,
    loading,
    isGlobalWalletMode,
    showPromoCode,
    onConfirm,
    onPrev,
    errorCode,
    purposeOfTransferLabel,
  } = useController();

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'BOTH',
      headerLabel: { key: 'neopRemitt.ProvCon.Title1' },
      leftIcon: {
        icon: 'ArrowLeft',
        action: onPrev,
      },
    }),
    [onPrev]
  );

  const footerProps: IScreenFooterProps = useMemo(
    () => ({
      primaryButton: {
        label: { key: 'general.confirm' },
        onPress: onConfirm,
        disabled: loading,
        loading: loading,
      },
    }),
    [onConfirm, loading]
  );

  const feeChangeModalRef = useRef<IFeeChangeModalRef>(null);

  // Format currency and delivery option subtitle
  const sentToSubtitle = useMemo(() => {
    if (receiverCurrency && deliveryOptionLabel) {
      return `${receiverCurrency} - ${deliveryOptionLabel}`;
    }
    return receiverCurrency || deliveryOptionLabel || '';
  }, [receiverCurrency, deliveryOptionLabel]);

  // Get account number for Sent To card - call adapter directly
  const accountNumber = useMemo(() => {
    if (!beneficiaryDetails || !transferOption) return '';
    try {
      const adapter = mtoFactory.getAdapter(transferOption);
      return adapter.getAccountNumber?.(beneficiaryDetails) || '';
    } catch {
      return '';
    }
  }, [beneficiaryDetails, transferOption]);

  // Memoize CardDetails header props
  const amountYoullPayHeader = useMemo(
    () => ({
      label: { key: 'neopRemitt.ProvCon.Section1' },
    }),
    []
  );

  const recipientWillReceiveHeader = useMemo(
    () => ({
      label: { key: 'neopRemitt.ProvCon.Section2' },
    }),
    []
  );

  // Memoize Sent To Card props
  const sentToSectionHeaderProps = useMemo(
    () => ({
      header: {
        label: { key: 'neopRemitt.ProvCon.Section3' },
      },
    }),
    []
  );

  const sentToCellViewProps = useMemo(
    () => ({
      id: 'sent-to',
      avatar: {
        text: accountHolderName || '',
        size: 'small' as const,
        badgeCountryCode: countryCode,
      },
      title: accountHolderName || '',
      subtitle: sentToSubtitle,
      subtitle2: accountNumber,
    }),
    [accountHolderName, countryCode, sentToSubtitle, accountNumber]
  );

  // Memoize Service Provider Card props
  const serviceProviderSectionHeaderProps = useMemo(
    () => ({
      header: {
        label: { key: 'neopRemitt.ProvCon.Section4' },
      },
    }),
    []
  );

  const serviceProviderCellViewProps: ICellViewProps = useMemo(
    () => ({
      id: 'service-provider',

      avatar: providerIconPath
        ? { imageName: providerIconPath, size: 'medium' as const }
        : { iconName: 'Bank', size: 'medium' as const },
      title: { key: providerName },
      subtitle: exchangeRate ? exchangeRate : undefined,
      // Hide edit button in Wallet International mode
      button: isGlobalWalletMode
        ? undefined
        : {
            iconName: 'mage_pen',
            type: 'icon_button' as const,
            onPress: () =>
              navigation.dispatch(
                StackActions.popTo(
                  InternationalTransferScreenNames.TRANSFER_FEE as never
                )
              ),
            id: 'service-provider-edit',
          },
    }),
    [
      providerIconPath,
      providerName,
      exchangeRate,
      isGlobalWalletMode,
      navigation,
    ]
  );

  // Memoize Purpose of Transfer Card props
  const purposeOfTransferSectionHeaderProps = useMemo(
    () => ({
      header: {
        label: { key: 'neopRemitt.Purps.Title1' },
      },
    }),
    []
  );

  const purposeOfTransferCellViewProps: ICellViewProps = useMemo(
    () => ({
      id: 'purpose-of-transfer',
      title: purposeOfTransferLabel || { key: 'neopRemitt.Purps.Title1' },
      button: {
        iconName: 'mage_pen',
        type: 'icon_button' as const,
        onPress: () => {
          navigation.dispatch(
            StackActions.popTo(
              InternationalTransferScreenNames.PURPOSE_OF_TRANSFER as never
            )
          );
        },
        id: 'purpose-of-transfer-edit',
      },
    }),
    [purposeOfTransferLabel, navigation]
  );

  return (
    <>
      <ScreenWithScroll
        headerProps={headerProps}
        footerProps={footerProps}
        enableKeyboardAvoidance={true}
        // @ts-ignore
        scrollRef={scrollRef}
      >
        <FxFeeChangeBanner />
        <View style={style.container}>
          {/* Amount You'll Pay Card */}
          <CardDetails
            data={amountYoullPayData}
            style={style.card}
            header={amountYoullPayHeader}
            cellType={CellType.KEY_VAL_CELL_VIEW}
          />

          {/* Recipient Will Receive Card */}
          <CardDetails
            data={recipientWillReceiveData}
            style={style.card}
            header={recipientWillReceiveHeader}
            cellType={CellType.KEY_VAL_CELL_VIEW}
          />
          {/* Sent To Card */}
          <CardWithCell
            sectionHeaderProps={sentToSectionHeaderProps}
            cellViewProps={sentToCellViewProps}
          />
          {/* Service Provider Card */}
          {!isGlobalWalletMode && (
            <CardWithCell
              sectionHeaderProps={serviceProviderSectionHeaderProps}
              cellViewProps={serviceProviderCellViewProps}
            />
          )}
          {/* Purpose of Transfer Card */}
          <CardWithCell
            sectionHeaderProps={purposeOfTransferSectionHeaderProps}
            cellViewProps={purposeOfTransferCellViewProps}
          />

          {/* Promo Code Card */}
          {showPromoCode && (
            <PromoCode scrollRef={scrollRef} cardStyle={style.card} />
          )}

          {/* Terms and Conditions */}
          <TermsAndConditions transferOption={transferOption || ''} />
        </View>
      </ScreenWithScroll>

      {/* Fee Change Modal */}
      <FeeChangeModal ref={feeChangeModalRef} errorCode={errorCode || null} />
    </>
  );
};

export default React.memo(Confirmation);
