import {useMemo, useRef, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {IModalController} from 'src/features/dashboard/interface/modal.interface';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserConsumerId, getUserWallets} from 'urpay/redux/redux.selectors';
import {useTranslation} from 'react-i18next';

interface SPayPayload {
  last4Digits?: string;
  referenceId?: string;
  walletNumber?: string;
}

interface SPayModal extends IModalController {
  executeSPay: (status: 'APPROVED' | 'REJECTED') => Promise<void>;
  isOpen: boolean;
  content: {icon: string; last4Digits: string; description: string};
}

const useController = (): SPayModal => {
  const [isCanShow, setCanShow] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [payload, setPayload] = useState<SPayPayload>({});

  const loadingRef = useRef(false);

  const userWallets = useSelector(getUserWallets);
  const consumerId = useSelector(getUserConsumerId);

  const dispatch = useDispatch();
  const {t} = useTranslation();

  const checkSPayManualRequests = async () => {
    try {
      const response = await API.API_Calls.Cards.getCardProvisioningStatus();
      const {last4Digits, referenceId} = response?.body || {};
      if (last4Digits && referenceId) {
        await validateSPay(response.body);
      }
    } catch (e) {
      console.error('checkSPayManualRequests', e);
    }
  };

  const validateSPay = async (data: SPayPayload) => {
    try {
      if (loadingRef.current) {
        return;
      }
      loadingRef.current = true;
      setPayload(data || {});
      const listResponse = await API.API_Calls.Cards.getCardsListInquiry({
        consumerId,
      });
      API.setHeaderData({cardsToken: listResponse?.body?.cardsListToken});
      const response = await API.API_Calls.Cards.validateCardProvisioningStatus({
        referenceId: data.referenceId!,
        last4Digits: data.last4Digits!,
        consumerId,
        walletNumber: userWallets[0].id,
      } as any);
      if (response.withError) {
        throw response;
      }
      if (response.body?.status === 'PENDING_APPROVAL') {
        setCanShow(true);
      }
    } catch (e: any) {
      console.error({validateSPayError: e, message: e?.message});
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    } finally {
      loadingRef.current = false;
    }
  };

  const executeSPay = async (status: 'APPROVED' | 'REJECTED') => {
    try {
      setIsOpen(false);
      loadingRef.current = true;
      const response = await API.API_Calls.Cards.executeCardProvisioningConsent({
        status,
        referenceId: payload.referenceId!,
        walletNumber: userWallets[0].id,
      });
      if (response.withError) {
        throw response;
      }
    } catch (e: any) {
      console.error({getCatalogsError: e, message: e?.message});
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      loadingRef.current = true;
    }
  };

  const loadData = async () => {
    await checkSPayManualRequests();
  };

  const canShow = () => {
    return isCanShow;
  };

  const show = () => setIsOpen(true);

  const content = useMemo(() => {
    return {
      icon: 'SPayApproval',
      last4Digits: payload.last4Digits || '',
      description: t('Cards.Popups.Description', {
        value: payload.last4Digits || '',
      }),
    };
  }, [payload, t]);

  return {
    loadData,
    canShow,
    show,
    executeSPay,
    isOpen,
    content,
  };
};

export default useController;