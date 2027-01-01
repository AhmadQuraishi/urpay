// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {useState} from 'react';
import {DeviceEventEmitter, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {Field} from 'formik';

import LabelValue from '../../components/LabelValue/labelValue';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import Text from '../../components/Text';
import InputField from '../../components/inputFields/TextInputField';
import Button from '../../components/ButtonV2';
import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import Switcher from '../../components/inputFields/Switcher';
import Card from '../../components/Card';
import {Loader} from '../../components/Loader';
import {RootReducer} from '../../../App';
import {PrivateRoutes} from '../../routes/RoutesList';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import {Amount} from '../../components/Amount';
import Icon from '../../components/Icons';
import {AppHeader} from '../../components/AppHeader';
import PageContainer from '../../components/PageContainer';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {LOGIN_STATUS, SetToast} from 'urpay/redux/redux.actions';
import {
  getLoginStatus,
  getUserAvailableBalance,
} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

export const SelaTopupCardEnterAmount = (props) => {
  const {AppStylesV2} = useTheme();
  const dispatch = useDispatch();
  const {t, i18n} = useTranslation();
  const navigation = props.navigation;
  const [saveDetails, setSaveDetails] = useState(false);
  const [isSavedCard, setIsSavedCard] = useState(true); // this value change based on QR sacn result
  const [activityName, setActivityName] = useState('');
  const [data, setData] = useState([
    {key: 1, label: 'line', value: '', bold: false},
    {
      key: 2,
      label: t('transfer.fee'),
      type: 'amount',
      value: 0,
      bold: false,
    },

    {
      key: 3,
      label: t('transfer.vat'),
      type: 'amount',
      value: 0,
      bold: false,
    },

    {
      key: 4,
      label: t('transfer.totalAmt'),
      type: 'amount',
      value: Util.Functions.MoneyFormat(0),
      bold: true,
    },
  ]);
  const [data2, setData2] = useState([]);
  const [totalAmount, setTotalAmount] = useState({
    currency: 'SAR',
    value: 0,
  });
  const [topUpAmount, setTopUpAmount] = useState({
    currency: 'SAR',
    value: 0,
  });
  const [balance, setBalance] = useState(props.route.params?.item?.balance);
  const [validateResult, setValidateResult] = useState({});
  const [activitiesList, setActivitiesList] = useState([]);
  const [saved, setSaved] = useState('');
  const [submitting, setSubmitting] = React.useState(true);
  const [validateSubmitted, setValidateSubmitted] = React.useState(false);

  const availableBalance = useSelector(getUserAvailableBalance);
  const loginStatus = useSelector(getLoginStatus);

  const guid = React.useRef(props.route.params.item).current.selaQRGuid; // props.dataRef.current.selaQRGuid;
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const initialValues = {amount: 0, saved: 'false', activityName: ''};
  const modalRef = React.useRef();
  const goToList = props.route.params?.item?.goToList;

  React.useEffect(() => {
    getQrDetails();
    checkIfActivitySaved();
  }, []);

  const getQrDetails = async () => {
    try {
      setSubmitting(true);
      const response = await API.API_Calls.Sela.getSelaQRDetails({
        qr_guid: guid,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setSubmitting(false);
        return;
      }
      setBalance(response.balance);
      setSubmitting(false);
    } catch (e) {
      setSubmitting(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const getActivitiesList = async () => {
    try {
      setSubmitting(true);
      const response = await API.API_Calls.Sela.getSelaQRList({
        limit: 20,
        offset: 0,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setSubmitting(false);
        return;
      }
      setActivitiesList(response.selaQRResourceList);
      checkIfActivitySaved(response.selaQRResourceList);
      setSubmitting(false);
    } catch (e) {
      setSubmitting(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const checkIfActivitySaved = async (list) => {
    try {
      setSubmitting(true);
      const getSelaQRListResponse = await API.API_Calls.Sela.getSelaQRList({
        limit: 1,
        offset: 0,
        selaQRGuid: guid,
      });
      if (getSelaQRListResponse.withError === true) {
        dispatch(
          SetToast(
            API.getErrorMessage(getSelaQRListResponse.errorCode),
            'danger'
          )
        );
        setSubmitting(false);
        // setEnableQRScanning(true);
        return;
      }
      setSubmitting(false);
      if (getSelaQRListResponse?.count === 1) {
        return;
      }

      setIsSavedCard(false);
    } catch (e) {
      setSubmitting(false);
      console.error(e);
    }
  };

  const validateTopUp = async (values, actions) => {
    setValidateSubmitted(true);
    const {UserWallets} = RootReducer.getState();
    try {
      const response = await API.API_Calls.Sela.validateWalletToSelaTransfer({
        selaQRGuid: guid,
        sourceWalletNumber: UserWallets?.[0].id,
        amount: {currency: 'SAR', value: Number(values.amount)},
        transactionRequestType: 'COUT_SELA',
      });
      setValidateSubmitted(false);
      if (response.withError === true) {
        setValidateSubmitted(false);
        return dispatch(
          SetToast(API.getErrorMessage(response.errorCode), 'danger')
        );
      }
      modalRef.current.open();
      setValidateResult(response);
      setTotalAmount(
        response.body.fee.feeAmount.value +
          response.body.fee.vatAmount.value +
          Number(values.amount)
      );
      setTopUpAmount({
        currency: 'SAR',
        value: Number(values.amount),
      });
      setData([
        {key: 1, label: 'line', value: '', bold: false},
        {
          key: 2,
          label: t('transfer.fee'),
          type: 'amount',
          value: response.body.fee.feeAmount.value
            ? response.body.fee.feeAmount.value
            : 0,
          bold: false,
        },

        {
          key: 3,
          label: t('transfer.vat'),
          type: 'amount',
          value: response.body.fee.vatAmount.value
            ? response.body.fee.vatAmount.value
            : 0,
          bold: false,
        },

        {
          key: 4,
          label: t('transfer.totalAmt'),
          type: 'amount',
          value: Util.Functions.MoneyFormat(
            response.body.fee.feeAmount.value +
              response.body.fee.vatAmount.value +
              Number(values.amount)
          ),
          bold: true,
        },
      ]);
      setValidateSubmitted(false);
    } catch (e) {
      setSubmitting(false);
      return dispatch(SetToast(API.getErrorMessage(e), 'danger'));
    }
  };

  const goToSuccess = (value, saved, transactionReferenceId) => {
    modalRef.current.close();
    navigation.navigate(PrivateRoutes.DASHBOARD.SELA_TOPUP_RESULT, {
      amount: value,
      goToList: saveDetails || goToList || isSavedCard || saved == 'true',
      publicRoute: props.route.params?.publicRoute | false,
      transactionReferenceId: transactionReferenceId,
    });
  };

  const onFormSubmit = async (values, resetForm) => {
    setActivityName(values.activityName);
    setTopUpAmount({currency: 'SAR', value: Number(values.amount)});
    setSaved(values.saved);
    //setTotalAmount(values.amount);
    if (values.amount > availableBalance) {
      Util.Functions.Alert(
        t('general.insufficient'),
        t('general.messages.32', {
          amt1: Util.Functions.MoneyFormat(values.amount - availableBalance),
        }),
        'selaTransfer',
        t('general.yes'),
        t('general.cancel'),
        (id, isSuccess) => {
          if (isSuccess === true) {
            DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.TOPUP_OPTIONS);
          }
        }
      );
      return;
    }
    await validateTopUp(values);
  };

  const saveSelaCard = async () => {
    setSubmitting(true);
    try {
      if (saved == 'true') {
        const response = await API.API_Calls.Sela.addSelaQR({
          selaQRAlias: activityName,
          selaQRGuid: guid,
        });
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          setSubmitting(false);
          return;
        }
      }
      await executeTransfer(topUpAmount, saved);
    } catch (e) {
      setSubmitting(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const executeTransfer = async (topUpAmount, saved) => {
    const {UserWallets} = RootReducer.getState();
    try {
      const response = await API.API_Calls.Sela.executeWalletToSelaTransfer({
        amount: topUpAmount,
        selaQRGuid: guid,
        sourceWalletNumber: UserWallets?.[0]?.id,
        transactionRequestType: 'COUT_SELA',
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setSubmitting(false);
        return;
      }
      setSubmitting(false);
      goToSuccess(topUpAmount.value, saved, response.transactionReferenceId);
    } catch (e) {
      setSubmitting(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const goBack = () => {
    if (
      loginStatus !== LOGIN_STATUS.USER_LOGGED_IN &&
      navigation?.canGoBack()
    ) {
      navigation.goBack();
      return;
    }
    if (goToList) {
      navigation.navigate(PrivateRoutes.DASHBOARD.SELA_CARD_LIST);
    } else {
      navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
    }
  };
  return (
    <PageContainer
      {...getTestId('PageContainer.218b2b87-6f4e-40fc-88b6-209a93ac5f6a')}
      withPadding={false}>
      <AppHeader
        withCurve={true}
        leftIcon={{icon: 'Back', action: goBack}}
        icon={'ArrowUpWithLine'}
        showHeaderTextAsTitle={true}
        headerText={t('sela.topUp')}
      />
      <View
        {...getTestId('View.730c991b-7abc-4b83-b3f7-ba831dc91460')}
        style={{
          marginTop: 20,
          paddingHorizontal: AppStylesV2.page_padding,
        }}>
        <Form
          {...getTestId('Form.9c0b1ce6-6408-4e66-9445-72565c8cd8b6')}
          enableReinitialize={true}
          initialValues={initialValues}
          validateSchema={Util.FormValidations.selaTopUp}
          onSubmit={(values, {resetForm}) => onFormSubmit(values, resetForm)}>
          {({
            handleSubmit,
            isSubmitting,
            setFieldValue,
            handleChange,
            values,
            resetForm,
            dirty,
          }) => (
            <FormBody
              {...getTestId('FormBody.f29378da-c96b-4b2a-8dce-6c533adec90d')}
              handleKeyboard={false}
              backgroundColor={'transparent'}
              containerStyle={{paddingHorizontal: 0}}>
              <View {...getTestId('View.c75cd1bf-495b-401e-8e1e-aee79ca56c8d')}>
                <Card>
                  <PageSpace />
                  <LabelValue
                    data={[
                      {
                        key: 1,
                        label: t('sela.messages.2'),
                        value: Util.Functions.MoneyFormat(availableBalance),
                        type: 'amount',
                      },
                    ]}
                  />
                  <PageSpace
                    {...getTestId(
                      'PageSpace.5f6a6505-f15d-44bd-817f-057394bf71a2'
                    )}
                  />
                  <View
                    {...getTestId('View.a8f7d6cc-6af2-407e-a67c-86e8b0872a9f')}
                    style={{
                      borderBottomColor: AppStylesV2.border_default,
                      borderBottomWidth: 0.8,
                      paddingHorizontal: AppStylesV2.page_padding,
                    }}
                  />
                  <PageSpace
                    {...getTestId(
                      'PageSpace.3e906756-990e-40e2-9b46-664821860a8b'
                    )}
                  />
                  <LabelValue
                    data={[
                      {
                        key: guid,
                        label: t('sela.messages.1'),
                        value: Util.Functions.MoneyFormat(balance),
                        type: 'amount',
                      },
                    ]}
                  />
                  <PageSpace
                    {...getTestId(
                      'PageSpace.2ecea0b9-be7f-49c7-8de9-623320dd0ba2'
                    )}
                  />
                  <PageSpace
                    {...getTestId(
                      'PageSpace.040595f0-d43a-4c51-bbfc-0899748383bd'
                    )}
                  />
                  <Field
                    {...getTestId('Field.9983de17-171e-4c03-8f10-b515df7915d0')}
                    name={'amount'}
                    //placeholder={'Enter amount to topUp'}
                    label={t('sela.amount')}
                    type={'number'}
                    keyboardType={'decimal-pad'}
                    component={InputField}
                    validate={[
                      Util.FormValidations.mandatoryValidation,
                      Util.FormValidations.numberAmount,
                    ]}
                    fieldFormatter={Util.Functions.HandleChangingAmount}
                    style={{}}
                  />
                  <PageSpace
                    {...getTestId(
                      'PageSpace.79f9cca2-ad3b-44db-86b7-8f628aa0f7f2'
                    )}
                  />
                  {isSavedCard == false && (
                    <View
                      {...getTestId(
                        'View.8ba32018-b5ea-4faf-9f4c-7584efab7d30'
                      )}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}>
                      {/*<Switcher
                      name={'saved'}
                      value={saveDetails}
                      upperFunction={() => {
                        if (saveDetails) {
                          setSaveDetails(false);
                        } else {
                          setSaveDetails(true);
                        }
                        setFieldValue('saved', saveDetails);
                        //resetForm({values: {...values, saved: saveDetails}});
                      }}
                    />*/}
                      <Field
                        {...getTestId(
                          'Field.1cd47921-9e20-4b94-b722-994238818b0f'
                        )}
                        name={'saved'}
                        //placeholder={''}
                        type={'text'}
                        keyboardType={'default'}
                        label={'Save details for later'}
                        component={Switcher}
                      />
                      <Text
                        {...getTestId(
                          'Text.77317890-dce3-4291-8d7a-274e4f474358'
                        )}
                        size={5}>
                        {' '}
                        {t('sela.messages.3')}{' '}
                      </Text>
                    </View>
                  )}
                  {values.saved == 'true' && (
                    <Field
                      {...getTestId(
                        'Field.5d2fcc1a-a0f3-4edf-88cf-a9a3ef9c50a9'
                      )}
                      name={'activityName'}
                      component={InputField}
                      label={t('sela.name')}
                      style={{
                        marginBottom: 20,
                        paddingTop: AppStylesV2.page_padding,
                      }}
                    />
                  )}
                </Card>
                <PageSpace
                  {...getTestId(
                    'PageSpace.e425a653-a1c0-41c0-bab6-a244c23e279c'
                  )}
                />
                <Button
                  label={t('sela.pay')}
                  loading={isSubmitting}
                  action={handleSubmit}
                  disabled={submitting}
                />
              </View>
            </FormBody>
          )}
        </Form>
        <SliderModalV2
          {...getTestId('SliderModalV2.3743a328-f2f4-4ee4-9054-bc7e9add62b3')}
          ref={modalRef}
          //onClose={props.close}
          closeClickOutSide={true}
          avoidKeyboard={true}
          isFullPage={true}>
          <View
            {...getTestId('View.5b79f490-ef01-4575-b62e-5e87767d2b2d')}
            style={{flex: 1, paddingHorizontal: AppStylesV2.page_padding}}>
            <Card style={{minHeight: 380}}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  margin: 20,
                }}>
                <Text
                  {...getTestId('Text.f75815cd-549a-41bf-b234-eb271fa9bf08')}
                  weight={'light'}
                  size={6}
                  color={AppStylesV2.content_heading}>
                  {t('transfer.confirm') +
                    ' ' +
                    Util.Functions.MoneyFormat(totalAmount) +
                    ' ' +
                    t('general.sar')}
                </Text>
              </View>
              <LabelValue
                data={[
                  {
                    label: t('sela.service'),
                    value: t('sela.messages.7'),
                    bold: false,
                  },
                  {label: 'line', value: '', bold: false},
                ]}
                column={true}
              />
              <View
                {...getTestId('View.ce17630a-05f7-478c-b12a-90eb46227572')}
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <View
                  {...getTestId('View.68b0c8ba-dd96-4153-973c-8e070817dcd2')}>
                  <Text
                    {...getTestId('Text.07b74f5d-44ef-4b28-ac83-1f7e8157579c')}
                    weight={'regular'}
                    size={5}
                    color={AppStylesV2.content_paragraph}>
                    {t('transfer.from')}
                  </Text>
                  <Text
                    {...getTestId('Text.71228365-105c-4b49-acdc-97b6351d7799')}
                    weight={'light'}
                    color={AppStylesV2.content_heading}
                    size={5}>
                    {t('transfer.account')}
                  </Text>
                  <Amount
                    {...getTestId(
                      'Amount.22751d44-a9e4-463a-8605-7b1c61c52422'
                    )}
                    amount={availableBalance}
                    amountSize={5}
                    currencyStyle={{color: AppStylesV2.content_paragraph}}
                    currency={t('general.sar')}
                    currencySize={1}
                    isNumberBold={false}
                  />
                </View>
                <Icon
                  {...getTestId('Icon.6b92d129-950d-4139-b7aa-1cb33c290cdc')}
                  name={'URPay'}
                  width={50}
                  height={50}
                  fill={AppStylesV2.primary}
                />
              </View>
              <LabelValue data={data} />
            </Card>
            <Button
              style={{marginTop: 30}}
              label={t('sela.confirm')}
              disabled={submitting}
              action={saveSelaCard}
              type={'primary'}
            />
          </View>
        </SliderModalV2>
        {(submitting || validateSubmitted) && (
          <Loader
            {...getTestId('Loader.49a8edeb-86b6-4b72-a3b0-bcccf78d4146')}
            visible={true}
          />
        )}
      </View>
    </PageContainer>
  );
};
