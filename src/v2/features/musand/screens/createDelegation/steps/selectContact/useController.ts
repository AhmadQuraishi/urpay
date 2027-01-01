import {useCallback, useContext} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {getUserMobile} from 'urpay/redux/redux.selectors';
import {SetToast} from 'urpay/redux/redux.actions';
import {IContact} from 'src/v2/components/templates/screens/screenWithContactList/types';
import {CreateDelegationFlowContext} from '../../index';
import {DelegationContact} from '../../types';
import {CreateDelegationScreens} from '../../../../constants';

const useController = () => {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const ctx = useContext(CreateDelegationFlowContext);
  const userMobile = useSelector(getUserMobile);

  const onContactPress = useCallback(
    (contact: IContact) => {
      if (contact.mobile === userMobile) {
        dispatch(SetToast(t('MoneyReq.ContacNumber.ErrorMsg2'), 'danger'));
        return;
      }
      const selected: DelegationContact = {
        fullName: contact.fullName,
        mobile: contact.mobile,
        img: contact.img,
      };
      ctx?.states?.setSelectedContact(selected);
      ctx?.goToScreen(CreateDelegationScreens.SET_DURATION);
    },
    [ctx, dispatch, t, userMobile],
  );

  const onAddNewContact = useCallback(
    (contact: IContact) => {
      const selected: DelegationContact = {
        fullName: contact.fullName,
        mobile: contact.mobile,
        img: contact.img,
      };
      ctx?.states?.setSelectedContact(selected);
      ctx?.goToScreen(CreateDelegationScreens.SET_DURATION);
    },
    [ctx],
  );

  return {onContactPress, onAddNewContact};
};

export default useController;
