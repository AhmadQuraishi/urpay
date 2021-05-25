import React from 'react';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {SetToast} from '../../redux/redux.actions/setToast';
import {useNavigation} from '@react-navigation/native';
import {
  Animated,
  Easing,
  View,
  I18nManager,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Util} from '../../util';
import {AppStyles} from '../../App.style';
import API from '../../api';
import style from '../../components/TopupProcess/style';
import Icon from '../../components/Icons';
import Text from '../../components/Text';
import {AppHeader} from '../../components/AppHeader';
import {useTranslation} from 'react-i18next';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import {Cards_CreditCard} from '../../components/Cards.CreditCard';
import {Field} from 'formik';
import InputField from '../../components/inputFields/TextInputField';
import Switcher from '../../components/inputFields/Switcher';
import Button from '../../components/Button';
import PageContainer from '../../components/PageContainer';
import {Pages_AddCreditCard} from '../../components/Pages.AddCreditCard';

type Props = {};
export const Mange_Card_Details = (props: Props) => {
  const [loading, setLoading] = React.useState(false);
  const [savedCards, setSavedCards] = React.useState([]);
  const refsList = {
    cardName: React.useRef(),
    expiry: React.useRef(),
    cvv: React.useRef(),
    cardAlies: React.useRef(),
  };

  const [initialValues, setInitialValues] = React.useState({});
  const [saveCard, setSaveCard] = React.useState(false);
  const reduxState: ReducerTypes = useSelector((state) => state);

  const dispatch = useDispatch();
  const {t} = useTranslation();
  React.useEffect(() => {}, []);
  const createSavedCard = async (values) => {
    try {
      console.log('all values', values);
      const cardNumber = await Util.Functions.RSAEncryption(values.cardNumber);
      const date = values.expiry.split('/');

      const response = await API.API_Calls.Payments.createSavedCard({
        type: 'Credit',
        isPrimary: values.isPrimary,
        cardAlias: values.cardAlias,
        cardNumber: cardNumber,
        expiryMonth: date[0],
        expiryYear: '20' + date[1],
      });
      if (response.withError === true) {
        return dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger'),
        );
      }
      dispatch(SetToast('card has been saved seccssfully', 'success'));
      return onClose();
    } catch (e) {
      return dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  };
  const onClose = React.useCallback(() => {
    props.navigation.push('ProfileManageCards');
  }, []);

  return <Pages_AddCreditCard close={onClose} onSubmit={createSavedCard} />;
};
