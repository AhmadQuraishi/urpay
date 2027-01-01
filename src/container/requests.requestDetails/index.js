// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {DeviceEventEmitter} from 'react-native';
import _ from 'lodash';
import API from '../../api';
import {useTranslation} from 'react-i18next';
import {Pages_TransactionalDetails} from '../../components/Pages.TransactionalDetails';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';

import {Util} from 'urpay/utils';
import {
  PrivateRoutes as PRV_Routes,
  PrivateRoutes,
} from '../../routes/RoutesList';
import {
  getUserAvailableBalance,
  getUserConsumerName,
  getUserTierDetails,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {RequestMoney} from '../../components/kidRequestMoney/requestMoney';
import {useNavigation} from '@react-navigation/core';
import InsufficientBalanceModal from 'src/components/InsufficientBalanceModal';
import languageUtil from 'urpay/utils/languageUtil';

type DataStateType = {
  id: string,
  topContainer: {
    key1: string,
    value1: string,
    key2: string,
    value2: string,
  }[],
  bottomContainer: {
    key1: string,
    value1: string,
    key2: string,
    value2: string,
  }[],
  actionsList: string[],
  sharedMessage: {},
};
type Props = null | {
  route: {
    params: {
      id: string,
    },
  },
};
export const Requests_RequestDetails = (props: Props): * => {
  const availableBalance = useSelector(getUserAvailableBalance);
  const consumerName = useSelector(getUserConsumerName);
  const userWallets = useSelector(getUserWallets);
  const tierDetails = useSelector(getUserTierDetails);
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const [data, setData] = React.useState<DataStateType>(null);
  const [amount, setAmount] = React.useState(null);
  const IVRParams = React.useRef(null);
  const requestMoneyRef = React.useRef();
  const insufficientModalRef = React.useRef();
  const navigation = useNavigation();
  React.useEffect(() => {
    const unsubscribe = props.navigation.addListener('focus', () => {
      const params = props.route.params;
      getTxnDetails(params.id);
    });
    return unsubscribe;
  }, []);

  const getTxnDetails = async (id: string) => {
    const ivrVals = {};
    try {
      const response =
        await API.API_Calls.MoneyRequest.moneyRequestDetailsInquiry({
          moneyRequestId: id,
        });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        const isSend =
          response.body.requesterWalletNumber === userWallets[0].id;
        const dateTimeFormat = response.body.requestDateAndTime.format(
          `${Util.Constants.DATE_FORMAT} ${Util.Constants.TIME_FORMAT}`
        );
        const receiverName = languageUtil.translate({
          ar: response.body.receiverNameAr,
          en: response.body.receiverNameEn,
        });

        const senderName = languageUtil.translate({
          ar: response.body.requesterNameAr,
          en: response.body.requesterNameEn,
        });

        const receiverSenderLabel = isSend ? receiverName : senderName;
        const purposeOfTransfer = _.find(Util.Constants.PURPOSE_OF_TRANSFER, {
          value: response.body.transactionPurpose,
        });
        ivrVals.name = senderName;
        ivrVals.amount = response.body.amount.value;
        IVRParams.current = ivrVals;
        setAmount(response.body.amount.value);
        setData({
          id: id,
          topContainer: [
            {
              key1: t('requests.type'),
              value1: t('requests.paymentRequest'),
              key2: t('requests.category'),
              value2: isSend ? t('requests.sent') : t('requests.received'),
            },
            {
              key1: t('requests.regNo'),
              value1: id,
              key2: t('requests.date'),
              value2: dateTimeFormat,
            },
            {
              key1: isSend ? t('requests.sentTo') : t('requests.receivedFrom'),
              value1: receiverSenderLabel,
              key2: `${t('requests.amountIn')} ${
                response.body.amount.currency
              }`,
              value2: Util.Functions.MoneyFormat(response.body.amount.value),
            },
          ],
          bottomContainer: [
            ...(isSend
              ? response.body.receiverMobileNumber
                ? [
                    {
                      key1: t('requests.receivedMobile'),
                      value1: response.body.receiverMobileNumber,
                      key2: ' ',
                      value2: ' ',
                    },
                  ]
                : []
              : []),
            ...(isSend === false
              ? response.body.requesterMobileNumber
                ? [
                    {
                      key1: t('requests.senderMobile'),
                      value1: response.body.requesterMobileNumber,
                      key2: ' ',
                      value2: ' ',
                    },
                  ]
                : []
              : []),
            {
              // key1: t('requests.purposeOfTransfer'),
              // value1: purposeOfTransfer?.label,
              key2: t('requests.note'),
              value2: response.body.transactionDescription,
            },
          ],
          actionsList: [
            Util.Constants.ACTIONS_LIST.SHARE,
            ...(response.body.status === 'Requested'
              ? [
                  ...(isSend
                    ? [Util.Constants.ACTIONS_LIST.CANCEL]
                    : [
                        Util.Constants.ACTIONS_LIST.APPROVE,
                        Util.Constants.ACTIONS_LIST.REJECT,
                      ]),
                ]
              : []),
          ],
          sharedMessage: (name) =>
            Util.Functions.ShareTransaction({
              name: name,
              reference: id,
              amount:
                Util.Functions.MoneyFormat(response.body.amount.value) +
                ' ' +
                response.body.amount.currency,
              date: dateTimeFormat,
              type: t('requests.paymentRequest'),
            }),
        });
      }
    } catch (e) {
      // setData({});
      console.error(e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  };

  const goBack = React.useCallback(() => {
    props.navigation.goBack();
  }, []);

  const share = () => {
    let message = data?.sharedMessage(consumerName);
    Util.Functions.Share(message);
  };

  const split = () => {
    props.navigation.navigate(PrivateRoutes.DASHBOARD.SPLIT_BILL, {
      id: data.id,
    });
  };

  const onSubmit = async (values) => {
    if (values === 'approve' && availableBalance < parseFloat(amount)) {
      insufficientModalRef?.current?.open('top');
      return;
    }
    const params = props.route.params;
    props.navigation.push(PRV_Routes.DASHBOARD.ManageRequestFromRequestList, {
      type: values,
      id: params.id,
      amount: IVRParams.current?.amount,
      name: IVRParams.current?.name,
      image: null,
    });
    return;
    const comment = values.comment;
    try {
      const response = await API.API_Calls.MoneyRequest.moneyRequestUpdate({
        moneyRequestId: props.route.params.id,
        moneyRequestUpdateDetails: {
          action: getActionType(values),
          sourceWalletNumber: userWallets[0].id,
          receiverComments: 'yyyyyyy',
        },
      });
      if (response.withError === true) {
        dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger', false)
        );
      } else {
        dispatch(SetToast(getSuccessMessage(values), 'success'));
        props.onClose();
        props.refresh();
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger', false));
    }
  };

  const getSuccessMessage = (action) => {
    if (action === 'approve') {
      return t('requests.messages.1');
    } else if (action === 'reject') {
      return t('requests.messages.2');
    } else {
      return t('requests.messages.3');
    }
  };

  const getActionType = (action): string => {
    if (action === API.CONSTANTS.REQUEST_MONEY_UPDATE_DETAILS_ACTIONS.APPROVE) {
      return API.CONSTANTS.REQUEST_MONEY_UPDATE_DETAILS_ACTIONS.APPROVE;
    } else if (
      action === API.CONSTANTS.REQUEST_MONEY_UPDATE_DETAILS_ACTIONS.REJECT
    ) {
      return API.CONSTANTS.REQUEST_MONEY_UPDATE_DETAILS_ACTIONS.REJECT;
    } else {
      return API.CONSTANTS.REQUEST_MONEY_UPDATE_DETAILS_ACTIONS.CANCEL;
    }
  };

  const actionsList = () => {
    if (data === null) {
      return [];
    }
    return data.actionsList.map((action) => {
      switch (action) {
        case Util.Constants.ACTIONS_LIST.SHARE:
          return {
            label: t('general.share'),
            icon: 'Share',
            action: share,
          };
        case Util.Constants.ACTIONS_LIST.APPROVE:
          return {
            label: t('requests.approve'),
            icon: 'Accept',
            action: onSubmit.bind(this, 'approve'),
          };
        case Util.Constants.ACTIONS_LIST.REJECT:
          return {
            label: t('requests.reject'),
            icon: 'Reject',
            action: onSubmit.bind(this, 'reject'),
          };
        case Util.Constants.ACTIONS_LIST.CANCEL:
          return {
            label: t('general.cancel'),
            icon: 'Cancel',
            action: onSubmit.bind(this, 'cancel'),
          };
        default:
          return {
            label: t('general.share'),
            icon: 'Share',
            action: share,
          };
      }
    });
  };

  return (
    <>
      <Pages_TransactionalDetails
        {...getTestId(
          'Pages_TransactionalDetails.47834931-5aff-4a15-8915-fc94e80b4727'
        )}
        pageTitle={t('requests.requestDetails')}
        onGoBack={goBack}
        topContainerRowsData={data?.topContainer}
        actionsList={actionsList()}
        bottomContainerRowsData={data?.bottomContainer}
      />
      <InsufficientBalanceModal
        {...getTestId(
          'InsufficientBalanceModal.d4ccdf79-96ad-49a8-8b42-c3e1e1c4bed8'
        )}
        modalRef={insufficientModalRef}
        onPressEditAmount={() => insufficientModalRef?.current?.close()}
        onPressAddMoney={() => {
          insufficientModalRef?.current?.close();
          setTimeout(() => {
            if (tierDetails.code === 'FAMILY') {
              requestMoneyRef.current.open('top');
            } else {
              DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.TOPUP_OPTIONS);
            }
          }, 500);
        }}
      />
      <RequestMoney
        {...getTestId('RequestMoney.d4ccdf79-96ad-49a8-8b42-c3e1e1c4bed8')}
        ref={requestMoneyRef}
        onClose={() => {
          navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
        }}
      />
    </>
  );
};
