import React, {useMemo, useRef, useCallback} from 'react';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import {IScreenHeaderProps} from 'src/v2/components/molecules/screenHeader';
import {IScreenFooterProps} from 'src/v2/components/molecules/screenFooter';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import {CellType} from 'src/v2/components/organisms/cardDetails/constants';
import CellView from 'src/v2/components/molecules/cellView';
import Card from 'src/v2/components/atoms/card';
import {useStyle} from 'src/Theme/useStyle';
import useController from './useController';
import styles from './styles';
import {CancelBottomSheet, RejectBottomSheet} from '../../components';
import InsufficientBalanceModal from 'src/v2/components/templates/sheets/InsufficientBalanceModal';
import {CancelBottomSheetRef} from '../../components/cancelBottomSheet';
import {RejectBottomSheetRef} from '../../components/rejectBottomSheet';

const RequestViewerScreen: React.FC = () => {
  const style = useStyle(styles);
  const rejectSheetRef = useRef<RejectBottomSheetRef>(null);
  const cancelSheetRef = useRef<CancelBottomSheetRef>(null);

  const {
    contactData,
    requestDetailsData,
    handleGoBack,
    isLoading,
    isSentRequest,
    isPending,
    handlePay,
    handleRejectAction,
    handleCancelAction,
    isSubmitting,
    insufficientBalanceModalRef,
  } = useController();

  const headerProps: IScreenHeaderProps = useMemo(
    () => ({
      headerLabel: {key: 'requests.requestDetails'},
      closeIndicator: 'POP',
    }),
    []
  );

  const footerProps: IScreenFooterProps = useMemo(() => {
    if (!isPending) {
      return {};
    }

    if (isSentRequest) {
      // Sent request - can only cancel
      return {
        secondaryButton: {
          label: {key: 'Cancel.Button'},
          onPress: () => cancelSheetRef.current?.open(),
        },
      };
    } else {
      // Received request - can reject or pay
      return {
        primaryButton: {
          label: {key: 'Pay.Button'},
          onPress: handlePay,
          loading: isSubmitting,
          disabled: isSubmitting,
        },
        secondaryButton: {
          label: {key: 'requests.reject'},
          onPress: () => rejectSheetRef.current?.open(),
        },
      };
    }
  }, [isPending, isSentRequest, handlePay, isSubmitting]);

  const handleRejectConfirm = useCallback(
    (comment: string) => {
      handleRejectAction(comment);
    },
    [handleRejectAction]
  );

  const handleCancelConfirm = useCallback(
    (comment: string) => {
      handleCancelAction(comment);
    },
    [handleCancelAction]
  );

  return (
    <>
      <ScreenWithScroll headerProps={headerProps} footerProps={footerProps}>
        {contactData && (
          <>
            <Card style={style.contactCard}>
              <CellView
                id="contact-info"
                avatar={{
                  text: contactData.initials,
                  size: 'small',
                }}
                title={contactData.name}
                subtitle={contactData.mobile}
                amount={contactData.amount}
                currency={contactData.currency}
                status={contactData.date}
              />

              <CardDetails
                cellType={CellType.KEY_VAL_CELL_VIEW}
                data={requestDetailsData}
              />
            </Card>
          </>
        )}
      </ScreenWithScroll>

      {/* Reject Bottom Sheet */}
      <RejectBottomSheet
        ref={rejectSheetRef}
        onConfirm={handleRejectConfirm}
        isSubmitting={isSubmitting}
      />

      {/* Cancel Bottom Sheet */}
      <CancelBottomSheet
        ref={cancelSheetRef}
        onCancel={handleCancelConfirm}
        isSubmitting={isSubmitting}
      />

      {/* Insufficient Balance Modal */}
      <InsufficientBalanceModal ref={insufficientBalanceModalRef} />
    </>
  );
};

export default React.memo(RequestViewerScreen);
