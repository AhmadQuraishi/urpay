import {t} from 'i18next';
import moment from 'moment';
import {useCallback, useMemo, useRef, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {savePdf} from './utils/handleSave';
import {getUserWallets} from 'urpay/redux/redux.selectors';

const useIbanController = () => {
  const dispatch = useDispatch();
  const ibanModalRef = useRef<any>();
  const [isLoading, setIsLoading] = useState(false);
  const [ibanLetterLink, setIbanLetterLink] = useState<string>('');
  const walletDetails = useSelector(getUserWallets);

  const {walletId} = useMemo(() => {
    const wallet = walletDetails?.[0];
    return {
      walletId: wallet?.id,
    };
  }, [walletDetails]);

  const closeIbanModal = useCallback(() => {
    ibanModalRef?.current?.close();
  }, []);

  const generateIBANLetter = useCallback(async () => {
    if (!walletId) {
      dispatch(SetToast(t('Common.WalletNotFound'), 'danger'));
      closeIbanModal();
      return;
    }

    setIsLoading(true);

    try {
      const response = await API.API_Calls.IBANLetter.generateIBANLetterRequest(
        {
          walletNumber: walletId,
        }
      );

      if (response.withError) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        closeIbanModal();
        return;
      }

      setIbanLetterLink(response.body.ibanLetter);
      ibanModalRef.current?.open();
    } catch (e: any) {
      dispatch(SetToast(API.getErrorMessage(e?.errorCode, e), 'danger'));
      closeIbanModal();
    } finally {
      setIsLoading(false);
    }
  }, [dispatch, walletId, closeIbanModal, t]);

  const headerTitle = useMemo(
    () =>
      `IBAN Letter-${moment(new Date()).locale('en').format('YYYY-MM-DD')}.pdf`,
    []
  );

  const onIbanSave = useCallback(() => {
    savePdf(ibanLetterLink, headerTitle);
  }, [ibanLetterLink, headerTitle]);

  return {
    isLoading,
    ibanLetterLink,
    ibanModalRef,
    onIbanSave,
    generateIBANLetter,
  };
};

export default useIbanController;
