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
import Card from '../../components/Card';

export const Card_Security = (props: Props) => {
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
    console.log('props.route.params.eComm');
    console.log(props.route.params.atm);
    console.log(props.route.params.eComm);
    //console.log(formState);
    // setFormState({
    //   atm: props.route.params.atm,
    //   eComm: props.route.params.eComm,
    // });
    callAPI();
    console.log('formState');
    if (isFirstTime.current) {
      onSubmit();
    }
  }, []);

  const toggleCounrtySelection = () => {
    dispatch(SetComingSoon(true));
    //setShowCounrtySelection(!showCounrtySelection);
  };

  const switcherAction = (type, value) => {
    console.log('LKLKLKLKLKLKLK');
    console.log(type, value);
    isFirstTime.current = true;
    let formStateCopy;
    switch (type) {
      case 'atm':
        formStateCopy = {...formState, atm: value};
        onSubmit({position: 3, value: value});
        break;
      case 'eComm':
        formStateCopy = {...formState, eComm: value};
        onSubmit({position: 1, value: value});
        break;
      // case 'countries':
      //   formStateCopy = {...formState, allowedCountries: value};
      //   break;
    }
    setFormState(formStateCopy);
  };
  //
  // const startAction = (type, value) => {
  //   isFirstTime.current = true;
  //   let formStateCopy;
  //   switch (type) {
  //     case 'atm':
  //       formStateCopy = {...formState, atm: value};
  //       break;
  //     case 'ecomm':
  //       formStateCopy = {...formState, eComm: value};
  //       break;
  //     case 'countries':
  //       formStateCopy = {...formState, allowedCountries: value};
  //       break;
  //   }
  //   setFormState(formStateCopy);
  // };

  const switchlist = [
    {
      value: formState.atm,
      function: switcherAction.bind(this, 'atm'),
      label: 'ATM Withdraw',
      desc: 'Withdraw cash from card accounts',
    },
    // {
    //     value:formState.eComm,
    //     function:switcherAction.bind( this,'ecomm'),
    //     label: 'Contactless Payment',
    //     desc:'Make payments without PIN',
    // },
    {
      value: formState.eComm,
      function: switcherAction.bind(this, 'eComm'),
      label: 'Online Transactions',
      desc: 'Allow payments for online transactions',
    },
    // {
    //     value: formState.eComm,
    //     function:switcherAction.bind( this,'ecomm'),
    //     label: 'Swipe Payments',
    //     desc:'Add more protection to my card',
    // },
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
    console.log('values');
    console.log(values);
    try {
      const response = await API.API_Calls.Cards.CardAuthParamUpdate({
        Vpan: props.route.params.vPan,
        AuthParamPosition: values.position,
        AuthParamValue: values.value === true ? '1' : '0',
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      } else {
        console.log(response.body);
        console.log('ATM Transaction');
        console.log(values.position);
        if (values.position === 3) {
          setFormState({...formState, atm: values.value});
        } else {
          setFormState({...formState, eComm: values.value});
        }
        dispatch(SetToast('Changes Has been applied successfully', 'success'));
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

  const callAPI = () => {
    // try {
    //   const response = await API.API_Calls.Cards.cardRiskPreferencesInquiry({
    //     cardId: props.route.params.vPan,
    //   });
    //   if (response.withError === true) {
    //     dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
    //     return;
    //   } else {
    // let ss =
    console.log('props.route.params.eComm');
    console.log(props.route.params.atm);
    console.log(props.route.params.eComm);
    setFormState({
      atm: props.route.params.atm,
      eComm: props.route.params.eComm,
    });

    //   }
    // } catch (e) {
    //   dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
    //   return;
    // }
  };

  const goBack = React.useCallback(() => {
    props.navigation.goBack();
  }, []);

  return (
    <View style={{flex: 1, backgroundColor: AppStyles.body_bg_color_4}}>
      {formState.atm === null ? (
        <ActivityIndicator />
      ) : (
        <>
          <AppHeader
            headerText={t('cards.paymentControl')}
            leftIcon={{icon: 'Back', action: goBack}}
            style={{backgroundColor: AppStyles.primary_color_2}}
          />
          <ScrollView>
            <View style={{}}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: 10,
                  padding: 10,
                }}
                onPress={spendingLimit}>
                <Text size={8} weight={'normal'}>
                  Card Security
                </Text>
              </View>
              <Card style={{marginBottom: 10, padding: 10}}>
                {/*<TouchableOpacity style={{*/}
                {/*    flexDirection: 'row',*/}
                {/*    justifyContent: 'space-between',*/}
                {/*    alignItems: 'center',*/}
                {/*    // marginBottom: 20,*/}
                {/*    padding: 10,*/}
                {/*}}>*/}
                {/*    <View>*/}
                {/*    <Text size={6} type={'label'} style={{paddingBottom:10,}}>Location Based Security </Text>*/}
                {/*    <Text size={2} type={'label'} style={{color:AppStyles.base_color_4,}}>Add more protection to my card</Text>*/}
                {/*</View>*/}
                {/*    <Icon name={'RightArrow'} width={20} height={20}*/}
                {/*          fill={AppStyles.primary_color_3}/>*/}

                {/*</TouchableOpacity>*/}
                {switchlist.map((item) => {
                  return (
                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        // marginBottom: 20,
                        padding: 10,
                      }}>
                      <View style={{width: '80%'}}>
                        <Text
                          size={6}
                          type={'label'}
                          style={{paddingBottom: 10}}>
                          {item.label}
                        </Text>
                        <Text
                          size={2}
                          type={'label'}
                          style={{color: AppStyles.base_color_4}}>
                          {item.desc}
                        </Text>
                      </View>

                      <Switcher
                        value={item.value}
                        upperFunction={item.function}
                      />
                    </View>
                  );
                })}
              </Card>
              {/*<TouchableOpacity*/}
              {/*    onPress={toggleCounrtySelection}*/}
              {/*    style={{*/}
              {/*        flexDirection: 'row',*/}
              {/*        justifyContent: 'space-between',*/}
              {/*        alignItems: 'center',*/}
              {/*        marginBottom: 10,*/}
              {/*        padding: 10,*/}
              {/*    }}>*/}
              {/*    <Text size={6}>International card usage</Text>*/}

              {/*</TouchableOpacity>*/}
              {/*{/<TouchableOpacity style={{/}*/}
              {/*/!*    flexDirection: 'row',*!/*/}
              {/*/!*    justifyContent: 'space-between',*!/*/}
              {/*/!*    alignItems: 'center',*!/*/}
              {/*/!*    marginBottom: 10,*!/*/}
              {/*/!*    padding: 10,*!/*/}
              {/*{/}}/}*/}
              {/*/!*                  onPress={restrictionPeriod}*!/*/}
              {/*{/>/}*/}
              {/*/!*    <Text size={6}>Restriction Period</Text>*!/*/}
              {/*/!*    <View style={{flexDirection: 'row', alignItems: 'center'}}>*!/*/}
              {/*/!*        <Icon name={'Next'} width={15} height={15} fill={AppStyles.base_color_4}/>*!/*/}
              {/*/!*    </View>*!/*/}
              {/*{/</TouchableOpacity>/}*/}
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
