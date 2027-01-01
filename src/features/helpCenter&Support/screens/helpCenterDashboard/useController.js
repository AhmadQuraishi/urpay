import {useRef} from 'react';
import {CALL_CUSTOMER_CARE} from '../../constants';
import {callPhoneNumber} from '../../utils';

import {useCategories, useCheckTicketLimit, useFAQs} from '../../hooks';
export const useController = () => {
  const {categories, loading} = useCategories();
  const {goToCreateTicket, loading: isCheckingTicketLimit} =
    useCheckTicketLimit();
  const reportFraudRef = useRef();
  const {FAQs, loading: loadingFAQs} = useFAQs();
  const handleSelectSaudi = () => {
    callPhoneNumber(CALL_CUSTOMER_CARE.FROM_SAUDI());
    reportFraudRef?.current?.close();
  };

  const handleSelectOtherCountry = () => {
    callPhoneNumber(CALL_CUSTOMER_CARE.From_OTHER_COUTRIES());
    reportFraudRef?.current?.close();
  };

  return {
    categories,
    loading: loading || isCheckingTicketLimit || loadingFAQs,
    reportFraudRef,
    openReportFraud: reportFraudRef?.current?.open,
    handleSelectSaudi,
    handleSelectOtherCountry,
    goToCreateTicket,
    FAQs,
  };
};
