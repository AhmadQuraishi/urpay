import {SOCIALS} from './socialLinks';
import {Linking} from 'react-native';
import {callPhoneNumber} from '../../utils';
import {CALL_CUSTOMER_CARE} from '../../constants';

export const useController = () => {
  const handleCall = (number) => {
    try {
      callPhoneNumber(number);
    } catch (error) {
      console.error(error);
    }
  };

  const handleEmail = async () => {
    try {
      await Linking.openURL(`mailto:${CALL_CUSTOMER_CARE.EMAIL()}`);
    } catch (error) {
      console.error(error);
    }
  };

  const openUrl = (url) => {
    Linking.openURL(url);
  };

  return {
    socials: SOCIALS,
    handleCall,
    handleEmail,
    openUrl,
  };
};
