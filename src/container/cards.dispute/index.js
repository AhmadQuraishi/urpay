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
import FormBody from '../../components/FormBody';
import {Form} from '../../components/Form';
import InputField from '../../components/inputFields/TextInputField';
import {SelectInput} from '../../components/inputFields/SelectInput';

type Props = {
  ItemId: string,
  Channel: string,
  InstitutionCode: string,
  action: string,
  transactionType: string,
};

export const Card_Dispute = (props: Props) => {
  const reduxState: ReducerTypes = useSelector((state) => state);
  const {t} = useTranslation();
  const [submitting, setSubmitting] = React.useState(false);
  const [options, setOptions] = React.useState();
  const dispatch = useDispatch();

  React.useEffect(() => {
    let result;
    if (transactionType === 'ECOM') {
      result = Util.Constants.CLAIM_REASON.filter(
        (reason) => reason.value !== '81',
      );
    } else if (transactionType === 'POS') {
      result = Util.Constants.CLAIM_REASON.filter(
        (reason) => reason.value !== '83',
      );
    } else {
      result = Util.Constants.CLAIM_REASON.filter(
        (reason) => reason.value !== '83' && reason.value !== '81',
      );
    }
    setOptions(result);
    console.log('_____________props.route.params.cardDetails_____________');
    console.log(props.route.params.data);
    console.log('_____________props.route.params.cardDetails_____________');
  }, []);
  const cancel = () => {};

  const onSubmit = async (values: {
    reasonForDispute: string,
    disputeDescription: string,
  }) => {
    setSubmitting(true);
    let claimType = '14';
    // if (values.reasonForDispute === "28" || "29" || "30" || "32" || "33" || "34") {
    //   claimType = "15";
    //
    // } else {
    //   claimType = "14";
    // }
    try {
      console.log(
        'props.route.params.cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan',
      );
      console.log(
        props.route.params.cardDetails.cardDetailsList[0].cardDetails
          .responseCardIdentifier.vPan,
      );
      const response = await API.API_Calls.Cards.cardClaimManage({
        TlogId: props.route.params.tLogID,
        OperationMode: props.action,
        CardIdentifier: {
          Vpan: props.route.params.vpan,
        },
        NewClaimStatus: 0,
        ClaimAmount: {
          Amount: props.route.params.amountNotEdited,
          Currency: {
            AlphaCode: props.route.params.currency,
            CurrCode: props.route.params.currencyCode,
          },
        },
        ClaimReason: values.reasonForDispute,
        AccountIdentifier: {
          AccountNumber: props.route.params.accountNumber,
          InstitutionCode: props.InstitutionCode,
        },
        UserMemo: {
          Memo: values.disputeDescription,
          ExternalReference: 'string',
          UserName: 'username',
        },
        Channel: props.Channel,
        AmountFlag: 'F',
        ClaimType: claimType,
        CreditCustomer: 'false',
      });

      if (response.withError === true) {
        if (response.errorCode === 'E200905') {
          dispatch(SetToast('Claim has already been raised', 'danger'));
        } else {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          console.log('WE REACHED AFTER TH API OF LOCK BUT WITH AN ERROR');
        }
        setSubmitting(false);
        return;
      } else {
        dispatch(
          SetToast('your claim has been successfully raised', 'success'),
        );
        setSubmitting(false);
        props.navigation.goBack();
      }
    } catch (e) {
      console.log('first catch');
      setSubmitting(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      return;
    }
  };

  const goBack = () => {
    props.navigation.goBack();
  };
  return (
    <View style={{flex: 1, backgroundColor: AppStyles.body_bg_color_4}}>
      <AppHeader
        headerText={t('cards.dispute')}
        leftIcon={{icon: 'Back', action: goBack}}
        style={{backgroundColor: AppStyles.primary_color_2}}
      />
      <View>
        <View style={{paddingVertical: 20}}>
          <Text
            size={6}
            weight={'bold'}
            style={{
              color: AppStyles.base_color_5,
              marginLeft: 20,
              padding: 15,
            }}>
            {t('cards.selectedCard')}
          </Text>
          <View>
            {/*{console.log("_____________props.route.params.cardDetails_____________")}*/}
            {/*{console.log(props.route.params.cardDetails)}*/}
            {/*{console.log("_____________props.route.params.cardDetails_____________")}*/}
            <Cards_CreditCard2
              type={'VISA'}
              cardNum={
                props.route.params.cardDetails.cardDetailsList[0].cardDetails
                  .responseCardIdentifier.vPan
              }
              userName={
                props.route.params.cardDetails.cardDetailsList[0].cardDetails
                  .fullName
              }
              maskPan={
                props.route.params.cardDetails.cardDetailsList[0].cardDetails
                  .responseCardIdentifier.maskedPan
              }
              style={style.cards}
              key={0}
              // onDetailsPress={callAPI}
            />
            <Cards_Pockets
              cardInfo={props.route.params.cardDetails}
              cardStatus={
                props.route.params.cardDetails.cardDetailsList[0].cardDetails
                  .cardStatus
              }
              cardProdact={
                props.route.params.cardDetails.cardDetailsList[0].cardProduct
                  .productCode
              }
              cardType={
                props.route.params.cardDetails.cardDetailsList[0].cardDetails
                  .userData
              }
              accountDetailsList={
                props.route.params.cardDetails.accountDetailsList
              }
            />
          </View>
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
                {t('cards.messages.16')}
              </Text>
              <Text
                size={4}
                weight={'regular'}
                style={
                  {
                    // textAlign: "flex-start",
                  }
                }>
                {t('cards.messages.16')}
              </Text>
            </View>
            {/*<View style={{*/}
            {/*  flexDirection: "row",*/}
            {/*  justifyContent: "space-between",*/}
            {/*  alignItems: "center",*/}
            {/*  marginBottom: 10,*/}
            {/* paddingHorizontal: 10,*/}
            {/*}}>*/}
            {/*  /!*  <Text size={6} type={'label'}>Reason for cancellation</Text>*!/*/}

            {/*</View>*/}
            {/*{*/}
            {/*  switchList.limit &&*/}
            {/*  <Form initialValues={{}} onSubmit={()=>consloe.log('')}>*/}
            {/*    {({handleSubmit, isSubmitting}) => (*/}
            {/*      <FormBody handleKeyboard={false} backgroundColor={'transparent'}>*/}
            {/*        <Field name={'spendingLimit'} component={InputField} label={'Monthly spending limit'}*/}
            {/*               placeholder={'Please enter amount'} style={{marginBottom: 10, flex: 1}}/>*/}
            {/*        <Field name={'spendingLimit'} component={InputField} label={'Monthly spending limit'}*/}
            {/*               placeholder={'Please enter amount'} style={{marginBottom: 10, flex: 1}}/>*/}
            {/*        <Button label={'Confirm'} action={handleSubmit} style={'primary'}/>*/}
            {/*      </FormBody>*/}
            {/*    )*/}
            {/*    }*/}
            {/*  </Form>*/}
            {/*}*/}

            {/*<Button label={i18n.t("cards.cancelCard")} action={cancel}*/}
            {/*        shape={"round"}*/}
            {/*        type={"primary"}*/}
            {/*        style={{marginTop: 20, alignSelf: 'center',width: '100%',}}*/}
            {/*/>*/}
          </View>
          <Text
            size={6}
            weight={'bold'}
            style={{
              color: AppStyles.base_color_5,
              marginLeft: 20,
              paddingHorizontal: 15,
            }}>
            {t('cards.disputeTransaction')}
          </Text>
          <Form
            initialValues={{reasonForDispute: '', disputeDescription: ''}}
            onSubmit={onSubmit}>
            {({handleSubmit, submitting}) => (
              <FormBody handleKeyboard={false} backgroundColor={'transparent'}>
                <Field
                  name={'reasonForDispute'}
                  component={SelectInput}
                  options={Util.Constants.CLAIM_REASON}
                  label={t('cards.disputeReason')}
                  placeholder={t('cards.messages.11')}
                  style={{marginBottom: 10, flex: 1}}
                />
                <Field
                  name={'disputeDescription'}
                  component={InputField}
                  label={t('cards.disputedDescription')}
                  multiline={true}
                  numberOfLines={6}
                  maxLength={512}
                  placeholder={t('cards.messages.11')}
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
        </View>
      </View>
    </View>
  );
};
Card_Dispute.defaultProps = {
  InstitutionCode: '0001',
  action: 'create',
  Channel: 'Wallet',
};
