import {useNavigation} from '@react-navigation/core';
import {useCallback, useRef, useState} from 'react';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'urpay/utils/index';
import {t} from 'i18next';
import {getUserMobile} from 'urpay/redux/redux.selectors';
import {useFamilyMember} from '../../../routes/context/familyMemberContext';
import { NEW_ACCOUNT_DETAILS } from '../../../routes/context/familyConstants';

const useController = () => {
  const [inputData, setInputData] = useState('');
  const [buttonEnabled, setButtonEnabled] = useState(false);
  const navigation = useNavigation<any>();
  const contactsRef = useRef<any>();
  const handleDispatch = useDispatch();
  const userMobile = useSelector(getUserMobile);
  const {dispatch} = useFamilyMember();

  const onTextChange = useCallback((value: string) => {
    setInputData(value);
    if (value.length <= 9) {
      setButtonEnabled(false);
      return;
    }
    const isValid = Util.Functions.ValidateMobile(value, 'SA');
    if (!isValid) {
      handleDispatch(SetToast(t('family.messages.incorrectMobileNumber'), 'danger'));
    }
    setButtonEnabled(true);
  }, [handleDispatch]);

  const onContactSelect = useCallback((contact: {
    mobile: string;
    fullName: string;
    name?: {
      ar?: string;
      en?: string;
    };
    isURPay?: boolean;
    profilePic?: string;
    img?: string;
    [key: string]: any;
  }) => {
    let number = contact.mobile;
    if (number === userMobile) {
      handleDispatch(SetToast(t('Login.Contacts.ErrorMsg'), 'danger'));
      contactsRef?.current?.close();
      return;
    }
    if (number.startsWith('+966')) {
      number = number.replace('+966', '0');
    }
    setInputData(number);
    contactsRef?.current?.close();
    onTextChange(number);
  }, [contactsRef, onTextChange]);

  const onIconPress = useCallback(() => {
    if (contactsRef?.current) {
      contactsRef?.current?.open();
    }
  }, [contactsRef]);


  const navToMemberBD = useCallback(() => {
    dispatch({type: NEW_ACCOUNT_DETAILS, payload: {number: inputData}});
    navigation.navigate(PrivateRoutes.FAMILY_ROUTES.MEMBER_BIRTHDAY);
  }, [inputData, dispatch, navigation]);

  return {
    inputData,
    onTextChange,
    buttonEnabled,
    contactsRef,
    onContactSelect,
    onIconPress,
    navToMemberBD,
  };
};

export default useController;
