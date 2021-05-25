// @flow
import * as React from 'react';
import {ScrollView, View, TouchableOpacity} from 'react-native';
import {Loader} from '../../components/Loader';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Util} from '../../util';
import {useTranslation} from 'react-i18next';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {PrivateRoutes, PublicRoutes} from '../../routes/RoutesList';
import {AppStyles} from '../../App.style';
import {AppHeader} from '../../components/AppHeader';
import {Cards_CreditCard2} from '../../components/Cards.CreditCard2';
import style from '../cards/style';
import {Cards_Pockets} from '../cards.pockets';
import Text from '../../components/Text';
import Switcher from '../../components/inputFields/Switcher';
import moment from 'moment';
import Icon from '../../components/Icons';
import {Pages_CountriesList} from '../../components/Page.CountriesList';
import {SliderModal} from '../../components/SliderModal';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import SetComingSoon from '../../redux/redux.actions/setShowComingSoon';

export const Card_PaymentControl = (props: Props) => {
  const reduxState: ReducerTypes = useSelector((state) => state);
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const [showCounrtySelection, setShowCounrtySelection] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const countriesModalRef = React.useRef();
  const [formState, setFormState] = React.useState<{
    atm: boolean,
    eComm: boolean,
  }>({atm: true, eComm: true});
  const isFirstTime = React.useRef(false);

  React.useEffect(() => {
    callAPI();
  }, []);

  React.useEffect(() => {
    if (isFirstTime.current) {
      onSubmit();
    }
  }, []);

  const toggleCounrtySelection = () => {
    dispatch(SetComingSoon(true));
    //setShowCounrtySelection(!showCounrtySelection);
  };

  const switcherAction = (type, value) => {
    isFirstTime.current = true;
    let formStateCopy;
    switch (type) {
      case 'atm':
        formStateCopy = {...formState, atm: value};
        onSubmit({position: 3, value: value});
        break;
      case 'ecomm':
        formStateCopy = {...formState, eComm: value};
        onSubmit({position: 1, value: value});
        break;
      case 'countries':
        formStateCopy = {...formState, allowedCountries: value};
        break;
    }
    setFormState(formStateCopy);
  };

  const switchlist = [
    {
      value: formState.atm,
      function: switcherAction.bind(this, 'atm'),
      label: 'Enable ATM cash withdrawal',
    },
    {
      value: formState.eComm,
      function: switcherAction.bind(this, 'ecomm'),
      label: 'Enable E-commerce transactions',
    },
  ];

  const setTransactionPrefrence = () => {
    let array = [];
    if (formState.transactions.atm === true) {
      array.push('1');
    }
    if (formState.transactions.eComm === true) {
      array.push('3');
    }
    return array;
  };

  const spendingLimit = () => {
    dispatch(SetComingSoon(true));
  };

  const restrictionPeriod = () => {
    props.navigation.push(PrivateRoutes.CARDS.RESTRICTION_PERIOD, {
      cardDetails: props.route.params.cardDetails,
    });
  };

  const onSubmit = async (values: {position: number, value: string}) => {
    try {
      const response = await API.API_Calls.Cards.CardAuthParamUpdate({
        Vpan:
          props.route.params.cardDetails.cardDetailsList[0].cardDetails
            .responseCardIdentifier.vPan,
        AuthParamPosition: values.position,
        AuthParamValue: values.value === true ? '0' : '1',
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      } else {
        console.log(response.body);
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      return;
    }
  };

  const closeCountriesPage = (countries) => {
    if (countries) {
      switcherAction('countries', countries);
    }
    countriesModalRef.current.onClose();
  };

  const callAPI = async () => {
    try {
      const response = await API.API_Calls.Cards.cardRiskPreferencesInquiry({
        cardId:
          props.route.params.cardDetails.cardDetailsList[0].cardDetails
            .responseCardIdentifier.vPan,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      } else {
        setFormState({
          atm: response.body.transactions.atm,
          eComm: response.body.transactions.eComm,
        });
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
      return;
    }
  };

  const goBack = () => {
    props.navigation.goBack();
  };

  return (
    <View style={{flex: 1, backgroundColor: AppStyles.body_bg_color_4}}>
      {formState === null ? (
        <ActivityIndicator></ActivityIndicator>
      ) : (
        <>
          <AppHeader
            headerText={t('cards.paymentControl')}
            leftIcon={{icon: 'Back', action: goBack}}
            style={{backgroundColor: AppStyles.primary_color_2}}
          />
          <ScrollView>
            <View style={{paddingVertical: 20}}>
              <Text
                size={6}
                weight={'bold'}
                style={{
                  color: AppStyles.base_color_5,
                  marginLeft: 20,
                  padding: 15,
                }}>
                SELECTED CARD
              </Text>
              <View>
                <Cards_CreditCard2
                  type={'VISA'}
                  cardNum={
                    props.route.params.cardDetails.cardDetailsList[0]
                      .cardDetails.responseCardIdentifier.vPan
                  }
                  userName={
                    props.route.params.cardDetails.cardDetailsList[0]
                      .cardDetails.embossingName
                  }
                  maskPan={
                    props.route.params.cardDetails.cardDetailsList[0]
                      .cardDetails.responseCardIdentifier.maskedPan
                  }
                  style={style.cards}
                  key={0}
                />
                <Cards_Pockets
                  cardInfo={props.route.params.cardDetails}
                  cardStatus={
                    props.route.params.cardDetails.cardDetailsList[0]
                      .cardDetails.cardStatus
                  }
                  cardProdact={
                    props.route.params.cardDetails.cardDetailsList[0]
                      .cardProduct.productCode
                  }
                  cardType={
                    props.route.params.cardDetails.cardDetailsList[0]
                      .cardDetails.userData
                  }
                  accountDetailsList={
                    props.route.params.cardDetails.accountDetailsList
                  }
                />
              </View>
            </View>
            <View
              style={{
                borderTopWidth: 1,
                marginTop: 100,
                borderTopColor: AppStyles.base_color_7,
                padding: 15,
              }}>
              <View
                style={{
                  borderRadius: 5,
                  backgroundColor: `rgba(${Util.Functions.HexToRgb(
                    AppStyles.supporting_color_3,
                  )},0.2)`,
                  paddingVertical: 10,
                  paddingHorizontal: 5,
                  marginBottom: 20,
                }}>
                <Text
                  size={4}
                  weight={'regular'}
                  style={{
                    textAlign: 'center',
                  }}>
                  Take control of your card by enabling features or by setting
                  restrictions whenever and wherever required.
                </Text>
              </View>
              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 10,
                  padding: 10,
                }}
                onPress={spendingLimit}>
                <Text size={6}>Enable spending limit</Text>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Icon
                    name={'Next'}
                    width={15}
                    height={15}
                    fill={AppStyles.base_color_4}
                  />
                </View>
              </TouchableOpacity>
              {switchlist.map((item) => {
                return (
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 10,
                      padding: 10,
                    }}>
                    <Text size={6} type={'label'}>
                      {item.label}
                    </Text>
                    <Switcher
                      value={item.value}
                      upperFunction={item.function}
                    />
                  </View>
                );
              })}
              <TouchableOpacity
                onPress={toggleCounrtySelection}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 10,
                  padding: 10,
                }}>
                <Text size={6}>International card usage</Text>
                {/*<View style={{flexDirection: 'row', alignItems: 'center'}}>*/}
                {/*    <Text size={4}*/}
                {/*    style={{color: AppStyles.base_color_4}}>{formState.allowedCountries[0]==='All'?'All':`${formState.allowedCountries.length} Countries`}</Text>*/}
                {/*   */}
                {/*    <Icon name={'Next'} width={15} height={15} fill={AppStyles.base_color_4}/>*/}
                {/*</View>*/}
              </TouchableOpacity>
              {/*<TouchableOpacity style={{*/}
              {/*    flexDirection: 'row',*/}
              {/*    justifyContent: 'space-between',*/}
              {/*    alignItems: 'center',*/}
              {/*    marginBottom: 10,*/}
              {/*    padding: 10,*/}
              {/*}}*/}
              {/*                  onPress={restrictionPeriod}*/}
              {/*>*/}
              {/*    <Text size={6}>Restriction Period</Text>*/}
              {/*    <View style={{flexDirection: 'row', alignItems: 'center'}}>*/}
              {/*        <Icon name={'Next'} width={15} height={15} fill={AppStyles.base_color_4}/>*/}
              {/*    </View>*/}
              {/*</TouchableOpacity>*/}
            </View>
          </ScrollView>

          {showCounrtySelection === true && (
            <SliderModal
              ref={countriesModalRef}
              onClose={toggleCounrtySelection}
              isModal={true}
              closeOnClickOutside={false}
              heightSizes={[Util.Functions.GetDeviceDimensions().height]}
              selectedHeightIndex={1}>
              <Pages_CountriesList
                onSubmit={onSubmit}
                selectedCountriesList={formState.allowedCountries}
                close={closeCountriesPage}
              />
            </SliderModal>
          )}
        </>
      )}
    </View>
  );
};
