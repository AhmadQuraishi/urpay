// @ts-nocheck
import React, {useCallback, useRef, useState, useMemo} from 'react';
import {useController} from './useController';
import BannerSlider from 'src/container/transfer/component/BannerSlider';
import {
  BUTTON_TYPES,
  BUTTON_APPEARANCE,
} from 'src/v2/components/atoms/button/constants';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import ScreenWithEnterAmount from 'src/v2/components/templates/screens/screenWithEnterAmount';
import {VALIDATION_MODE, LABEL_TYPE} from 'src/v2/components/templates/screens/screenWithEnterAmount/constants';
import {Cashback} from '../../components';
import { AdContainer } from 'src/v2/features/advertisements';
import CashbackAdView from 'src/v2/features/advertisements/components/CashbackAdView';
import {usePremiumTier} from 'src/hooks/usePremiumTier';

const EnterAmount: React.FC = () => {
  const {
    amount,
    setAmount,
    selectCurrency,
    onConfirm,
    currencies,
    uniqueSuggested,
    isAddressFilled,
    isEstimatorMode,
  } = useController();
  const sliderModalRef = useRef<any>();
  const [modalData, setModalData] = useState({});
  const {isPremiumTier} = usePremiumTier();

  const showBannerModal = useCallback((data: any) => {
    setModalData(data);
    sliderModalRef.current?.open();
  }, []);

  const resolveNativeAdComponent = useCallback(() => {
    return CashbackAdView;
  }, []);

  const buttonProps = useMemo(
    () => ({
      type: BUTTON_TYPES.PRIMARY_DEFAULT,
      label: {key: 'General.Next'},
      appearance: BUTTON_APPEARANCE.LARGE,
      onPress: onConfirm,
    }),
    [onConfirm]
  );

  const headerProps = useMemo<IScreenHeaderProps>(
    () => ({
      closeIndicator: 'POP',
      headerLabel: {key: 'IntTransfer.Header'},
      subTitleLabel: {key: 'IntTransfer.EnterTotalAmount'},
    }),
    []
  );


  return (
    <>
      <ScreenWithEnterAmount
        lableType={LABEL_TYPE.BALANCE}
        validationMode={VALIDATION_MODE.TRANSFER}
        headerProps={headerProps}
        initialAmount={amount}
        buttonProps={buttonProps}
        suggestedAmounts={uniqueSuggested}
        isDecimal={true}
        footerProps={{required: {NationalAddress: !isAddressFilled}}}
        skipBalanceCheck
        skipValidation
        consumptionType="OUTGOING"
        onSubmit={onConfirm}
        currencies={currencies}
        onCurrencyChange={selectCurrency}
        enableKeyboardAvoidance={false}>
        {isPremiumTier ? (
          <AdContainer
            // @ts-ignore
            screenName={'PremiumInternationalCashbackBanner'}
            onCustomClick={showBannerModal}
            nativeView={resolveNativeAdComponent()}
          />
        ) : (
          <Cashback />
        )}
      </ScreenWithEnterAmount>
      <BannerSlider data={modalData} modalRef={sliderModalRef} />
    </>
  );
};

export default React.memo(EnterAmount);
