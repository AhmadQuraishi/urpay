// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {useState} from 'react';
import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import Card from '../../components/Card';
import Button from '../../components/ButtonV2';
import {Form} from '../../components/Form';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTranslation} from 'react-i18next';
import {Field} from 'formik';
import InputField from '../../components/inputFields/TextInputField';
import {useDispatch} from 'react-redux';
import {View} from 'react-native';
import LabelValue from '../../components/LabelValue/labelValue';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {Dashboard_HeaderText} from '../dashboard/headerText';
import {Loader} from '../../components/Loader';
import {PrivateRoutes} from '../../routes/RoutesList';
import {Util} from 'urpay/utils';
import FormBody from '../../components/FormBody';

export const SelaAddNewSelaCard = (props) => {
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const navigation = props.navigation;
  const qrGuid = props.route.params?.item.selaQRGuid;
  const [balance, setBalance] = useState(null);
  const isEdit = props.route.params?.item.isEdit;
  const getActivitiesList = props.route.params?.item.getActivitiesList;
  const [submitting, setSubmitting] = React.useState(true);
  const initialValues = {
    selaQRAlias: isEdit ? props.route.params?.item.selaQRAlias : '',
  };

  React.useEffect(() => {
    getQrDetails();
  }, []);

  const getQrDetails = async () => {
    try {
      const response = await API.API_Calls.Sela.getSelaQRDetails({
        qr_guid: qrGuid,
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

  const navigateToList = () => {
    if (props?.child === true) {
      return props.onSubmit();
    }
    navigation.navigate(PrivateRoutes.DASHBOARD.SELA_CARD_LIST);
  };

  const saveSela = async (values) => {
    if (isEdit) {
      try {
        const response = await API.API_Calls.Sela.updateSelaQR({
          selaQRAlias: values.selaQRAlias, //props.item.selaQRGuid,,
          selaQRGuid: qrGuid,
        });
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          setSubmitting(false);
          return;
        }
        navigateToList();
      } catch (e) {
        setSubmitting(false);
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    } else {
      try {
        const response = await API.API_Calls.Sela.addSelaQR({
          selaQRAlias: values.selaQRAlias,
          selaQRGuid: qrGuid,
        });
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
        navigateToList();
      } catch (e) {
        setSubmitting(false);
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    }
  };

  const goBack = () => {
    navigation.navigate(PrivateRoutes.DASHBOARD.SELA_CARD_LIST);
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.d85321db-3819-43c3-b941-acdb570b0f8d')}
      withPadding={false}>
      <AppHeader
        withCurve={true}
        leftIcon={{icon: 'Back', action: goBack}}
        icon={'ArrowUpWithLine'}
        showHeaderTextAsTitle={true}
        headerText={
          isEdit ? t('sela.editActivityCard') : t('sela.linkActivityCard')
        }
      />
      <PageContainer
        {...getTestId('PageContainer.7cf14462-dfbf-46ba-a04d-f9e8629866db')}
        withPadding={true}
        withScroll={true}>
        <View {...getTestId('View.cee3a0b7-aba7-489d-9ef5-ac84ff83c0a1')}>
          <Form
            {...getTestId('Form.a0c43bda-cc18-49cc-8e3b-b80f0f119d05')}
            enableReinitialize={true}
            initialValues={initialValues}
            validateSchema={Util.FormValidations.selaLinkActivity}
            onSubmit={saveSela}>
            {({
              handleSubmit,
              isSubmitting,
              setFieldValue,
              handleChange,
              values,
              dirty,
            }) => (
              <FormBody
                {...getTestId('FormBody.48821bfa-e3a4-446d-b218-24b6391266e7')}
                handleKeyboard={false}
                backgroundColor={'transparent'}
                containerStyle={{paddingHorizontal: 0}}>
                <View
                  {...getTestId('View.e034fa4b-d750-46d7-b97d-942467e0676d')}>
                  <PageSpace
                    {...getTestId(
                      'PageSpace.a87b1c5d-cd33-4799-8cb7-80a0eec39c42'
                    )}
                  />
                  <Card>
                    <Dashboard_HeaderText
                      title={t('sela.cardDetails')}
                      titleSize={5}
                      titleWeight={'bold'}
                    />
                    <PageSpace
                      {...getTestId(
                        'PageSpace.05159467-8e1d-4ecb-a557-97604a73e7e8'
                      )}
                    />
                    <LabelValue
                      data={[
                        {
                          label: t('sela.merchant'),
                          value: t('sela.riyadhSeason'),
                        },
                      ]}
                    />
                    <PageSpace
                      {...getTestId(
                        'PageSpace.07f0835e-f573-4b37-9ad8-7b0a4164d195'
                      )}
                    />
                    <LabelValue
                      data={[
                        {
                          label: t('sela.cardNumber'),
                          value: isEdit
                            ? props.route.params?.item.selaQRGuid
                            : qrGuid, //props.dataRef.current.selaQRGuid,
                        },
                      ]}
                    />
                    <PageSpace
                      {...getTestId(
                        'PageSpace.645d09d4-86a5-480f-a47d-13c03a3ca1c4'
                      )}
                    />
                    <LabelValue
                      data={[
                        {
                          label: t('sela.messages.1'),
                          value: Util.Functions.MoneyFormat(balance),
                          type: 'amount',
                        },
                      ]}
                    />
                    <PageSpace
                      {...getTestId(
                        'PageSpace.f6625d07-e707-42c0-88d4-fa0d71daf580'
                      )}
                    />
                    <Field
                      {...getTestId(
                        'Field.f4c962af-d340-4e55-9ec2-8f560e068641'
                      )}
                      name={'selaQRAlias'}
                      label={t('sela.name')}
                      component={InputField}
                      disabled={isSubmitting}
                    />
                  </Card>
                  <PageSpace
                    {...getTestId(
                      'PageSpace.34374c3a-d004-478d-9be1-c84597793171'
                    )}
                  />
                  <Button
                    label={t('sela.save')}
                    loading={isSubmitting}
                    action={handleSubmit}
                  />
                </View>
              </FormBody>
            )}
          </Form>
          {submitting && (
            <Loader
              {...getTestId('Loader.9f88db37-bff4-4a58-93a9-40c7cf8ac6a0')}
              visible={true}
            />
          )}
        </View>
      </PageContainer>
    </PageContainer>
  );
};
