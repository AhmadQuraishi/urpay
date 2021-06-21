// @flow
import * as React from 'react';
import {Animated, View, Text} from 'react-native';
import Passcode from '../../components/Passcode';
import {Loader} from '../../components/Loader';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {SetLoginProcessDataAction} from '../../redux/redux.actions/loginProcessActions';
import {Util} from '../../util';
import {useTranslation} from 'react-i18next';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {PrivateRoutes, PublicRoutes} from '../../routes/RoutesList';
import {AppStyles} from '../../App.style';
import {AppHeader} from '../../components/AppHeader';
import {Tabs} from '../../components/Tabs';
import {Cards_CreditCard2} from '../../components/Cards.CreditCard2';
import {Cards_Pockets} from '../cards.pockets';
import style from '../cards/style';
import {Field} from 'formik';
import i18n from '../../i18next/i18n';
import Button from '../../components/Button';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import {SelectInput} from '../../components/inputFields/SelectInput';
import InputField from '../../components/inputFields/TextInputField';

export const Card_Cancel = (props: Props) => {
  const reduxState: ReducerTypes = useSelector((state) => state);
  const {t} = useTranslation();
  const [submitting, setSubmitting] = React.useState(false);
  const [cardsDetails, setCardsDetails] = React.useState(
    props.route.params.cardDetails,
  );
  const dispatch = useDispatch();

  // const cancel = () => {
  //   callAPI();
  // };
  // const callAPI = async () => {
  //   props.navigation.push(PrivateRoutes.CARDS.CANCEL_CARD_PASSCODE, {
  //     vPan: props.route.params.vPan,
  //     cardDetails: props.route.params.cardDetails,
  //   });
  // };
  const onSubmit = async (values: {reasonForCancellation: string}) => {
    props.navigation.push(PrivateRoutes.CARDS.CANCEL_CARD_PASSCODE, {
      vPan: props.route.params.vPan,
      cardDetails: props.route.params.cardDetails,
      CancelationReason: values.reasonForCancellation,
    });
  };
  const validateStaticFields = (
    validationType: 'mandatory' | 'email' | 'english',
    value,
  ) => {
    let error;
    switch (validationType) {
      case 'mandatory':
        if (!value) {
          error = t('beneficiaries.pleaseEnter');
        }
        break;
      case 'english':
        if (!value) {
          error = 'Please enter';
        } else {
          const reg = new RegExp('^[0-9a-zA-Z_ ]{0,50}$');
          if (reg.test(value) === false) {
            error = 'Please enter a valid value';
          }
        }
    }
    return error;
  };
  const goBack = () => {
    props.navigation.goBack();
  };
  return (
    <View style={{flex: 1, backgroundColor: AppStyles.body_bg_color_4}}>
      <AppHeader
        headerText={t('cards.cancelCard')}
        leftIcon={{icon: 'Back', action: goBack}}
        style={{backgroundColor: AppStyles.primary_color_2}}
      />
      {/*<View>*/}
      {/*  <View style={{paddingVertical: 20}}>*/}
      {/*    <Text*/}
      {/*      size={6}*/}
      {/*      weight={'bold'}*/}
      {/*      style={{*/}
      {/*        color: AppStyles.base_color_5,*/}
      {/*        marginLeft: 20,*/}
      {/*        padding: 15,*/}
      {/*      }}>*/}
      {/*      {t('cards.selectedCard')}*/}
      {/*    </Text>*/}
      {/*    <View>*/}
      {/*      <Cards_CreditCard2*/}
      {/*        type={'VISA'}*/}
      {/*        cardNum={*/}
      {/*          props.route.params.cardDetails.cardDetailsList[0].cardDetails*/}
      {/*            .responseCardIdentifier.vPan*/}
      {/*        }*/}
      {/*        userName={*/}
      {/*          props.route.params.cardDetails.cardDetailsList[0].cardDetails*/}
      {/*            .fullName*/}
      {/*        }*/}
      {/*        maskPan={*/}
      {/*          props.route.params.cardDetails.cardDetailsList[0].cardDetails*/}
      {/*            .responseCardIdentifier.maskedPan*/}
      {/*        }*/}
      {/*        style={style.cards}*/}
      {/*        key={0}*/}
      {/*        // onDetailsPress={callAPI}*/}
      {/*      />*/}
      {/*      <Cards_Pockets*/}
      {/*        cardInfo={props.route.params.cardDetails}*/}
      {/*        cardStatus={*/}
      {/*          props.route.params.cardDetails.cardDetailsList[0].cardDetails*/}
      {/*            .cardStatus*/}
      {/*        }*/}
      {/*        cardProdact={*/}
      {/*          props.route.params.cardDetails.cardDetailsList[0].cardProduct*/}
      {/*            .productCode*/}
      {/*        }*/}
      {/*        cardType={*/}
      {/*          props.route.params.cardDetails.cardDetailsList[0].cardDetails*/}
      {/*            .userData*/}
      {/*        }*/}
      {/*        accountDetailsList={*/}
      {/*          props.route.params.cardDetails.accountDetailsList*/}
      {/*        }*/}
      {/*      />*/}
      {/*    </View>*/}
      {/*  </View>*/}
      {/*</View>*/}
      <View
        style={{
          borderTopWidth: 1,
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
            {t('cards.messages.7')}
          </Text>
          <Text
            size={4}
            weight={'regular'}
            style={{
              textAlign: 'center',
            }}>
            {t('cards.messages.9')}
          </Text>
        </View>
        <Form initialValues={{reasonForCancellation: ''}} onSubmit={onSubmit}>
          {({handleSubmit, submitting}) => (
            <FormBody handleKeyboard={false} backgroundColor={'transparent'}>
              <Field
                name={'reasonForCancellation'}
                component={SelectInput}
                options={Util.Constants.CARD_CANCEL_REASON}
                label={t('cards.cancelReason')}
                placeholder={t('cards.messages.21')}
                validate={validateStaticFields.bind(this, 'mandatory')}
                style={{marginBottom: 10, flex: 1}}
              />
              <Button
                label={'Confirm'}
                action={handleSubmit}
                disabled={submitting}
                style={'primary'}
              />
            </FormBody>
          )}
        </Form>

        {/*<Button*/}
        {/*  label={i18n.t('cards.cancelCard')}*/}
        {/*  action={cancel}*/}
        {/*  shape={'round'}*/}
        {/*  type={'primary'}*/}
        {/*  style={{marginTop: 20, alignSelf: 'center', width: '100%'}}*/}
        {/*/>*/}
      </View>
    </View>
  );
};
