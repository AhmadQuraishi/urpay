import React, {useMemo} from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import CellView from 'src/v2/components/molecules/cellView';
import Card from 'src/v2/components/atoms/card';
import Disclaimer from 'src/v2/components/molecules/disclaimer';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import InsufficientBalanceModal from 'src/v2/components/templates/sheets/InsufficientBalanceModal';
import useController from './useController';

const QRPaymentConfirmationScreen: React.FC = () => {
  const {
    contactName,
    contactAvatar,
    requestDetailsData,
    amount,
    hasData,
    isLoading,
    isSubmitting,
    handlePay,
    insufficientBalanceModalRef,
  } = useController();

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      closeIndicator: 'BOTH',
    }),
    []
  );

  const footerProps: IScreenFooterProps = useMemo(() => {
    if (!hasData) {
      return {};
    }
    return {
      primaryButton: {
        label: {key: 'ReqMoney.AddMoney5.PrimaryButton'},
        onPress: handlePay,
        loading: isSubmitting,
        disabled: isSubmitting || isLoading,
      },
    };
  }, [hasData, handlePay, isSubmitting, isLoading]);

  return (
    <>
      <ScreenWithScroll headerProps={headerProps} footerProps={footerProps}>
        {hasData && (
          <Card>
            <CellView
              id="qr-payment-contact-info"
              avatar={contactAvatar}
              title={contactName || '-'}
              amount={amount}
              currency="SAR"
            />

            <CardDetails
              cellType={CellType.KEY_VAL_CELL_VIEW}
              data={requestDetailsData}
            />
          </Card>
        )}
        {hasData && <PageSpace />}
        {hasData && (
          <Disclaimer
            message="MoneyReq.Reciever.Hint"
            showCloseButton={false}
          />
        )}
      </ScreenWithScroll>

      <InsufficientBalanceModal ref={insufficientBalanceModalRef} />
    </>
  );
};

export default React.memo(QRPaymentConfirmationScreen);
