import {useSelector} from 'react-redux';
import {getUserWallets} from 'src/redux/redux.selectors/UserDetails/userWallets.selector';
import {maskAccountNumber} from '../../utils/helper';
import type {ConsentData} from '../consentDetailsBody/types';

export const useController = (data: ConsentData) => {
  const userWallets = useSelector(getUserWallets);

  const accountNumber = data?.currentAccount || userWallets?.[0]?.id;
  const maskedAccount = maskAccountNumber(accountNumber);

  return {maskedAccount};
};
