// @flow

import getTestId from 'urpay/utils/getTestId';
import React, { useCallback, useRef, useState } from 'react';
import { I18nManager, Keyboard, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useNavigation, useRoute } from '@react-navigation/native';
import { AppHeader } from '../../../../components/AppHeaderV2';
import PageContainer from '../../../../components/PageContainer';
import Button from '../../../../components/ButtonV2';
import TextV2 from '../../../../components/TextV2';
import InputField from '../../../../components/InputFieldsV2/textInput';
import { Field, useFormikContext } from 'formik';
import { SelectInput } from '../../../../components/InputFieldsV2/SelectInput';
import style from '../../style';
import API from '../../../../api';
import Switcher from '../../../../components/inputFields/Switcher';
import { DatePicker } from '../../../../components/inputFields/DatePicker';
import { Form } from '../../../../components/Form';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useDispatch, useSelector } from 'react-redux';
import { SetToast } from '../../../../redux/redux.actions/setToast';
import { ActivityIndicator } from '../../../../components/ActivityIndicator';
import _ from 'lodash';
import { Loader } from '../../../../components/Loader';
import { handleError } from 'src/util/errorHandler';
import { useTheme } from 'src/Theme/useTheme';
import { Util } from 'src/util';

const FillBeneficiaryDetailsMoneyGram = () => {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const route = useRoute();

  const country = route.params?.beneficiaryDetails?.countryCode;
  const currency = route.params?.beneficiaryDetails?.receiverCurrency;
  const deliveryOption = route.params?.beneficiaryDetails?.deliveryOption;

  const dispatch = useDispatch();
  const [loading, setLoading] = React.useState(false);
  const [loadingBranches, setLoadingBranches] = React.useState(false);
  const [listAgents, setListAgents] = useState([]);
  const [bankDetailsLists, setBankDetailsLists] = React.useState({
    banksList: null,
    citiesList: null,
    branchesList: null,
  });
  const [bankDetails, setBankDetails] = React.useState({
    selectedBank: null,
    selectedCity: null,
    selectedBranch: null,
  });

  const labels = (label) => {
    switch (label) {
      case 'Bank Name':
        return t('beneficiaries.bankName');
      case 'Bank Account Number':
        return t('beneficiaries.bankAccNum');
      case 'Purpose of Transaction':
        return t('beneficiaries.PurposeOfTrans');
      default:
        return label;
    }
  };

  const agentId = useRef();
  const [requiredDynamicFields, setRequiredDynamicFields] = React.useState();
  const [ifscField, setIfscField] = React.useState();
  const [renderBangladeshRoutingCode, setRenderBangladeshRoutingCode] =
    React.useState(false);
  const [ifscRoutingCode, setIfscRoutingCode] = React.useState(false);

  const callForDynamicFields = useCallback(
    async (agentIdParam: string, dynamicFieldsResponse: any) => {
      try {
        agentId.current = undefined;
        setRequiredDynamicFields(undefined);
        setIfscField(undefined);
        setRenderBangladeshRoutingCode(false);

        const response = dynamicFieldsResponse
          ? dynamicFieldsResponse
          : await API.API_Calls.MoneyGram.getMoneyGramBeneficiaryDynamicFields({
              deliveryOption: deliveryOption,
              receiveCountry: country,
              receiveCurrency: currency,
              receiveAgentID: agentIdParam,
            });

        if (response.withError === true) {
          handleError(response, dispatch, navigation);
          return;
        }
        agentId.current = agentIdParam;
        const listToSet = response.body?.map((field) => {
          return {
            name: field.xmlTag,
            visibility: field.visibility,
            mandatory:
              field.visibility ===
              API.CONSTANTS.MONEYGRAM_FIELDS_VISIBILITY.REQUIRED,
            label: field.fieldLabel,
            order: field.displayOrder,
            maxLength: field.fieldMax,
            minLength: field.fieldMin,
            fieldType: field.dataType,
            isLov: field.enumerated === true,
            validation: field.validationRegEx,
            placeholder: field.exampleFormat,
            lov:
              field.enumerated === true
                ? field.enumeratedValues.enumeratedValueInfo.map((val) => ({
                    label: labels(val.label),
                    value:
                      ['BANKNAME', 'RECEIVERPURPOSEOFFUNDSMTSS'].indexOf(
                        field.xmlTag
                      ) > -1
                        ? `${val.value}-${val.label}`
                        : val.value,
                  }))
                : null,
          };
        });
        const requiredDynamicFieldsScoped = _.filter(listToSet, {
          mandatory: true,
        });
        const dynamicFieldsLabels = {};
        for (let x = 0; x < requiredDynamicFieldsScoped.length; x++) {
          dynamicFieldsLabels[requiredDynamicFieldsScoped[x].name] =
            requiredDynamicFieldsScoped[x].label;
        }

        const hasReceiveBankIdentifier = requiredDynamicFieldsScoped.some(
          function (el) {
            return el.name === 'RECEIVERBANKIDENTIFIER';
          }
        );

        const renderBangladeshRoutingCodeInternal =
          hasReceiveBankIdentifier && country === 'BGD';

        const ifscBankCodeRequired =
          hasReceiveBankIdentifier && country === 'IND';

        if (ifscBankCodeRequired) {
          setRequiredDynamicFields(
            requiredDynamicFieldsScoped.filter(
              (el) => el.name !== 'RECEIVERBANKIDENTIFIER'
            )
          );
          setIfscField(
            requiredDynamicFieldsScoped.filter(
              (el) => el.name === 'RECEIVERBANKIDENTIFIER'
            )
          );
        } else {
          setRequiredDynamicFields(requiredDynamicFieldsScoped);
        }

        setRenderBangladeshRoutingCode(renderBangladeshRoutingCodeInternal);
        setIfscRoutingCode(ifscBankCodeRequired);

        if (renderBangladeshRoutingCodeInternal || ifscBankCodeRequired) {
          await getBanksList();
        }
      } catch (e) {
        handleError(e, dispatch, navigation);
      }
    },
    []
  );

  React.useEffect(() => {
    setTimeout(async () => {
      let timer = null; // keep reference
      setLoading(true);
      try {
        if (route.params?.agentId && route.params?.dynamicFields) {
          await callForDynamicFields(
            route.params?.agentId,
            route.params?.dynamicFields
          );
        } else {
          const responseAgent =
            await API.API_Calls.MoneyGram.getMoneyGramAgentId({
              countryIso3Code: country,
              currencyIso3Code: currency,
              deliveryOptionCode: deliveryOption,
            });

          const defaultAgentId = responseAgent.body?.defaultAgentId;
          if (!defaultAgentId) {
            throw new Error({ errorCode: responseAgent.errorCode });
          }

          if (
            deliveryOption !==
              Util.Constants.MONEY_GRAM_DELIVRY_OPTIONS_CONSTANT
                .WALLET_TRANSFER ||
            responseAgent.body?.agents?.length === 1
          ) {
            await callForDynamicFields(defaultAgentId);
          } else if (responseAgent.body?.agents?.length > 1) {
            setListAgents(responseAgent?.body?.agents);
          }
        }
        setLoading(false);
      } catch (error) {
        const err = error;
        timer = setTimeout(() => {
          setLoading(false);
          navigation.goBack();
          handleError(err, dispatch, navigation);
        }, 2000);
      }
    });
  }, []);

  const onSelectCity = async (value) => {
    let city = _.find(bankDetailsLists.citiesList, {
      value: value,
    });
    setBankDetails({ ...bankDetails, selectedCity: city });
    setLoading(true);
    await getBranchesList(city);
    setLoading(false);
  };

  const onSelectBranch = (value) => {
    if (bankDetailsLists.branchesListSilngle) {
      return;
    }
    let branch = _.find(bankDetailsLists.branchesList, {
      value: value,
    });
    setBankDetails({ ...bankDetails, selectedBranch: branch });
  };

  const getBanksList = async () => {
    try {
      const response = await API.API_Calls.Beneficiaries.getInternationalBanks({
        countryISOCode: country,
        mtoType: 'MoneyGram',
      });
      if (response.withError === true) {
        handleError(response, dispatch, navigation);
        return;
      }
      let banksLabelValue = response.body.banks.map((bank) => ({
        label:
          I18nManager.isRTL === true
            ? bank.bankNameAr || bank.bankNameEn
            : bank.bankNameEn,
        value: bank?.bankId,
        ...bank,
      }));
      setBankDetailsLists({ banksList: banksLabelValue });
    } catch (e) {
      handleError(e, dispatch, navigation);
    }
  };

  const getCitiesList = async (selectedBank) => {
    try {
      const response =
        await API.API_Calls.Beneficiaries.getInternationalBankDistricts({
          bankId: selectedBank?.bankId,
          mtoType: 'MoneyGram',
        });
      if (response.withError === true) {
        handleError(response, dispatch, navigation);
        return;
      }
      let citiesLabelValue = response.body.bankDistricts.map((city) => ({
        label: I18nManager.isRTL
          ? city.districtArabicName || city.districtEnglishName
          : city.districtEnglishName,
        value: city.districtCode,
        ...city,
      }));
      setBankDetailsLists({
        ...bankDetailsLists,
        citiesList: [...citiesLabelValue],
      });
    } catch (e) {
      handleError(e, dispatch, navigation);
    }
  };

  const getBranchesListRemaining = async (bankId, limit) => {
    try {
      const response =
        await API.API_Calls.Beneficiaries.getInternationalBankBranches({
          bankId: bankId || bankDetails.selectedBank?.bankId,
          mtoType: 'MoneyGram',
          limit: limit,
          offset: 1000,
        });
      if (response.withError === true) {
        handleError(response, dispatch, navigation);
        return;
      }

      let branchesLabelValue = response.body.bankBranches.map((branch) => ({
        label: I18nManager.isRTL
          ? branch.branchArabicName || branch.branchEnglishName
          : branch.branchEnglishName,
        value: branch.branchCode,
        ...branch,
      }));
      setBankDetailsLists({
        ...bankDetailsLists,
        branchesList: [...bankDetailsLists.branchesList, ...branchesLabelValue],
      });
      return response.body.count;
    } catch (e) {
      handleError(e, dispatch, navigation);
    }
  };

  const getBranchesList = async (selectedCity, bankId) => {
    try {
      const response =
        await API.API_Calls.Beneficiaries.getInternationalBankBranches({
          bankId: bankId || bankDetails.selectedBank?.bankId,
          districtCode: selectedCity?.districtCode,
          mtoType: 'MoneyGram',
          limit: 1000,
          offset: 0,
        });
      if (response.withError === true) {
        handleError(response, dispatch, navigation);
        return;
      }

      let branchesLabelValue = response.body.bankBranches.map((branch) => ({
        label: I18nManager.isRTL
          ? branch.branchArabicName || branch.branchEnglishName
          : branch.branchEnglishName,
        value: branch.branchCode,
        ...branch,
      }));
      setBankDetailsLists({
        ...bankDetailsLists,
        branchesList: [...branchesLabelValue],
      });
      return response.body.count;
    } catch (e) {
      handleError(e, dispatch, navigation);
    }
  };

  const { userName } = useSelector((state) => ({
    userName: state.UserDetails.consumerName.en,
  }));
  const getDynamicFields = (values) => {
    const list = [];
    for (const x in values) {
      if (x[0] !== '_') {
        if (x === 'bankCode' || x === 'districtCode' || x === 'branchId')
          continue;
        else list.push({ [x]: values[x] });
      }
    }
    return list;
  };

  const onSubmit = async (values) => {
    const {
      fullName,
      nickName,
      firstName,
      middleName,
      lastName,
      receiveAgentId,
      ...dynamicFormValues
    } = values;

    let dynamicFieldsLabelValue = getDynamicFields(dynamicFormValues);
    Keyboard.dismiss();

    try {
      setLoading(true);
      const beneficiaryDetails = route.params?.beneficiaryDetails;
      const response = await API.API_Calls.Beneficiaries.editBeneficiaryDetails(
        {
          accountHolderName: beneficiaryDetails.accountHolderName,
          beneficiaryId: beneficiaryDetails.beneficiaryId,
          nickName: beneficiaryDetails.nickName,
          relationship: beneficiaryDetails.relationship,
          moneyTransferOperators: {
            moneyGram: {
              agentId: agentId.current,
              dynamicFields: {
                keyValuePair: dynamicFieldsLabelValue?.map((item) => {
                  const objKey = Object.keys(item)[0];
                  if (objKey === 'RECEIVERPURPOSEOFFUNDSMTSS') {
                    return { [`${objKey}`]: item[objKey].split('-')[0] };
                  }
                  return item;
                }),
              },
              iban:
                dynamicFormValues.accountNumber &&
                deliveryOption === 'BANK_DEPOSIT'
                  ? dynamicFormValues.accountNumber
                  : undefined,
            },
          },
        }
      );
      if (response.withError === true) {
        handleError(response, dispatch, navigation);
      } else {
        route.params?.onSuccess?.(response.body.beneficiaryId, true);
        dispatch(SetToast(t('beneficiaries.messages.36'), 'success'));
        navigation.goBack();
      }
    } catch (e) {
      handleError(e, dispatch, navigation);
    } finally {
      setLoading(false);
    }
  };

  const validateDynamicField = (field, value) => {
    let error = '';
    const reg = new RegExp(field.validation);
    if (reg.test(value) === false) {
      error = t('beneficiaries.messages.35');
    }
    if (!value && field.mandatory === true) {
      if (field.isLov) {
        error = t('beneficiaries.pleaseSelect');
      } else {
        error = t('beneficiaries.pleaseEnter');
      }
    }
    if (
      value &&
      (value.toString().length > field.maxLength ||
        value.toString().length < field.minLength)
    ) {
      error = t('beneficiaries.messages.35');
    }
    return error;
  };

  const renderFormField = useCallback(
    (field) => {
      if (field.isLov) {
        return (
          <Field
            {...getTestId('Field.feb58f38-aa7f-46a0-90b1-70739bf17351')}
            name={`${field.name}`}
            component={SelectInput}
            type={'searchable'}
            label={field.label}
            placholder={t('beneficiaries.select')}
            validate={validateDynamicField.bind(this, field)}
            options={field.lov}
            style={style.fieldStyle}
            onValueChange={field.onValueChange}
          />
        );
      }
      switch (field.fieldType) {
        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.STRING:
        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.TEXT:
        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.DEC:
        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.INT:
          let autoFill =
            !bankDetailsLists.branchesListSingle &&
            field.name === 'RECEIVERBANKIDENTIFIER' &&
            (renderBangladeshRoutingCode || ifscRoutingCode) &&
            bankDetails.selectedBranch !== null;

          let keyboardType;
          if (
            field.fieldType === API.CONSTANTS.MONEYGRAM_DATA_TYPES.INT ||
            field.fieldType === API.CONSTANTS.MONEYGRAM_DATA_TYPES.DEC
          ) {
            keyboardType = 'numeric';
          } else {
            keyboardType = 'default';
          }
          return (
            <Field
              {...getTestId('Field.56f39885-e2a5-419d-998b-8777cf3f7569')}
              name={`${field.name}`}
              label={field.label}
              keyboardType={keyboardType}
              component={InputField}
              placeholder={field.placeholder}
              validate={validateDynamicField.bind(this, field)}
              style={style.fieldStyle}
              value={autoFill ? requiredDynamicFields[field.name] : null}
              disabled={autoFill}
            />
          );
        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.BOOLEAN:
        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.BOOLEAN_STRING:
          return (
            <View
              {...getTestId('View.8b16f1e9-568c-44f2-9903-f2f198520f03')}
              style={[
                style.fieldStyle,
                {
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                },
              ]}
            >
              <TextV2
                {...getTestId('TextV2.e26d13dd-a583-4e85-a097-1737da7dc1b1')}
                size={5}
              >
                {field.label}
              </TextV2>
              <Field
                {...getTestId('Field.77a2371e-be71-407c-9d47-c6c3dacbbe21')}
                name={`${field.name}`}
                component={Switcher}
              />
            </View>
          );
        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.DATE:
        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.DATE_TIME:
          return (
            <Field
              {...getTestId('Field.24232b29-0207-4beb-9c90-7367d883f011')}
              name={`${field.name}`}
              component={DatePicker}
              label={field.label}
              placeholder={'dd-mm-yyyy'}
              style={style.fieldStyle}
            />
          );
        case API.CONSTANTS.MONEYGRAM_DATA_TYPES.LOV:
          return (
            <Field
              {...getTestId('Field.074c9d26-9202-42b1-80d1-8205bd900731')}
              name={`${field.name}`}
              component={SelectInput}
              label={field.label}
              placholder={t('beneficiaries.select')}
              options={field.enumeratedValues.enumeratedValueInfo}
              style={style.fieldType}
              // TODO: check re-select got updated
              selectedValue={requiredDynamicFields[field.name]}
            />
          );
      }
    },
    [bankDetails.selectedBranch]
  );

  const { AppStylesV2 } = useTheme();

  return (
    <>
      <SafeAreaView
        {...getTestId('SafeAreaView.d8cd164b-6754-4fb3-9dfd-2b7aa4613895')}
        style={{
          height: '100%',
          backgroundColor: AppStylesV2.background_default,
        }}
      >
        <AppHeader disableSafeArea 
          bgColor={AppStylesV2.background_default}
          statusBarStyle={'dark-content'}
          headerText={t('IntTransfer.TransferDet.Header1')}
          rightIcon={[
            {
              icon: 'Cancel',
              fill: AppStylesV2.content_action,
              action: navigation.goBack,
            },
          ]}
        />
        <PageContainer
          {...getTestId('PageContainer.ded47222-acc3-4b17-8052-d8c5f87cb3b9')}
          bgColor={AppStylesV2.background_default}
          withBottomPadding={false}
        >
          <TextV2
            {...getTestId('TextV2.d374f01a-07fd-4455-bd5c-61796e71301b')}
            size={24}
            weight={'bold'}
            align={'left'}
            style={{
              marginTop: 32,
            }}
          >
            {t('IntTransfer.TransFast.Section')}
          </TextV2>
          <TextV2
            {...getTestId('TextV2.d374f01a-07fd-4455-bd5c-61796e71301b')}
            size={12}
            weight={'normal'}
            align={'left'}
            style={{
              marginTop: 4,
            }}
          >
            {t('IntTransfer.TransFast.Description')}
          </TextV2>
          <View
            {...getTestId('View.3deef4d9-ce25-4c8f-ab79-0104a3b41e69')}
            style={{ marginTop: 16, flex: 1, height: '90%' }}
          >
            <Form
              {...getTestId('Form.7ef85560-f6f2-4782-892d-d67feaf99f36')}
              enableReinitialize={false}
              initialValues={{}}
              onSubmit={onSubmit}
            >
              {({
                handleSubmit,
                isSubmitting,
                isValid,
                dirty,
                setFieldValue,
              }) => {
                return (
                  <>
                    <FormCalculation
                      {...getTestId(
                        'FormCalculation.1c0f2300-70de-4188-bc40-f77604cc2dfe'
                      )}
                      setLoading={setLoading}
                      setBankDetailsLists={setBankDetailsLists}
                      setBankDetails={setBankDetails}
                      bankDetails={bankDetails}
                      bankDetailsLists={bankDetailsLists}
                    />
                    <KeyboardAwareScrollView
                      {...getTestId(
                        'KeyboardAwareScrollView.aca72c92-1f3a-4e73-b62a-965d629e2f20'
                      )}
                      contentContainerStyle={{ paddingBottom: 100 }}
                      enableAutomaticScroll
                      enableResetScrollToCoords
                      keyboardOpeningTime={0}
                      extraScrollHeight={20}
                      enableOnAndroid
                    >
                      {listAgents.length > 1 && (
                        <Field
                          name={'receiveAgentId'}
                          component={SelectInput}
                          type={'native'}
                          label={t('IntTransfer.Det.Label6')}
                          placholder={t('beneficiaries.select')}
                          validate={validateDynamicField.bind(this, {
                            mandatory: true,
                            isLov: true,
                          })}
                          options={listAgents}
                          style={style.fieldStyle}
                          onValueChange={async (value) => {
                            setLoading(true);
                            await callForDynamicFields(value);
                            setLoading(false);
                          }}
                        />
                      )}
                      {(renderBangladeshRoutingCode || ifscRoutingCode) && (
                        <>
                          {ifscRoutingCode && ifscField?.map(renderFormField)}
                          <Field
                            {...getTestId(
                              'Field.a6b1e3c0-67c5-41a0-b892-f1915b6e33e3'
                            )}
                            name={'bankCode'}
                            component={SelectInput}
                            type={'searchable'}
                            label={t('IntTransfer.BenfDet.Label3')}
                            placholder={t('beneficiaries.select')}
                            validate={validateDynamicField.bind(this, {
                              mandatory: true,
                            })}
                            options={bankDetailsLists.banksList}
                            style={style.fieldStyle}
                            onValueChange={async (value) => {
                              if (bankDetailsLists.branchesListSingle) {
                                return;
                              }
                              setFieldValue('districtCode', undefined, false);
                              setFieldValue('branchId', undefined, false);

                              let bank = await _.find(
                                bankDetailsLists.banksList,
                                {
                                  value: value,
                                }
                              );
                              setBankDetails({
                                selectedBank: bank,
                                selectedCity: null,
                                selectedBranch: null,
                              });
                              setLoading(true);
                              if (ifscRoutingCode) {
                                const count = await getBranchesList(
                                  undefined,
                                  bank.bankId
                                );
                                if (count > 1000) {
                                  setLoading(false);
                                  setTimeout(async () => {
                                    setLoadingBranches(true);
                                    await getBranchesListRemaining(
                                      bank.bankId,
                                      count - 1000
                                    );
                                    setLoadingBranches(false);
                                  }, 10);
                                }
                              } else {
                                await getCitiesList(bank);
                              }

                              setLoading(false);
                            }}
                            disabled={
                              !!bankDetailsLists.branchesListSingle ||
                              bankDetailsLists.banksList === null
                            }
                          />
                          {!ifscRoutingCode && (
                            <Field
                              {...getTestId(
                                'Field.05f4b5f9-8616-4644-93b4-238486b257be'
                              )}
                              name={'districtCode'}
                              component={SelectInput}
                              type={'searchable'}
                              label={t('IntTransfer.BenfDet.Label4')}
                              placholder={t('IntTransfer.BenfDet.Label4')}
                              validate={validateDynamicField.bind(this, {
                                mandatory: true,
                              })}
                              options={bankDetailsLists.citiesList}
                              style={style.fieldStyle}
                              onValueChange={onSelectCity}
                              disabled={
                                bankDetailsLists.citiesList === null ||
                                bankDetails.selectedBank === null
                              }
                            />
                          )}
                          <Field
                            {...getTestId(
                              'Field.089a473a-5a90-4981-b572-11c3ef142a57'
                            )}
                            name={'branchId'}
                            component={SelectInput}
                            type={loadingBranches ? 'native' : 'searchable'}
                            label={t('IntTransfer.BenfDet.Label5')}
                            placholder={t('IntTransfer.BenfDet.Label5')}
                            validate={validateDynamicField.bind(this, {
                              mandatory: true,
                            })}
                            options={
                              bankDetailsLists.branchesListSingle ||
                              bankDetailsLists.branchesList
                            }
                            style={style.fieldStyle}
                            onValueChange={onSelectBranch}
                            disabled={
                              !!bankDetailsLists.branchesListSingle ||
                              bankDetailsLists.branchesList === null ||
                              bankDetails.selectedBank === null ||
                              (!ifscRoutingCode &&
                                bankDetails.selectedCity === null)
                            }
                          />
                        </>
                      )}
                      {requiredDynamicFields?.map(renderFormField)}
                    </KeyboardAwareScrollView>
                    {loading && (
                      <View
                        {...getTestId(
                          'View.1102dbfe-96c1-435e-8554-91562ca153c6'
                        )}
                        style={{
                          paddingVertical: 20,
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <ActivityIndicator
                          {...getTestId(
                            'ActivityIndicator.a83bc1d7-a60c-4692-bdc2-a0733f904353'
                          )}
                          size={'small'}
                        />
                      </View>
                    )}

                    <Button
                      disabled={(dirty && !isValid) || isSubmitting}
                      label={t('General.Save')}
                      loading={isSubmitting}
                      action={handleSubmit}
                      containerStyle={{ width: '100%', marginTop: 10 }}
                    />
                  </>
                );
              }}
            </Form>
          </View>
        </PageContainer>
      </SafeAreaView>
      <Loader
        {...getTestId('Loader.c2ec5425-8894-4126-b05a-052fe098e0da')}
        showViewLoader
        visible={loading}
      />
    </>
  );
};

export default FillBeneficiaryDetailsMoneyGram;
const FormCalculation = (props) => {
  const context = useFormikContext();
  const currentBankCode = useRef();

  React.useEffect(() => {
    if (
      currentBankCode.ref !== context.values.bankCode &&
      !props.bankDetailsLists.branchesListSingle
    ) {
      currentBankCode.ref = context.values.bankCode;
      context.setFieldValue('RECEIVERBANKIDENTIFIER', null);
    }
  }, [context.values.bankCode]);

  React.useEffect(() => {
    if (context.values.RECEIVERBANKIDENTIFIER === null) {
      return;
    }
    if (context.values.RECEIVERBANKIDENTIFIER?.length !== 11) {
      props.setBankDetailsLists({
        ...props.bankDetailsLists,
        branchesListSingle: undefined,
        branchesList: undefined,
      });
      context.setFieldValue('bankCode', undefined);
      context.setFieldValue('branchId', undefined);
    } else if (!context.values.branchId) {
      (async () => {
        try {
          props.setLoading(true);
          const response = await API.API_Calls.Beneficiaries.getBankfromIFSC({
            ifscCode: context.values.RECEIVERBANKIDENTIFIER,
          });

          // LOCK bank
          if (!response.withError) {
            const isRTL = I18nManager.isRTL === true;
            const bank = response.body.bank;
            const branch = response.body.branch;
            props.setBankDetailsLists({
              ...props.bankDetailsLists,
              branchesListSingle: [
                {
                  label: isRTL
                    ? branch.branchArabicName || branch.branchEnglishName
                    : branch.branchEnglishName,
                  value: branch.branchCode,
                  ...branch,
                },
              ],
            });
            props.setBankDetails({
              ...props.bankDetails,
              selectedBank: bank,
              selectedBranch: branch,
              selectedCity: response.body.district,
            });

            context.setFieldValue('bankCode', response.body.bank.bankId);
            context.setFieldValue('branchId', response.body.branch.branchCode);
            context.setFieldValue(
              'districtCode',
              response.body.district.districtCode
            );
          }
        } finally {
          props.setLoading(false);
        }
      })();
    }
  }, [context.values.RECEIVERBANKIDENTIFIER]);

  React.useEffect(() => {
    let branch = _.find(
      props.bankDetailsLists.branchesListSingle ||
        props.bankDetailsLists.branchesList,
      {
        value: context.values.branchId,
      }
    );
    if (branch) {
      context.setFieldValue('RECEIVERBANKIDENTIFIER', branch.routingCode, true);
    }
  }, [context.values.branchId]);

  return null;
};
