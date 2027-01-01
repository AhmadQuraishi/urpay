import React from 'react';
import useController from './controller';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import ScreenWithScroll from 'src/v2/components/templates/screens/screenWithScroll';
import Card from 'src/v2/components/atoms/card';
import CellView from 'src/v2/components/molecules/cellView';
import DaysUntilNextPayment from '../../../../../musand/components/scheduleDetailsPaymentState/index';
import CardDetailsWithTransactions from 'src/v2/components/organisms/cardDetailsWithTransactions';
import {Util} from 'urpay/utils/index';
import CardDetails from 'src/v2/components/organisms/cardDetails';
import View from 'src/v2/components/atoms/view';
import ActionBar from 'src/v2/components/organisms/actionBar';
import InfoModal from 'src/v2/components/templates/sheets/infoModal';
import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants';
import {INFO_MODAL_TYPE} from 'src/v2/components/molecules/sheetSuccessView/constants';

const AutoTopupSettings = () => {
  const {
    daysUntilNextPayment,
    actionItems,
    walletNumber,
    amount,
    mobileNumber,
    name,
    cardDetailsData,
    isLoading,
    isCancelOpen,
    setIsCancelOpen,
    confirmCancel,
  } = useController();
  const viewStyle = useStyle(styles);
  return (
    <>
      <ScreenWithScroll
        refreshable={false}
        headerProps={{
          closeIndicator: 'POP',
          headerLabel: {
            key: 'FamilyW.Edit.Header',
          },
        }}
        screenLoader={isLoading}
        style={viewStyle.screenContentContainer}>
        <Card style={viewStyle.cardContainer}>
          <CellView
            id={'schedule-details-cell-view'}
            title={name}
            subtitle={mobileNumber}
            avatar={{
              text: name,
            }}
            statusColor={viewStyle.labelColor}
            amount={amount?.value}
            amountContainerStyle={viewStyle.amountContainer}
          />
          <DaysUntilNextPayment
            daysLeft={daysUntilNextPayment}
            totalCycleDays={Math.ceil(daysUntilNextPayment / 30) * 30}
          />
        </Card>

        <View style={viewStyle.actionButtonsContainer}>
          <ActionBar actionItems={actionItems} />
        </View>

        <CardDetails cellType="KeyValCellView" data={cardDetailsData} />

        {mobileNumber && (
          <CardDetailsWithTransactions
            headerProps={{
              label: {
                key: 'FamilyW.Profile.Label',
              },
            }}
            navigationConfig={{
              params: {
                walletNum: walletNumber,
                transactionRequestType:
                  Util.Constants.TRANSACTION_REQUEST_TYPES.FAMILY_AUTO_TOPUP,
              },
            }}
          />
        )}
      </ScreenWithScroll>

      {/* Cancel Confirmation Modal */}
      <InfoModal
        isOpen={isCancelOpen}
        onClose={() => setIsCancelOpen(false)}
        modalType={INFO_MODAL_TYPE.ERROR}
        titleLabel={{key: 'FamilyW.Delete.Title'}}
        messageLabel={{key: 'FamilyW.Delete.Des'}}
        icon={{name: 'squareWarning_revamp'}}
        sheetSize="S"
        secondaryButton={{
          label: {key: 'MaybeLater.Button'},
          action: () => setIsCancelOpen(false),
          type: BUTTON_TYPES.SECONDARY_DEFAULT,
        }}
        primaryButton={{
          label: {key: 'Delete.Button'},
          action: confirmCancel,
          type: BUTTON_TYPES.NEGATIVE_STATE,
          loading: isLoading,
        }}
      />
    </>
  );
};

export default React.memo(AutoTopupSettings);
