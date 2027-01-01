import {useEffect, useState} from 'react';
import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import i18next from 'i18next';
import {useDispatch} from 'react-redux';

export const useFAQs = () => {
  const [FAQs, setFAQs] = useState([]);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const getFAQs = async () => {
    setLoading(true);
    try {
      let response = await API.API_Calls.HelpCenterAndSupport.getMostViewed({
        lang: i18next.language === 'ar' ? 'ar' : 'en',
        feild: 'answer',
        sortingOrder: -1,
        channels: API.CONSTANTS.HELP_CENTER_CHANNELS.CONSUMER,
      });

      setLoading(false);

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      setFAQs(response.body);
    } catch (e) {
      setLoading(false);
      return;
    }
  };

  useEffect(() => {
    getFAQs();
  }, []);

  return {
    loading,
    getFAQs,
    FAQs,
  };
};
