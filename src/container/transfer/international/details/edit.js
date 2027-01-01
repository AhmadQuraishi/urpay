// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import API from '../../../../api';
import { useDispatch, useSelector } from 'react-redux';
import { Util } from 'urpay/utils';
import { I18nManager, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Field, useFormikContext } from 'formik';
import { Form } from '../../../../components/Form';
import FormBody from '../../../../components/FormBody';
import { useTranslation } from 'react-i18next';
import { SelectInput } from '../../../../components/InputFieldsV2/SelectInput';
import Button from '../../../../components/ButtonV2';
import { useNavigation } from '@react-navigation/core';
import { PageSpace } from '../../../../components/PageSpace/pageSpace';
import { AppHeader } from '../../../../components/AppHeaderV2';
import PageContainer from '../../../../components/PageContainer';
import InternationalBeneficiaryDelete from './delete';
import { Avatar } from '../../../../components/Avatar';
import { SetToast } from 'urpay/redux/redux.actions';
import _ from 'lodash';
import InputField from 'src/components/InputFieldsV2/textInput';
import { Loader } from 'src/components/Loader';
import { useRoute } from '@react-navigation/native';
import i18n from 'src/i18next/i18n';
import { getUserTierCode } from 'src/redux/redux.selectors';
import { useTheme } from 'src/Theme/useTheme';
import {
  appendFullName,
  checkIndonesiaCondition,
  VALIDATE_FULL_NAME,
  VALIDATE_FULL_NAME_INDONESIA,
} from 'src/container/transfer/utils';

type Props = {
  route: {
    params: {
      beneficiaryDetails: {},
      onSuccess: () => {},
      IVRCallback: () => {},
    },
  },
};

const InternationalBeneficiaryEdit = (props: Props) => {
  const { AppStylesV2 } = useTheme();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { t } = useTranslation();
  const deleteModalRef = React.useRef();
  const beneficiaryDetails = props.route.params.beneficiaryDetails;
  const route = useRoute();
  const [loading, setLoading] = React.useState(false);
  const [fullName, setFullName] = React.useState(
    beneficiaryDetails.accountHolderName
  );
  const [nickName, setNickName] = React.useState(beneficiaryDetails.nickName);
  const isIFSC = Boolean(
    beneficiaryDetails.updatesNeeded === 'RECEIVERBANKIDENTIFIER' &&
      beneficiaryDetails.countryCode === 'IND'
  );
  const tierCode = useSelector(getUserTierCode);
  const isVisitor = tierCode === Util.Constants.TIER_CODES.VISITOR;

  const [bankDetailsLists, setBankDetailsLists] = React.useState({
    banksList: null,
    branchesList: null,
  });
  const [bankDetails, setBankDetails] = React.useState({
    selectedBank: null,
    selectedBranch: null,
  });

  useEffect(() => {
    if (isIFSC) {
      getBanksList();
    }
  }, [isIFSC]);

  const isDisabled = route.params?.isDisabled;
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
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }

      let branchesLabelValue = response.body.bankBranches.map((branch) => ({
        label:
          i18n.language === 'ar'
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
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const getBanksList = async () => {
    try {
      const response = await API.API_Calls.Beneficiaries.getInternationalBanks({
        countryISOCode: beneficiaryDetails.countryCode,
        mtoType: 'MoneyGram',
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      let banksLabelValue = response.body.banks.map((bank) => ({
        label:
          i18n.language === 'ar'
            ? bank.bankNameAr || bank.bankNameEn
            : bank.bankNameEn,
        value: bank?.bankId,
        ...bank,
      }));
      setBankDetailsLists({ banksList: banksLabelValue });
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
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
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }

      let branchesLabelValue = response.body.bankBranches.map((branch) => ({
        label:
          i18n.language === 'ar'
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
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const onSubmit = async (values) => {
    setLoading(true);
    let payload = {
      beneficiaryId: beneficiaryDetails.beneficiaryId,
      nickName: values.nickName,
      relationship: values.relationship,
      accountHolderName:
        beneficiaryDetails.countryCode === 'EGY' ||
        beneficiaryDetails.countryCode === 'YEM'
          ? undefined
          : checkIndonesiaCondition(
              beneficiaryDetails.countryCode,
              beneficiaryDetails.deliveryOption
            )
          ? appendFullName(values.fullName)
          : values.fullName,
      firstName: values.firstName || undefined,
      fatherName: values.middleName || undefined, // middleName is used as fatherName
      lastName: values.lastName || undefined,
    };

    if (isIFSC) {
      payload.moneyTransferOperators = {
        moneyGram: {
          dynamicFields: {
            keyValuePair: [
              {
                RECEIVERBANKIDENTIFIER: values.RECEIVERBANKIDENTIFIER,
              },
              {
                bankCode: values.bankCode,
              },
              {
                branchId: values.branchId,
              },
            ],
          },
        },
      };
    }

    return new Promise(async (resolve, reject) => {
      try {
        const response =
          await API.API_Calls.Beneficiaries.editBeneficiaryDetails(payload);
        if (response.withError === true) {
          setLoading(false);
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          reject();
        } else {
          dispatch(SetToast(`${t('beneficiaries.messages.36')}`, 'success'));
          props.route.params?.onSuccess?.(response.body.beneficiaryId, true);
          navigation.goBack();
          resolve();
        }
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'warning'));
        reject();
      }
      setLoading(false);
    });
  };

  const validateStaticFields = (validationType, value) => {
    let error = '';
    switch (validationType) {
      case 'mandatory':
        if (!value) {
          error = t('beneficiaries.pleaseEnter');
        }
        break;
      case 'mobile':
        if (!value) {
          error = t('beneficiaries.pleaseEnter');
        } else {
          const reg = new RegExp('^[0-9]{5,18}$');
          if (reg.test(value) === false) {
            error = t('general.messages.validValue');
          }
        }
        break;
      case 'english-20':
        if (!value) {
          error = t('general.pleaseEnter');
        } else {
          const reg = new RegExp('^([A-Za-z ]){1,104}$');
          if (reg.test(value) === false) {
            error = t('general.messages.fullNameValidationMsg');
          }
        }
        break;
      case 'fullName':
        if (!value) {
          error = t('general.pleaseEnter');
        } else {
          const reg = new RegExp(
            checkIndonesiaCondition(
              beneficiaryDetails.countryCode,
              beneficiaryDetails.deliveryOption
            )
              ? VALIDATE_FULL_NAME_INDONESIA
              : VALIDATE_FULL_NAME
          );
          if (reg.test(value) === false) {
            error = t('errorCodes.E470030');
          }
        }
        break;
      case 'english-30':
        if (!value) {
          error = t('beneficiaries.pleaseEnter');
        } else {
          const reg = new RegExp('^[a-zA-Z][a-zA-Z`\\-\\. ]{0,30}$');
          if (reg.test(value) === false) {
            error = t('general.messages.validValue');
          }
        }
        break;
      case 'english-40':
        if (!value) {
          error = t('beneficiaries.pleaseEnter');
        } else {
          const reg = new RegExp('^[a-zA-Z][a-zA-Z`\\-\\. ]{0,39}$');
          if (reg.test(value) === false) {
            error = t('general.messages.validValue');
          }
        }
        break;
      case 'english-50':
        if (!value) {
          error = t('beneficiaries.pleaseEnter');
        } else {
          const reg = /^[A-Za-z]{4}\d{7}$/;
          if (reg.test(value) === false) {
            error = t('general.messages.validValue');
          }
        }
      case 'english':
        if (value) {
          const reg = new RegExp(`^[0-9a-zA-Z_ ء-ي]{0,50}$`);
          if (reg.test(value) === false) {
            error = t('beneficiaries.messages.enterValidNickname');
          }
        }
    }

    return error;
  };

  const onSuccess = () => {
    props.refreshBeneficiaries?.();
    if (isDisabled) {
      navigation.goBack();
    } else {
      navigation.pop(2);
    }
  };

  return (
    <>
      <SafeAreaView
        {...getTestId('SafeAreaView.9a432c04-b58e-432f-bcf2-327611b5f584')}
        style={{ flex: 1, backgroundColor: AppStylesV2.background_default }}
      >
        <AppHeader disableSafeArea 
          bgColor={AppStylesV2.background_default}
          statusBarStyle={'dark-content'}
          headerText={t('IntTransfer.BenefProfile.Header')}
          leftIcon={{
            icon: 'ArrowLeft',
            action: navigation.goBack,
          }}
        />
        <PageContainer
          {...getTestId('PageContainer.1d2fdc58-ba33-44db-9796-e57da1afe0a5')}
          style={{
            flex: 1,
          }}
          bgColor={AppStylesV2.background_default}
          withBottomPadding={false}
        >
          <View
            {...getTestId('View.373d9a2b-298d-4450-b202-3f910a7f0aac')}
            style={{
              flex: 1,
              borderRadius: 10,
              marginBottom: 16,
              marginTop: 8,
            }}
          >
            <View
              {...getTestId('View.a5f4ce85-0bfc-4780-88e3-7847a6f9d596')}
              style={{ flex: 1, justifyContent: 'space-evenly' }}
            >
              <View
                {...getTestId('View.54769a40-dbe4-4025-81bd-a696f2a4c766')}
                style={{
                  alignItems: 'center',
                  paddingVertical: 20,
                  paddingBottom: 30,
                }}
              >
                <Avatar
                  type={'text'}
                  name={beneficiaryDetails.accountHolderName}
                  size={88}
                  bgColor={Util.Functions.GetNameBgColor(
                    beneficiaryDetails.accountHolderName
                  )}
                  secondaryIcon={{
                    type: 'flag',
                    name: beneficiaryDetails.countryCode,
                    borderColor: AppStylesV2.background_default,
                    width: 24,
                    height: 24,
                  }}
                />
              </View>
              <Form
                {...getTestId('Form.685491d6-8f7d-46b1-99db-5ad229f49c18')}
                enableReinitialize={true}
                onSubmit={onSubmit}
                validateSchema={Util.FormValidations.editBeneficiary}
                initialValues={{
                  firstName: beneficiaryDetails.firstName,
                  middleName: beneficiaryDetails.fatherName,
                  lastName: beneficiaryDetails.lastName,
                  fullName: beneficiaryDetails.accountHolderName,
                  nickName: beneficiaryDetails.nickName,
                  relationship: beneficiaryDetails.relationship,
                  ifscCode: '',
                  bankName: '',
                  branchCode: '',
                  country: beneficiaryDetails.countryCode,
                  deliveryOption: beneficiaryDetails.deliveryOption,
                  currency: beneficiaryDetails.receiverCurrency,
                }}
              >
                {({
                  handleSubmit,
                  isSubmitting,
                  values,
                  dirty,
                  setFieldValue,
                }) => {
                  return (
                    <FormBody
                      {...getTestId(
                        'FormBody.f893000b-0e6e-48a9-8b3c-315bd6f81043'
                      )}
                      withScroll={false}
                      handleKeyboard={false}
                      backgroundColor={AppStylesV2.background_default}
                      containerStyle={{
                        paddingHorizontal: 0,
                        flex: 1,
                        justifyContent: 'space-between',
                      }}>
                        
                      <ScrollView
                        {...getTestId(
                          'ScrollView.22986668-3aff-42a8-bc7f-29725bbc60c4'
                        )}
                        style={{flex: 1}}
                        showsVerticalScrollIndicator={false}>
                      <View
                        {...getTestId(
                          'View.4f19949c-c9c7-4bee-b45c-ee95288561cb'
                        )}
                        style={{ flex: 2 }}
                      >
                        {isIFSC && (
                          <>
                            <Field
                              {...getTestId(
                                'Field.d5259c4d-649f-4efd-844f-c3be02c5c509'
                              )}
                              name={'RECEIVERBANKIDENTIFIER'}
                              label={t('IntTransfer.IFSCC.Label4')}
                              keyboardType={'default'}
                              component={InputField}
                              placeholder={t('IntTransfer.IFSCC.Label4')}
                              disabled={
                                isDisabled ||
                                (!bankDetailsLists.branchesListSingle &&
                                  bankDetails.selectedBranch !== null)
                              }
                            />
                            <PageSpace
                              {...getTestId(
                                'PageSpace.e90c1ac4-0a8c-47df-bc87-b96e6b6d979e'
                              )}
                            />
                            <Field
                              {...getTestId(
                                'Field.d5259c4d-649f-4efd-844f-c3be02c5c509'
                              )}
                              name={'bankCode'}
                              label={t('IntTransfer.IFSCC.Label5')}
                              component={SelectInput}
                              options={bankDetailsLists.banksList}
                              type={'searchable'}
                              placeholder={t('IntTransfer.IFSCC.Label5')}
                              validate={validateStaticFields.bind(
                                this,
                                'mandatory'
                              )}
                              onValueChange={async (value) => {
                                if (bankDetailsLists.branchesListSingle) {
                                  return;
                                }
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
                                const count = await getBranchesList(
                                  undefined,
                                  bank.bankId
                                );
                                setLoading(false);
                                if (count > 1000) {
                                  setTimeout(async () => {
                                    await getBranchesListRemaining(
                                      bank.bankId,
                                      count - 1000
                                    );
                                  }, 10);
                                }
                              }}
                              disabled={
                                isDisabled ||
                                loading ||
                                !!bankDetailsLists.branchesListSingle ||
                                bankDetailsLists.banksList === null
                              }
                            />

                            <PageSpace
                              {...getTestId(
                                'PageSpace.e883a59c-813d-450e-9f35-927d68c9a4d7'
                              )}
                            />

                            <Field
                              {...getTestId(
                                'Field.d5259c4d-649f-4efd-844f-c3be02c5c509'
                              )}
                              name={'branchId'}
                              label={t('IntTransfer.IFSCC.Label6')}
                              component={SelectInput}
                              type={'searchable'}
                              placeholder={t('IntTransfer.IFSCC.Label6')}
                              options={
                                bankDetailsLists.branchesListSingle ||
                                bankDetailsLists.branchesList
                              }
                              validate={validateStaticFields.bind(
                                this,
                                'mandatory'
                              )}
                              disabled={
                                isDisabled ||
                                loading ||
                                !!bankDetailsLists.branchesListSingle ||
                                bankDetailsLists.branchesList === null ||
                                bankDetails.selectedBank === null
                              }
                              onValueChange={(value) => {
                                if (bankDetailsLists.branchesListSilngle) {
                                  return;
                                }
                                let branch = _.find(
                                  bankDetailsLists.branchesList,
                                  {
                                    value: value,
                                  }
                                );
                                setBankDetails({
                                  ...bankDetails,
                                  selectedBranch: branch,
                                });
                              }}
                            />
                            <FormCalculation
                              bankDetailsLists={bankDetailsLists}
                              bankDetails={bankDetails}
                              setBankDetails={setBankDetails}
                              setBankDetailsLists={setBankDetailsLists}
                              setLoading={setLoading}
                            />
                            <PageSpace
                              {...getTestId(
                                'PageSpace.d27d9d7c-24be-46fc-a99c-d640cbe23de9'
                              )}
                            />
                          </>
                        )}
                        {beneficiaryDetails.countryCode === 'EGY' ||
                        beneficiaryDetails.countryCode === 'YEM' ? (
                          <>
                            <Field
                              {...getTestId(
                                'Field.83fcd1d0-de1a-4e24-bd07-12b561174f19'
                              )}
                              name={'firstName'}
                              label={t('IntTransfer.EgyBeneficiary.Label1')}
                              keyboardType={'default'}
                              component={InputField}
                              placeholder={t(
                                'IntTransfer.EgyBeneficiary.Label1'
                              )}
                              disabled={isDisabled || isIFSC || isVisitor}
                              validate={validateStaticFields.bind(
                                this,
                                'english-40'
                              )}
                              onChange={(e) => {
                                /** we need this to disable button if
                                 the filed is empty while form values are not **/
                                if (!e) {
                                  return;
                                }
                                setFullName(e);
                              }}
                            />
                            <PageSpace
                              {...getTestId(
                                'PageSpace.d27d9d7c-24be-46fc-a99c-d640cbe23dd9'
                              )}
                            />
                            <Field
                              {...getTestId(
                                'Field.54244f32-145d-4540-b792-b1e4ec312873'
                              )}
                              name={'middleName'}
                              label={t('IntTransfer.EgyBeneficiary.Label2')}
                              keyboardType={'default'}
                              component={InputField}
                              placeholder={t(
                                'IntTransfer.EgyBeneficiary.Label2'
                              )}
                              disabled={isDisabled || isIFSC || isVisitor}
                              validate={validateStaticFields.bind(
                                this,
                                'english-40'
                              )}
                              onChange={(e) => {
                                /** we need this to disable button if
                                 the filed is empty while form values are not **/
                                if (!e) {
                                  return;
                                }
                                setFullName(e);
                              }}
                            />
                            <PageSpace
                              {...getTestId(
                                'PageSpace.cc8ae062-4cab-4e34-b947-0de2a24cdd6b'
                              )}
                            />
                            <Field
                              {...getTestId(
                                'Field.e15ab6a1-2fa8-4813-a68f-9212c6a86263'
                              )}
                              name={'lastName'}
                              label={t('IntTransfer.EgyBeneficiary.Label3')}
                              keyboardType={'default'}
                              component={InputField}
                              placeholder={t(
                                'IntTransfer.EgyBeneficiary.Label3'
                              )}
                              validate={validateStaticFields.bind(
                                this,
                                'english-40'
                              )}
                              disabled={isDisabled || isIFSC || isVisitor}
                              onChange={(e) => {
                                /** we need this to disable button if
                                 the filed is empty while form values are not **/
                                if (!e) {
                                  return;
                                }
                                setFullName(e);
                              }}
                            />
                          </>
                        ) : (
                          <Field
                            {...getTestId(
                              'Field.c787891c-b26c-4485-875b-af79adc95b65'
                            )}
                            name={'fullName'}
                            label={t('IntTransfer.BenefProfile.Label1')}
                            keyboardType={'default'}
                            component={InputField}
                            placeholder={t('IntTransfer.BenefProfile.Label1')}
                            validate={validateStaticFields.bind(
                              this,
                              'fullName'
                            )}
                            disabled={isDisabled || isIFSC || isVisitor}
                            onChange={(e) => {
                              /** we need this to disable button if
                               the filed is empty while form values are not **/
                              if (!e) {
                                return;
                              }
                              setFullName(e);
                            }}
                          />
                        )}
                        <PageSpace
                          {...getTestId(
                            'PageSpace.6b76e6c0-297b-40ca-811d-41aa5aa8e9b1'
                          )}
                        />
                        <Field
                          {...getTestId(
                            'Field.3f1f7760-72f0-4a7b-b415-d9b5c7bce280'
                          )}
                          name={'nickName'}
                          label={t('IntTransfer.BenefProfile.Label2')}
                          keyboardType={'default'}
                          component={InputField}
                          disabled={isDisabled || isIFSC}
                          placeholder={t('IntTransfer.BenefProfile.Label2')}
                          validate={validateStaticFields.bind(this, 'english')}
                          onChange={(e) => {
                            setNickName(e);
                          }}
                        />
                        <PageSpace
                          {...getTestId(
                            'PageSpace.d025f7f6-ea73-45b2-a11f-936af9e00cc5'
                          )}
                        />
                        <Field
                          {...getTestId(
                            'Field.45e03585-abe5-47f9-b22d-0616f9cf0acb'
                          )}
                          name={'relationship'}
                          label={t('IntTransfer.BenefProfile.Label3')}
                          component={SelectInput}
                          disabled={
                            isDisabled ||
                            beneficiaryDetails.relationship === 'MYSELF' ||
                            isIFSC
                          }
                          options={Util.Constants.MONEYGRAM_RELATIONSHIP}
                          placeholder={t('IntTransfer.BenefProfile.Label3')}
                        />
                        {isDisabled && (
                          <>
                            <PageSpace
                              {...getTestId(
                                'PageSpace.d025f7f6-ea73-45b2-a11f-936af9e00cc9'
                              )}
                            />
                            <Field
                              {...getTestId(
                                'Field.45e03585-abe5-47f9-b22d-0616f9cf0acc'
                              )}
                              name={'country'}
                              label={t('IntTransfer.BenefProfile.Label5')}
                              component={SelectInput}
                              disabled={true}
                              options={[
                                {
                                  label: Util.Functions.getCountryNameFromCode(
                                    beneficiaryDetails?.countryCode
                                  ),
                                  value: beneficiaryDetails.countryCode,
                                },
                              ]}
                              placeholder={t('IntTransfer.BenefProfile.Label5')}
                            />
                            <PageSpace
                              {...getTestId(
                                'PageSpace.d025f7f6-ea73-45b2-a11f-936af9e00cc6'
                              )}
                            />
                            <Field
                              {...getTestId(
                                'Field.45e03585-abe5-47f9-b22d-0616f9cf0acd'
                              )}
                              name={'currency'}
                              label={t('IntTransfer.BenefProfile.Label6')}
                              component={SelectInput}
                              disabled={true}
                              options={[
                                {
                                  label: beneficiaryDetails.receiverCurrency,
                                  value: beneficiaryDetails.receiverCurrency,
                                },
                              ]}
                              placeholder={t('IntTransfer.BenefProfile.Label6')}
                            />
                            <PageSpace
                              {...getTestId(
                                'PageSpace.d025f7f6-ea73-45b2-a11f-936af9e00cc7'
                              )}
                            />
                            <Field
                              {...getTestId(
                                'Field.45e03585-abe5-47f9-b22d-0616f9cf0ace'
                              )}
                              name={'deliveryOption'}
                              label={t('IntTransfer.BenefProfile.Label7')}
                              component={SelectInput}
                              disabled={true}
                              options={[
                                {
                                  label: t(
                                    `beneficiaries.${beneficiaryDetails?.deliveryOption}`
                                  ),
                                  value: beneficiaryDetails.deliveryOption,
                                },
                              ]}
                              placeholder={t('IntTransfer.BenefProfile.Label7')}
                            />
                          </>
                        )}
                      </View>
                      <View
                        {...getTestId(
                          'View.134ee5b1-89df-445f-b2f0-bf8cb1fa814b'
                        )}
                        style={{
                          justifyContent: 'flex-end',
                        }}
                      >
                        <PageSpace
                          {...getTestId(
                            'PageSpace.9d09afbd-4e19-43cd-be0d-a6a2d6da3752'
                          )}
                        />
                      </View>
                      </ScrollView>
                      <View style={styles.floatingButton}>
                        {route.params?.IVRCallback && (
                          <Button
                            label={t('CompleteActivation.Button')}
                            action={route.params.IVRCallback}
                            disabled={isSubmitting}
                            type={'primary'}
                            containerStyle={{width: '100%', marginBottom: 16}}
                          />
                        )}
                        <Button
                          label={t('DeleteBeneficiary.Button')}
                          action={() => {
                            deleteModalRef.current.open();
                          }}
                          disabled={isSubmitting}
                          type={'secondary'}
                          containerStyle={{ width: '100%' }}
                        />
                        {!isDisabled && (
                          <>
                            <PageSpace
                              {...getTestId(
                                'PageSpace.0d141fe6-c7b4-4ada-8b4b-d44d50a5775a'
                              )}
                            />
                            <Button
                              label={t('beneficiaries.save')}
                              action={handleSubmit}
                              containerStyle={{ width: '100%' }}
                              disabled={
                                fullName?.length < 1 || !dirty || isSubmitting
                              }
                            />
                          </>
                        )}
                      </View>
                    </FormBody>
                  );
                }}
              </Form>
            </View>
          </View>
        </PageContainer>
        <InternationalBeneficiaryDelete
          {...getTestId(
            'InternationalBeneficiaryDelete.2700f20c-9f77-4a88-811d-7d0cd508c587'
          )}
          ref={deleteModalRef}
          beneficiaryId={beneficiaryDetails.beneficiaryId}
          onSuccess={onSuccess}
        />
      </SafeAreaView>
      {loading && <Loader showViewLoader={true} visible={true} />}
    </>
  );
};

export default InternationalBeneficiaryEdit;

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
      props.setBankDetails({
        ...props.bankDetails,
        selectedBranch: null,
      });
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

const styles = StyleSheet.create({
  floatingButton: {
    width: '100%',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
});
