//@flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {View} from 'react-native';
import {ActionCard} from '../../components/Cards.Action/actionCard';
import LabelValue from '../../components/LabelValue/labelValue';

import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils';
import _ from 'lodash';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import i18n from '../../i18next/i18n';
import {EntitlementWrapper} from '../../components/entitlementWrapper';
import {getUserWallets} from 'urpay/redux/redux.selectors';
import {searchSavedContacts} from 'urpay/utils/FUNC/contactUtils';
import languageUtil from 'urpay/utils/languageUtil';

type Props = {};
export const RequestDetails = (props) => {
  const userWallets = useSelector(getUserWallets);

  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const [data, setData] = React.useState<DataStateType>(null);

  React.useEffect(() => {
    getTxnDetails(props.id);
  }, []);

  const getTxnDetails = async (id: string) => {
    try {
      let newData = {};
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
        const receiverName =
          searchSavedContacts(response.body?.receiverMobileNumber) ??
          languageUtil.translate({
            ar: response.body.receiverNameAr,
            en: response.body.receiverNameEn,
          });

        const senderName =
          searchSavedContacts(response.body?.requesterMobileNumber) ??
          languageUtil.translate({
            ar: response.body.requesterNameAr,
            en: response.body.requesterNameEn,
          });

        const receiverSenderLabel = isSend ? receiverName : senderName;
        const purposeOfTransfer = _.find(Util.Constants.PURPOSE_OF_TRANSFER, {
          value: response.body.transactionPurpose,
        });

        newData.dataList = [
          {
            key: t('requests.type'),
            value: t('requests.paymentRequest'),
          },
          {
            key: t('requests.category'),
            value: isSend ? t('requests.sent') : t('requests.received'),
          },
          {
            key: t('requests.regNo'),
            value: id,
          },
          {
            key: t('requests.date'),
            value: dateTimeFormat,
          },
          {
            key: isSend ? t('requests.sentTo') : t('requests.receivedFrom'),
            value: receiverSenderLabel,
          },
          {
            key: `${t('requests.amountIn')} ${response.body.amount.currency}`,
            value: Util.Functions.MoneyFormat(response.body.amount.value),
          },
          {
            key: i18n.t('transactions.note'),
            value: response?.body?.transactionDescription || '---',
          },
        ];

        if (isSend) {
          if (response.body.receiverMobileNumber) {
            newData.dataList.push({
              key: t('requests.receivedMobile'),
              value: response.body.receiverMobileNumber,
            });
          }
        }

        if (isSend === false) {
          if (response.body.requesterMobileNumber) {
            newData.dataList.push({
              key: t('requests.senderMobile'),
              value: response.body.requesterMobileNumber,
            });
          }
        }

        newData.dataList.push([
          {
            key: t('requests.purposeOfTransfer'),
            value: purposeOfTransfer?.label,
          },
          {
            key: t('requests.note'),
            value: response.body.transactionDescription,
          },
        ]);
        let additionalActions = actionsList([
          Util.Constants.ACTIONS_LIST.SHARE,
        ]);
        newData.actionsList = [...props.actions];
        setData(newData);
      }
    } catch (e) {
      // setData({});
      console.error(e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  };
  const share = () => {
    Util.Functions.Share('TXN Details');
  };
  const actionsList = (actions) => {
    return actions.map((action) => {
      switch (action) {
        case Util.Constants.ACTIONS_LIST.SHARE:
          return {
            label: t('general.share'),
            icon: 'Share',
            action: share,
          };
        case Util.Constants.ACTIONS_LIST.SPLIT:
          return {
            label: t('general.split'),
            icon: 'SplitBill',
            action: share,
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

  if (data === null) {
    return (
      <ActivityIndicator
        {...getTestId('ActivityIndicator.feb9e344-0f26-47f7-9694-968c060bca5c')}
      />
    );
  }
  return (
    <View
      {...getTestId('View.f46efa62-bfab-46ac-a533-28b04792ae7d')}
      style={props.style}>
      <PageSpace
        {...getTestId('PageSpace.f1fd73ec-3fed-4dab-b593-b1d923cee2a2')}
      />
      <View {...getTestId('View.b1c69794-1fe4-470e-a834-341802279d88')}>
        <LabelValue
          data={data?.dataList.map((x) => ({
            label: x.key || x.key1,
            value: x.value || x.value1,
          }))}
        />
      </View>
      <View
        {...getTestId('View.482b4ede-6713-4a2a-82d2-0fa9983a19fb')}
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
        }}>
        {data.actionsList.map((action, index) => {
          return (
            <>
              <EntitlementWrapper
                key={`EntitlementWrapper${index}`}
                {...getTestId(
                  'EntitlementWrapper.36828bc6-9c02-45e4-8b20-027d6594a4fc'
                )}
                pageKey={Util.Constants.ITEM_ENTITLEMENTS.PAY_OTHER_WALLET}
                action={'feature'}
                style={{flex: 0}}>
                <ActionCard
                  key={`ActionCard_${index}`}
                  index={index}
                  style={{width: 60, marginHorizontal: 5}}
                  label={action.label}
                  icon={action.icon}
                  action={action.action}
                />
              </EntitlementWrapper>
            </>
          );
        })}
      </View>
    </View>
  );
};
