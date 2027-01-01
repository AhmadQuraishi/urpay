import getTestId from 'urpay/utils/getTestId';
import React, {useMemo, useRef} from 'react';
import {Keyboard, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useNavigation, useRoute} from '@react-navigation/native';
import _ from 'lodash';

import {MultiStepFlow} from '../../../components/MultiStepFlow/multiStepFlow';
import {ContactsList} from './contactsList';
import {EnterAmount} from './enterAmount';
import PurposeOfTransfer from './purposeOfTransfer';

import Confirmation from './confirmation';
import OTPAuthentication from './otpAuthentication';
import OTPAuthenticationNewBeneficiary from './newBeneficiary/otpAuthentication';
import IVRActivationCall from './newBeneficiary/ivr_activation';
import TransactionResult from './transactionResult';
import BankDetails from './newBeneficiary/bankDetails';
import NewBeneficiaryConfirmation from './newBeneficiary/newBeneficiaryConfirmation';
import {LOCAL_TRANSFER_INITIAL_STATE} from './SendMoneyToLocalBeneficiary.types';

import {Util} from 'urpay/utils';
import {SetIsTabsShowing, SetToast} from 'urpay/redux/redux.actions';
import {
  getUserAllowedTransactionRequestTypes,
  getUserAvailableBalance,
  getUserConsumerFirstName,
} from 'urpay/redux/redux.selectors';
import InsufficientBalanceModal from '../../../components/InsufficientBalanceModal';
import {useTheme} from 'src/Theme/useTheme';
import {
  getPurposeOfTransfer,
  TRANSFER_TYPES,
} from 'src/util/purposeOfTransferStorage';
import {ShareLocalTransaction} from '../component/shareLocalTransaction/shareLocalTransaction';

export const LocalTransfer = (props) => {
  const navigation = useNavigation();
  const route = useRoute();
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const modalRef = useRef();
  const shareModalRef = useRef();
  const {AppStylesV2} = useTheme();

  const allowedTransactionRequestTypes = useSelector(
    getUserAllowedTransactionRequestTypes
  );
  const availableBalance = useSelector(getUserAvailableBalance);
  const consumerFirstName = useSelector(getUserConsumerFirstName);

  const defaultPurpose =
    getPurposeOfTransfer(
      TRANSFER_TYPES.LOCAL,
      props.route?.params?.selectedContact?.beneficiaryId
    ) ?? null;

  const [state, setState] = React.useState({
    activeStep:
      props.route.params?.activeStep || (props.route.params?.contact ? 1 : 0),
    editNote: false,
    txnId: null,
    additionalNotes: undefined,
    isQuickTransfer: false,
    isNewBeneficiary: props.route.params?.isNewBeneficiary || false,
    selectedPurpose: defaultPurpose,
    includeFees: false,
    defaults: {
      showAvailableLimit: true,
      suggestedAmounts: ['20', '50', '150', '300'],
    },
    amount: 0,
    selectedContact: {...props.route?.params?.selectedContact},
    ivrRequestId: props.route?.params?.ivrRequestId,
  });

  const onConfirm = async (amount, context) => {
    return new Promise(async (resolve, reject) => {
      const transferTier = _.find(allowedTransactionRequestTypes, {
        transactionRequestTypeCode:
          Util.Constants.TRANSACTION_REQUEST_TYPES.COUT_SARIE,
      });
      if (parseFloat(amount) > transferTier?.maxTransactionAmountLimit) {
        dispatch(
          SetToast(
            i18n.t('general.messages.55', {
              limit: Util.Functions.MoneyFormat(
                transferTier?.maxTransactionAmountLimit
              ),
            }),
            'danger'
          )
        );
        reject();
        return;
      }
      setState((prev) => ({
        ...prev,
        amount,
      }));
      const totalAmt = parseFloat(amount);
      if (totalAmt > availableBalance) {
        // context?.openRemainingBalanceModal();
        Keyboard.dismiss();
        modalRef.current.open('top');
        reject();
        return;
      }

      if (route.params?.contact) {
        setState((prev) => ({
          ...prev,
          isNewBeneficiary: false,
          activeStep: 6,
          selectedContact: route.params?.contact,
        }));
      } else {
        setState((prev) => ({
          ...prev,
          activeStep: 6,
        }));
      }
    });
  };

  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
  }, []);

  const close = () => {
    navigation.goBack();
  };

  const localShareData = useMemo(() => {
    if (!state.txnId) {
      return null;
    }
    const iban = state.selectedContact?.iban ?? '';
    const maskedIban = iban
      ? `${iban.substr(0, 4)} *** ${iban.substr(-4)}`
      : '';
    return {
      txnId: state.txnId,
      amount: state.txnAmt,
      amountCurrency: ` ${t('general.currencies.sar')}`,
      receiverName:
        state.selectedContact?.accountHolderName ??
        state.selectedContact?.nickName,
      bankName: state.selectedContact?.bankName,
      ibanNumber: maskedIban,
      formattedDate: Util.Functions.DateTimeFormat(
        state.txnTime ?? new Date(),
        true
      ),
    };
  }, [state.txnId, state.txnTime, state.txnAmt, state.selectedContact, t]);

  return (
    <View
      style={{flex: 1, backgroundColor: AppStylesV2.background_light}}
      {...getTestId('View.c2fc821c-ad14-42c6-8999-c31efa6d652f')}>
      <MultiStepFlow
        {...getTestId('MultiStepFlow.661d454b-d8d5-4b88-93e0-ce2434aee24a')}
        activeStep={state.activeStep}
        states={{
          state,
          setState,
          LOCAL_TRANSFER_INITIAL_STATE,
          close: close,
          mergeState: (obj) => setState((prev) => ({...prev, ...obj})),
          openShareSlider: () => {
            shareModalRef.current?.open();
          },
          refreshBeneficiaries: props.route.params?.refreshBeneficiaries,
          // openRemainingBalanceModal,
        }}>
        <ContactsList
          {...getTestId('ContactsList.907b15a7-a402-46da-bcb6-4368bd3deef3')}
        />
        <EnterAmount
          {...getTestId('EnterAmount.1975d667-7a48-4db3-911e-51a99895d485')}
          onPress={onConfirm}
          onBack={
            route.params?.contact
              ? undefined
              : () => setState((prev) => ({...prev, activeStep: 0}))
          }
          headerText={t('LocalTransfer.Header')}
          suggestedAmounts={state.defaults.suggestedAmounts}
          showLimit={state.defaults.showAvailableLimit}
        />
        <BankDetails
          {...getTestId('BankDetails.4ad29345-3b71-4257-978d-6f9c4a51d55f')}
        />
        {/* <BeneficiaryDetails
          {...getTestId(
            'BeneficiaryDetails.70e04625-4226-4bea-bef4-1d5c46f61851',
          )}
        /> */}
        <NewBeneficiaryConfirmation
          {...getTestId(
            'NewBeneficiaryConfirmation.45d59797-4d8f-485f-a46c-39e82af5466c'
          )}
        />
        <OTPAuthenticationNewBeneficiary
          {...getTestId(
            'OTPAuthenticationNewBeneficiary.2697d457-6e71-4330-b637-86b57a625e04'
          )}
        />
        <IVRActivationCall
          {...getTestId(
            'IVRActivationCall.d252cfe0-3ebe-4b93-a48c-5588272debdf'
          )}
        />
        <PurposeOfTransfer
          {...getTestId(
            'PurposeOfTransfer.f567f11b-6326-455a-84db-a72801fc00b7'
          )}
          headerText={t('LocalTransfer.Header')}
        />
        <Confirmation
          {...getTestId('Confirmation.3599e755-06dd-4d73-ae28-726531b1e398')}
        />
        <OTPAuthentication
          {...getTestId(
            'OTPAuthentication.5a5ba945-e71f-4f68-9a23-4969e3274ff4'
          )}
        />
        <TransactionResult
          {...getTestId(
            'TransactionResult.d9b401ef-127c-4c22-a073-95ef5c9aa22f'
          )}
        />
      </MultiStepFlow>
      <InsufficientBalanceModal
        {...getTestId(
          'InsufficientBalModalV2.52ffa861-c461-4e05-9a4c-e95a888d00dc'
        )}
        title={t('general.insufficient')}
        modalRef={modalRef}
        primartButtonTitle={t('EditAmount.Button')}
      />
      {localShareData && (
        <ShareLocalTransaction
          {...getTestId(
            'ShareLocalTransaction.a3cd45bf-2e18-4c90-b812-9f341de08c21'
          )}
          ref={shareModalRef}
          shareData={localShareData}
          onShareText={() => {
            const message = Util.Functions.ShareTransaction({
              name: consumerFirstName,
              type: localShareData.bankName,
              amount:
                Util.Functions.MoneyFormat(localShareData.amount) +
                localShareData.amountCurrency,
              beneficiaryName: localShareData.receiverName,
              ibanNumber: localShareData.ibanNumber,
              date: localShareData.formattedDate,
              reference: localShareData.txnId,
            });
            Util.Functions.Share(message);
          }}
        />
      )}
    </View>
  );
};
