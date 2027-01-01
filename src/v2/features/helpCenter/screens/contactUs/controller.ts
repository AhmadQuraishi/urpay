import { useCallback, useMemo } from 'react';
import { Linking } from 'react-native';
import { SOCIALS } from 'src/features/helpCenter&Support/screens/contactUs/socialLinks';
import {CALL_CUSTOMER_CARE} from 'src/v2/features/helpCenter/util/constants';

const useController = () => {
  const handleCall = useCallback((number: string) => {
    try {
      const phoneUrl = `tel:${number.replace(/\s/g, '')}`;
      Linking.openURL(phoneUrl);
    } catch (error) {
      console.error('Error making call:', error);
    }
  }, []);

  const handleEmail = useCallback(() => {
    try {
      const email = CALL_CUSTOMER_CARE.EMAIL();
      if (email) {
        Linking.openURL(`mailto:${email}`);
      }
    } catch (error) {
      console.error('Error sending email:', error);
    }
  }, []);

  const openUrl = useCallback((url: string) => {
    Linking.openURL(url);
  }, []);

  const phoneNumbers = useMemo(
    () => ({
      fromSaudi: CALL_CUSTOMER_CARE.FROM_SAUDI(),
      fromOtherCountries: CALL_CUSTOMER_CARE.From_OTHER_COUTRIES(),
    }),
    []
  );

  const emailAddress = useMemo(() => CALL_CUSTOMER_CARE.EMAIL(), []);

  return {
    socials: SOCIALS,
    handleCall,
    handleEmail,
    openUrl,
    phoneNumbers,
    emailAddress,
  };
};

export default useController;
