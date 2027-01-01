import {useState, useEffect, useRef} from 'react';
import API from 'src/api';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTranslation} from 'react-i18next';
import {useNavigation, useRoute} from '@react-navigation/core';
import {HELP_CENTER_ROUTES} from '../../constants';
import Clipboard from '@react-native-clipboard/clipboard';

export const useController = () => {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const {params} = useRoute();
  const navigation = useNavigation();
  const [loading, setLoading] = useState(false);
  const [isCanceling, setIsCanceling] = useState(false);
  const [ticketDetails, setTicketDetails] = useState(false);
  const reopenModalRef = useRef();
  const cancelModalRef = useRef();

  const closeCancelModal = () => {
    cancelModalRef?.current?.close();
  };

  const handleCancelTicket = async () => {
    if (!ticketDetails?.Ticket) return;
    setIsCanceling(true);
    try {
      const response = await API.API_Calls.HelpCenterAndSupport.cancelTicket({
        caseNumber: ticketDetails?.Ticket,
      });
      if (response.withError === true) {
        setIsCanceling(false);
        dispatch(
          SetToast(
            API.getErrorMessage(response?.header?.status?.description),
            'danger'
          )
        );
      } else {
        setIsCanceling(false);
        closeCancelModal();
        getTicketDetails();
        // refesh tickets
        params?.onRefresh?.();
      }
    } catch (e) {
      setIsCanceling(false);
      if (e?.errorCode === 'E219030') {
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      }
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      return Promise.reject(e);
    }
  };

  const handleReopenTicket = () => {
    navigation.navigate(HELP_CENTER_ROUTES.reopenTicekt, params);
    reopenModalRef?.current?.close();
  };

  // Copy ticket number to clipboard and show toast
  const handleCopyTicketNumber = (ticketNumber) => {
    if (ticketNumber) {
      Clipboard.setString(ticketNumber);
      dispatch(SetToast(t('Help.MyTicket.SuccessMsg'), 'success'));
    }
  };

  // Copy transaction number to clipboard and show toast
  const handleCopyTransactionNumber = (transactionNumber) => {
    if (transactionNumber) {
      Clipboard.setString(transactionNumber);
      dispatch(SetToast(t('transfer.messages.10'), 'success'));
    }
  };

  const getTicketDetails = async () => {
    setLoading(true);
    try {
      const response =
        await API.API_Calls.HelpCenterAndSupport.getTicketDetails(
          params?.ticketNumber
        );

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        setTicketDetails(response.body.body.caseRecords?.[0]);
      }
      setLoading(false);
    } catch (e) {
      if (e?.errorCode === 'E219030') {
        setLoading(false);
      }
      return Promise.reject(e);
    }
  };

  const handleViewData = async () => {
    if (!ticketDetails?.Ticket) {
      return;
    }

    try {
      setLoading(true);
      // Check if there are files available before navigation
      const response =
        await API.API_Calls.HelpCenterAndSupport.dataAccessTicketResultInquiry({
          ticketId: ticketDetails.Ticket,
        });

      if (response.withError === true) {
        dispatch(
          SetToast(
            API.getErrorMessage(response?.header?.status?.description) ||
              'No data available for this ticket',
            'danger'
          )
        );
      } else {
        // Check if report data exists
        const base64Report =
          response.body?.body?.report || response.body?.report;
        if (!base64Report) {
          dispatch(SetToast(t('Consent.Secrvice.ErrorMsg'), 'danger'));
        } else {
          // Navigate to the PDF viewer screen with only ticketId
          navigation.navigate(HELP_CENTER_ROUTES.ticketDataViewer, {
            ticketId: ticketDetails.Ticket,
          });
        }
      }
    } catch (error) {
      console.error('Error checking ticket data availability:', error);
      dispatch(
        SetToast(
          API.getErrorMessage(error.errorCode) || 'An error occurred',
          'danger'
        )
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getTicketDetails();
  }, []);

  return {
    ticketDetails,
    loading,
    cancelModalRef,
    openCancelModal: cancelModalRef?.current?.open,
    closeCancelModal: cancelModalRef?.current?.close,
    handleCancelTicket,
    openReopenModal: reopenModalRef?.current?.open,
    closeReopenModal: reopenModalRef?.current?.close,
    handleReopenTicket,
    handleCopyTicketNumber,
    handleCopyTransactionNumber,
    isCanceling,
    reopenModalRef,
    handleViewData,
  };
};
