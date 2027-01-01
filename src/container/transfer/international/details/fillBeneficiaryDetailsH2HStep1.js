// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import _ from 'lodash';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {Loader} from '../../../../components/Loader';
import Button from '../../../../components/ButtonV2';
import {Field, useFormikContext} from 'formik';
import {Form} from '../../../../components/Form';
import FormBody from '../../../../components/FormBody';
import {ScrollView, View} from 'react-native';
import {AppHeader} from '../../../../components/AppHeaderV2';
import PageContainer from '../../../../components/PageContainer';
import API from '../../../../api';
import {Util} from 'urpay/utils';
import {useNavigation} from '@react-navigation/native';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import styles from '../../style';
import {SelectInput} from '../../../../components/InputFieldsV2/SelectInput';
import Text from '../../../../components/TextV2';
import {SetToast} from 'urpay/redux/redux.actions';
import i18n from 'i18next';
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

export const FillBeneficiaryDetailsH2HStep1 = (props: Props): * => {
  const {AppStylesV2} = useTheme();
  const style = useStyle(styles);

  const dispatch = useDispatch();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const [loading, setLoading] = React.useState(false);
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const beneficiaryDetails = multiStepContext.beneficiaryDetails;
  const [optionsLists, setOptionsLists] = React.useState({
    banksList: [],
    nationalitiesList: [],
  });
  React.useEffect(() => {
    getData().then();
  }, []);

  const getData = async () => {
    const includeThirdParty =
      multiStepContext.values.deliveryOption ===
      Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT.BANK_DEPOSIT;
    try {
      setLoading(true);
      const [banksResponse, currencyMappingResponse] = await Promise.all(
        [
          API.API_Calls.ManageMTO.getBanksList({
            countryISOCode: beneficiaryDetails.countryCode,
            mtoType: 'H2H',
            'include-third-party': includeThirdParty,
          }),
          API.API_Calls.Beneficiaries.getCurrencyMapping({
            isoCode: beneficiaryDetails.receiverCurrency,
            mtoType: 'H2H',
          }),
        ].map((p) => p.catch((e) => e))
      );
      if (
        banksResponse.withError === true ||
        currencyMappingResponse.withError === true
      ) {
        dispatch(
          SetToast(
            API.getErrorMessage(
              banksResponse.errorCode || currencyMappingResponse.errorCode
            ),
            'danger'
          )
        );
        setLoading(false);
        return;
      }
      let banksList = banksResponse.body.banks.map((x) => ({
        swiftCode: x.bankCode,
        bankCode: x.bankId,
        bankName: x.bankNameEn,
        label: i18n.language === 'ar' ? x.bankNameAr : x.bankNameEn,
        value: x.bankCode,
      }));
      const nationalitiesResponse = Util.Functions.getStrapiList('0010');
      let nationalities = nationalitiesResponse.map((x) => {
        return {
          label: x.name_en,
          value: x.val5,
        };
      });

      setOptionsLists({
        banksList: banksList,
        nationalitiesList: nationalities,
        currencyMapping: currencyMappingResponse.body,
      });
      setLoading(false);
    } catch (e) {
      setLoading(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const onSubmit = (values) => {
    let bank = _.find(optionsLists.banksList, {
      swiftCode: values.bankCode,
    });

    multiStepContext.setFormValues({
      ...values,
      bank,
    });

    if (multiStepContext.values.deliveryOption === 'WILL_CALL') {
      props.onSubmit({...values, bank}, setLoading);
    } else {
      multiStepContext.setActiveStep(1);
    }
  };

  const validateFields = (type, value) => {
    let error = '';
    let reg = '';
    if (!value || value === '') {
      error = t('general.messages.1');
      return error;
    }
    switch (type) {
      case 'mandatory':
        if (!value) {
          error = t('general.messages.1');
        }
        break;
      case 'accountHolderName':
        reg = new RegExp('^([A-Za-z ]){1,104}$');
        if (reg.test(value) === false) {
          error = t('general.messages.fullNameValidation');
        }
        break;
      case 'nickName':
        reg = new RegExp(`^[0-9a-zA-Z_ ء-ي]{0,50}$`);
        if (reg.test(value) === false) {
          error = t('beneficiaries.messages.enterValidNickname');
        }
        break;
      case 'mobile':
        reg = new RegExp(/^(\+?[0-9]{6,14})$/);
        if (reg.test(value) === false) {
          error = t('general.messages.14');
        }
        break;
      case 'IBAN':
        reg = new RegExp(/^([a-zA-Z0-9]{1,35})$/);
        if (reg.test(value) === false) {
          error = t('beneficiaries.messages.ibanAccountNum');
        }
        break;
      default:
        return error;
    }
    return error;
  };

  return (
    <View
      {...getTestId('View.911db112-7322-41c5-b444-d57917f4c97c')}
      style={{
        height: '100%',
        backgroundColor: AppStylesV2.background_default,
      }}>
      <AppHeader
        bgColor={AppStylesV2.background_default}
        statusBarStyle={'dark-content'}
        headerText={t('IntTransfer.TransferDet.Header2')}
        rightIcon={[
          {
            icon: 'Cancel',
            fill: AppStylesV2.primary,
            action: navigation.goBack,
          },
        ]}
      />
      <PageContainer
        {...getTestId('PageContainer.4c829cfd-1186-4151-91a6-d033a242f892')}
        bgColor={AppStylesV2.background_default}
        withPadding={false}
        withScroll={false}
        withBottomPadding={false}
        style={{paddingVertical: 15}}>
        <Form
          {...getTestId('Form.21a43e65-23d1-4ff4-a473-70d79bb4aeae')}
          enableReinitialize={false}
          initialValues={{
            bankCode: '',
            nationality: '',
            //mobile: '',
            beneficiaryID: '',
            beneficiaryIDType: '',
            //beneficiaryAccountIdentifierType: '',
            //beneficiaryAccountIdentifier: '',
          }}
          onSubmit={onSubmit}
          style={{marginHorizontal: AppStylesV2.page_padding}}>
          {({handleSubmit, isSubmitting, values}) => {
            return (
              <FormBody
                {...getTestId('FormBody.0fadc206-13b5-4542-880f-b9c2d1ab28f7')}
                withScroll={true}
                handleKeyboard={true}
                backgroundColor={'transparent'}
                withBottomPadding={false}
                containerStyle={{
                  height: '100%',
                  justifyContent: 'space-between',
                }}>
                <Text
                  {...getTestId('Text.d0f49b77-cbca-4300-b241-0f2f83247da2')}
                  size={20}>
                  {t('IntTransfer.TransferDet.Section2')}
                </Text>
                <ScrollView
                  {...getTestId(
                    'ScrollView.61d34e50-110d-40ca-84b1-970475f11d37'
                  )}>
                  <Field
                    {...getTestId('Field.1bdb557d-35d8-47e1-bea9-ae70e7e91ca1')}
                    name={'bankCode'}
                    validate={validateFields.bind(this, 'mandatory')}
                    label={t('beneficiaries.bank')}
                    placeholder={t('beneficiaries.pleaseSelect')}
                    type={'searchable'}
                    style={style.fieldStyle}
                    disabled={optionsLists.banksList === []}
                    component={SelectInput}
                    options={optionsLists.banksList || []}
                  />
                </ScrollView>
                <View
                  {...getTestId('View.dc089804-8bd4-488b-8d5a-8601979b1642')}
                  style={{paddingBottom: 20}}>
                  <Button
                    label={
                      multiStepContext.values.deliveryOption === 'WILL_CALL'
                        ? t('general.save')
                        : t('General.Next')
                    }
                    action={handleSubmit}
                    loading={isSubmitting}
                    disabled={isSubmitting || !values.bankCode}
                  />
                </View>
              </FormBody>
            );
          }}
        </Form>
      </PageContainer>
      <Loader
        {...getTestId('Loader.97ac5386-03d8-4885-9549-de30e2aedda0')}
        visible={loading}
      />
    </View>
  );
};

const FormCalculation = (props) => {
  const currentSelectedCurrency = React.useRef(null);
  const currentSelectedBank = React.useRef(null);
  const context = useFormikContext();

  React.useEffect(() => {
    if (
      context.values.bankCode &&
      context.values.bankCode !== currentSelectedBank.current
    ) {
      currentSelectedBank.current = context.values.bankCode;
      if (
        currentSelectedCurrency.current !== '' &&
        currentSelectedBank.current !== ''
      ) {
        props.getDataRelatedToBank(context.values.bankCode);
      }
    }
  }, [context.values.bankCode]);

  return null;
};
