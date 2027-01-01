import getTestId from 'src/util/getTestId';
import * as React from 'react';
import {memo, useEffect, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {DeviceEventEmitter} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';

import API from 'src/api';
import Loader from 'src/v2/components/atoms/loader';
import BottomSheet from 'src/features/sadad/components/bottomSheet';
import {SetToast} from 'src/redux/redux.actions';
import {getUserConsumerId, getUserWallets} from 'src/redux/redux.selectors';
import {Util} from 'src/util';

interface PayloadData {
  last4Digits?: string;
  referenceId?: string;
}

const SPayManual: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [payload, setPayload] = React.useState<PayloadData>({});

  const modalRef = useRef<any>();
  const loadingRef = useRef(false);

  const {t} = useTranslation();
  const dispatch = useDispatch();

  const userWallets = useSelector(getUserWallets);
  const consumerId = useSelector(getUserConsumerId);

  useEffect(() => {
    checkSPayManualRequests();
    const subscription = DeviceEventEmitter.addListener(
      (Util.Constants.EVENTS_LIST as any).ADD_SPAY_MANUAL,
      validateSPay
    );
    return () => subscription.remove?.();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const checkSPayManualRequests = async () => {
    try {
      const response = await (API.API_Calls.Cards as any).getSPayManualApprovalStatus();
      const {last4Digits, referenceId} = response?.body || {};
      if (last4Digits && referenceId) {
        validateSPay(response.body);
      }
    } catch (e) {
      console.error('checkSPayManualRequests', e);
    }
  };

  const validateSPay = async (data: PayloadData) => {
    try {
      if (loadingRef.current || loading) {
        return;
      }
      loadingRef.current = true;
      setPayload(data || {});
      const listResponse = await API.API_Calls.CardsV2.getCardsListInquiry({
        consumerId,
      });
      API.setHeaderData({cardsToken: listResponse?.body?.cardsListToken});
      const response = await (API.API_Calls.Cards as any).validateSPayManual({
        referenceId: data.referenceId,
        last4Digits: data.last4Digits,
        consumerId,
        walletNumber: userWallets[0]?.id,
      });
      if (response.withError) {
        throw response;
      }
      if (response.body?.status === 'PENDING_APPROVAL') {
        modalRef.current?.open('top');
      }
    } catch (e: any) {
      console.error({validateSPayError: e, message: e?.message});
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    } finally {
      loadingRef.current = false;
    }
  };

  const executeSPay = async (status: string) => {
    try {
      setLoading(true);
      const response = await (API.API_Calls.Cards as any).executeSPayManual({
        status,
        referenceId: payload.referenceId,
        walletNumber: userWallets[0]?.id,
      });
      if (response.withError) {
        throw response;
      }
    } catch (e: any) {
      console.error({getCatalogsError: e, message: e?.message});
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    } finally {
      modalRef.current?.close();
      setLoading(false);
    }
  };

  return (
    <>
      <BottomSheet
        {...getTestId('BottomSheet.6cbe30a7-a521-4672-b59d-4c9a10a1aa13')}
        closeClickOutSide={false}
        panGestureEnabled={false}
        modalRef={modalRef}
        title={t('Cards.Popups.Title')}
        description={t('Cards.Popups.Description', {
          value: payload.last4Digits || '',
        })}
        modalHeight={390}
        icon={{
          name: 'SPayApproval',
          width: 74,
          height: 64,
        }}
        buttonTop={{
          label: t('Declines.Button'),
          action: () => executeSPay('REJECTED'),
        }}
        buttonBottom={{
          label: t('Approve.Button'),
          action: () => executeSPay('APPROVED'),
        }}
      />
      {loading && (
        <Loader
          {...getTestId('Loader.e9b0fdb9-814d-4c20-87c9-88c61fd07c5a')}
          size="large"
        />
      )}
    </>
  );
};

export default memo(SPayManual);

