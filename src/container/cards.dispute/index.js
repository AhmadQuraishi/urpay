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
    if (
      props.route.params.transactionType ===
      ('PAY_CARD_ECOM_CLEARANCE' || 'PAY_CARD_ECOM')
    ) {
      result = Util.Constants.CLAIM_REASON.filter(
        (reason) => reason.value !== '81',
      );
    } else if (props.route.params.transactionType === 'PAY_CARD_POS') {
      result = Util.Constants.CLAIM_REASON.filter(
        (reason) => reason.value !== '83',
      );
    } else {
      result = Util.Constants.CLAIM_REASON.filter(
        (reason) => reason.value !== '83' && reason.value !== '81',
      );
    }
    setOptions(result);
  }, []);
  const cancel = () => {};

  const onSubmit = async (values: {
    reasonForDispute: string,
    disputeDescription: string,
  }) => {
    setSubmitting(true);
    let claimType;
    if (
      values.reasonForDispute === '28' ||
      '29' ||
      '30' ||
      '32' ||
      '33' ||
      '34'
    ) {
      claimType = '15';
    } else {
      claimType = '14';
    }
    try {
      console.log(
        'props.route.params.cardDetails.cardDetailsList[0].cardDetails.responseCardIdentifier.vPan',
      );
      console.log(props.route.params.vpan);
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
          console.log('WE REACHED AFTER TH API BUT WITH AN ERROR');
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
          <View
            style={{
              padding: 15,
            }}>
            <View
              style={{
                borderRadius: 5,
                backgroundColor: `rgba(${Util.Functions.HexToRgb(
                  AppStyles.supporting_color_3,
                )},0.2)`,
                paddingVertical: 10,
                paddingHorizontal: 10,
                marginBottom: 20,
                alignItems: 'center',
              }}>
              <Text size={4} weight={'regular'}>
                {t('cards.messages.16')}
              </Text>
              <Text size={4} weight={'regular'}>
                {t('cards.messages.16')}
              </Text>
            </View>
          </View>
          {/*<Text*/}
          {/*  size={6}*/}
          {/*  weight={'bold'}*/}
          {/*  style={{*/}
          {/*    color: AppStyles.base_color_5,*/}
          {/*    marginLeft: 20,*/}
          {/*    paddingHorizontal: 15,*/}
          {/*  }}>*/}
          {/*  {t('cards.disputeTransaction')}*/}
          {/*</Text>*/}
          <Form
            initialValues={{reasonForDispute: '', disputeDescription: ''}}
            onSubmit={onSubmit}
            validateSchema={Util.FormValidations.dispute}>
            {({handleSubmit, submitting}) => (
              <FormBody handleKeyboard={false} backgroundColor={'transparent'}>
                {options ? (
                  <Field
                    name={'reasonForDispute'}
                    component={SelectInput}
                    options={options}
                    label={t('cards.disputeReason')}
                    placeholder={t('cards.messages.11')}
                    style={{marginBottom: 10, flex: 1}}
                  />
                ) : null}
                <Field
                  // validate={}
                  name={'disputeDescription'}
                  component={InputField}
                  label={t('cards.disputedDescription')}
                  multiline={true}
                  numberOfLines={6}
                  maxLength={512}
                  placeholder={t('cards.messages.12')}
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
  Channel: 'WLT',
};
