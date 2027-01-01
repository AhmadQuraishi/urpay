// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {Loader} from '../../../../components/Loader';
import Button from '../../../../components/ButtonV2';
import {Field} from 'formik';
import {Form} from '../../../../components/Form';
import FormBody from '../../../../components/FormBody';
import {ScrollView, View} from 'react-native';
import API from '../../../../api';
import {Util} from 'urpay/utils';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import InputField from '../../../../components/InputFieldsV2/textInput';
import {SelectInput} from '../../../../components/InputFieldsV2/SelectInput';
import PageContainer from '../../../../components/PageContainer';
import styles from '../../style';
import {AppHeader} from '../../../../components/AppHeaderV2';
import {useNavigation} from '@react-navigation/native';
import Text from '../../../../components/TextV2';
import {PageSpace} from '../../../../components/PageSpace/pageSpace';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {
  route: {
    params: {
      beneficiaryDetails: {},
      firstTime?: boolean,
      onSuccess: () => {},
    },
  },
};

export const FillBeneficiaryDetailsH2HStep2 = (props: Props): * => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  const dispatch = useDispatch();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [loading, setLoading] = React.useState(false);
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const [requiredFields, setRequiredFields] = React.useState([]);
  const beneficiaryDetails = multiStepContext.beneficiaryDetails;

  React.useEffect(() => {
    if (multiStepContext.values.deliveryOption === 'BANK_DEPOSIT') {
      getH2HDynamicFields().then();
    }
  }, []);

  const getH2HDynamicFields = async () => {
    setLoading(true);
    try {
      const response = await API.API_Calls.Beneficiaries.getH2HRequiredFields({
        bankId:
          multiStepContext.values.bank.bankCode !== 'OTHER'
            ? multiStepContext.values.bank.bankCode
            : null,
        mtoType: 'H2H',
        country: beneficiaryDetails.countryCode,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      }
      setRequiredFields(response.body);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    setLoading(false);
  };

  const validateFields = (validation, value) => {
    let error = '';
    let reg = new RegExp(validation.fieldValidation);
    if (!value || value === '') {
      error = t('general.messages.1');
      return error;
    }
    if (value.length < validation.minLength || reg.test(value) === false) {
      error = t('general.messages.validValue');
      return error;
    }
    return error;
  };

  return (
    <View
      {...getTestId('View.f2adc050-e00a-44e4-86d8-aa96413723d7')}
      style={{
        height: '100%',
        backgroundColor: AppStylesV2.background_default,
      }}>
      <AppHeader
        bgColor={AppStylesV2.background_default}
        statusBarStyle={'dark-content'}
        headerText={t('IntTransfer.TransferDet.Header2')}
        leftIcon={{
          icon: 'ArrowLeft',
          action: () => {
            multiStepContext.setActiveStep(0);
          },
        }}
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: navigation.goBack,
          },
        ]}
      />
      <PageContainer
        {...getTestId('PageContainer.6f517d38-4717-46d2-b9aa-ef928638f9b1')}
        bgColor={AppStylesV2.background_default}
        withPadding={false}
        withScroll={false}
        withBottomPadding={false}
        style={{paddingVertical: 15}}>
        <Form
          {...getTestId('Form.0f1c2a25-5074-46d5-a229-10358f6735b6')}
          enableReinitialize={false}
          initialValues={{}}
          onSubmit={(values) =>
            props?.onSubmit({...values, ...multiStepContext.values}, setLoading)
          }
          style={{marginHorizontal: AppStylesV2.page_padding}}>
          {({handleSubmit, isSubmitting, values}) => {
            return (
              <FormBody
                {...getTestId('FormBody.eddc9889-04b5-4183-ad61-5e206985e8ee')}
                withScroll={true}
                handleKeyboard={true}
                backgroundColor={'transparent'}
                withBottomPadding={false}
                containerStyle={{
                  height: '100%',
                  justifyContent: 'space-between',
                }}>
                <Text
                  {...getTestId('Text.de32ed09-bca3-45f8-b314-e3ae326e85fd')}
                  size={20}>
                  {t('IntTransfer.TransferDet.Section2')}
                </Text>
                <PageSpace
                  {...getTestId(
                    'PageSpace.35ba71ae-a99c-4025-be75-31ae301f896f'
                  )}
                />
                <ScrollView
                  {...getTestId(
                    'ScrollView.8f2b53e0-3031-4d26-a49b-8a74d9a37b5d'
                  )}
                  style={{marginBottom: 30}}>
                  {multiStepContext.values.deliveryOption === 'BANK_DEPOSIT' &&
                    requiredFields?.map((x, index) => {
                      if (x['fieldDataType'] === 'LIST') {
                        return (
                          <Field
                            {...getTestId(
                              'Field.7ed1b53c-578a-429c-b1c0-fdb7ebd1b122'
                            )}
                            key={`${x['fieldName']}_${index}`}
                            name={x['fieldName']}
                            validate={validateFields.bind(this, {
                              type: 'mandatory',
                              isLOV: true,
                            })}
                            label={
                              Util.Constants.H2H_DYNAMIC_FIELDS[x['fieldName']]
                                ?.label
                            }
                            placeholder={t('general.pleaseSelect')}
                            style={style.fieldStyle}
                            keyboardType={'default'}
                            component={SelectInput}
                            type={'searchable'}
                            options={x['allowableValues']}
                          />
                        );
                      } else {
                        return (
                          <Field
                            {...getTestId(
                              'Field.da213ed6-78fd-496a-bc3c-b090f2e0ad8b'
                            )}
                            key={`${x['fieldName']}_${index}`}
                            name={x['fieldName']}
                            validate={validateFields.bind(this, {
                              type: 'mandatory',
                              minLength: Number(x['fieldMinSize']),
                              fieldValidation: x['fieldValidation'],
                              isLOV: false,
                            })}
                            label={
                              Util.Constants.H2H_DYNAMIC_FIELDS[x['fieldName']]
                                ?.label
                            }
                            placeholder={t('beneficiaries.pleaseEnter')}
                            style={style.fieldStyle}
                            component={InputField}
                            maxLength={Number(x['fieldMaxSize'])}
                          />
                        );
                      }
                    })}
                </ScrollView>
                <View
                  {...getTestId('View.ca89ec0c-a5de-4e18-a67f-a8560ba688fa')}
                  style={{paddingBottom: 20}}>
                  <Button
                    label={t('general.save')}
                    action={handleSubmit}
                    loading={isSubmitting}
                    disabled={isSubmitting}
                  />
                </View>
              </FormBody>
            );
          }}
        </Form>
      </PageContainer>
      <Loader
        {...getTestId('Loader.7c1741e7-0ee2-462c-a4b2-6b6122fb313b')}
        visible={loading}
      />
    </View>
  );
};
