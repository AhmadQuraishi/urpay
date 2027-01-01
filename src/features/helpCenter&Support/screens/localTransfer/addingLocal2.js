import getTestId from 'urpay/utils/getTestId';
import React, {useRef} from 'react';
import {ScrollView, View, KeyboardAvoidingView, StyleSheet} from 'react-native';
import TextV2 from 'src/components/TextV2';
import {PageSpace} from 'src/components/PageSpace/pageSpace';
import ButtonV2 from 'src/components/ButtonV2';
import {MultiStepFlowContext} from 'src/components/MultiStepFlow/multiStepFlow';
import InputField from 'src/components/InputFieldsV2/textInput';
import FormBody from 'src/components/FormBody';
import {Field} from 'formik';
import {Form} from 'src/components/Form';
import {useNavigation} from '@react-navigation/core';
import API from 'src/api';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {Util} from 'src/util';
import {useTranslation} from 'react-i18next';
import {SelectInput} from 'src/components/InputFieldsV2/SelectInput';
import {useTheme} from 'src/Theme/useTheme';
import {descriptionLengthLimit, descriptionMinLength} from '../../constants';

const AddingLocal2 = (props) => {
  const {AppStylesV2} = useTheme();
  const {i18n} = useTranslation();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const {t} = useTranslation();
  const banksList = useRef([]);
  const navigation = useNavigation();
  const dispatch = useDispatch();

  React.useEffect(() => {
    getBanksList().then();
  }, []);
  const submitHandler = async (values) => {
    try {
      const response = await API.API_Calls.HelpCenterAndSupport.createCase({
        classificationCode: multiStepContext.state.selected,
        caseDescription: values.description,
        attributes: [
          {key: 'BeneficiaryName', value: values.fullName},
          {key: 'BankName', value: values.bankName},
          {key: 'Iban', value: values.iban},
          {key: 'Relation', value: values.relationship},
        ],
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        multiStepContext.setContextState({
          step: multiStepContext.state.step + 2,
          caseNumber: response?.body?.body?.caseNumber,
        });
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  };

  const getBanksList = async () => {
    try {
      const response = await API.API_Calls.General.getBanksList();
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'warning'));
        return;
      }
      const list = response.body.map((x) => {
        const label = i18n.language === 'ar' ? x.nameAr : x.nameEn;
        const value = x.id;
        const bankCode = x.code;
        const IBANprefix = x.IBANprefix;
        return {label, value, bankCode, IBANprefix};
      });
      banksList.current = list;
    } catch (e) {
      console.error('Error', e);
    }
  };

  return (
    <View
      {...getTestId('View.978f74ba-a046-4def-8881-9850270d7cea')}
      style={{
        height: '100%',
        paddingBottom: 29,
      }}>
      <View
        {...getTestId('View.60feb326-3053-41c7-83e6-f900a5a11e93')}
        style={{padding: AppStylesV2.page_padding}}>
        <TextV2
          {...getTestId('TextV2.9b12eb6f-6322-45cb-ad65-0a9caceb9c09')}
          size={24}
          color={AppStylesV2.content_heading}>
          {t('Help.BeneficiaryInfo.Section')}
        </TextV2>
      </View>

      <KeyboardAvoidingView
        {...getTestId(
          'KeyboardAvoidingView.d5b3f09c-37cc-409c-a843-c7895d6d524d'
        )}
        behavior="padding"
        style={{flex: 1}}>
        <ScrollView
          {...getTestId('ScrollView.9ad919c1-ce42-4d89-bd96-5dafb3944709')}
          contentContainerStyle={{flexGrow: 1}}
          keyboardShouldPersistTaps="handled">
          <Form
            {...getTestId('Form.9e71775e-14a7-4338-bb0e-6af847dbc41c')}
            initialValues={{
              description: '',
              fullName: '',
              iban: '',
              relationship: '',
              bankName: '',
            }}
            onSubmit={submitHandler}
            validateSchema={
              Util.FormValidations.helpAndSupportLocalTransferSchema
            }
            enableReinitialize={true}>
            {({handleSubmit, isSubmitting, values, setFieldValue, isValid}) => {
              const ibanValue = values.iban;

              // Use useMemo to memoize the bankDetails
              const bankDetails = React.useMemo(() => {
                if (ibanValue && banksList.current.length > 0) {
                  if (ibanValue.length > 20) {
                    return banksList.current.find(
                      (elm) => ibanValue.substring(4, 6) === elm?.IBANprefix
                    );
                  }
                }
                return null;
              }, [ibanValue, banksList.current]);

              // Set bankName based on bankDetails
              React.useEffect(() => {
                setFieldValue('bankName', bankDetails ? bankDetails.label : '');
              }, [bankDetails, setFieldValue]);

              return (
                <FormBody
                  {...getTestId(
                    'FormBody.b99b004d-812b-4f43-b87e-0aa7febf197f'
                  )}
                  handleKeyboard={true}
                  handlebackgroundColor={false}
                  backgroundColor={AppStylesV2.background_default}
                  containerStyle={{
                    flex: 1,
                    paddingBottom: 0,
                    justifyContent: 'space-between',
                  }}>
                  <View
                    style={{flex: 1}}
                    {...getTestId('View.8ad70a98-705c-40f2-9f74-9ca2f120d268')}>
                    <Field
                      {...getTestId(
                        'Field.92d18fdd-615b-47a2-aa15-398d87173cbb'
                      )}
                      name={'fullName'}
                      label={t('LocalTransfer.NewBeneficiary.Label4')}
                      component={InputField}
                      keyboardType={'default'}
                      maxLenght={30}
                    />
                    <PageSpace
                      {...getTestId(
                        'PageSpace.e2375174-9f18-4fce-84d2-79e0e7572b66'
                      )}
                    />
                    <Field
                      {...getTestId(
                        'Field.40b32379-8f40-4a5b-a34f-a989a61fdc10'
                      )}
                      name={'relationship'}
                      placeholder={t('LocalTransfer.NewBeneficiary.Label3')}
                      label={t('LocalTransfer.NewBeneficiary.Label3')}
                      component={SelectInput}
                      keyboardType={'default'}
                      options={Util.Constants.RELATION_SHIP_LIST}
                    />
                    <PageSpace
                      {...getTestId(
                        'PageSpace.0f7f9602-4f97-4c34-87ca-3bd7f71b2a78'
                      )}
                    />
                    <Field
                      {...getTestId(
                        'Field.74450bfe-30a3-4a55-bf7e-067c0ee2bf84'
                      )}
                      name={'iban'}
                      label={t('LocalTransfer.NewBeneficiary.Label1')}
                      component={InputField}
                      keyboardType={'default'}
                    />
                    <PageSpace
                      {...getTestId(
                        'PageSpace.7b7aae8f-dc1e-4101-90b6-dea9d55fbb50'
                      )}
                    />
                    {!!values?.bankName && (
                      <Field
                        {...getTestId(
                          'Field.213b4f02-f91e-4ea3-8b16-192877b2a4be'
                        )}
                        name={'bankName'}
                        label={t('Help.BeneficiaryInfo.Label4')}
                        component={InputField}
                        keyboardType={'default'}
                        disabled={true}
                      />
                    )}

                    <View
                      {...getTestId(
                        'View.41e24da0-055e-4615-8145-61fa6b7bfb3f'
                      )}>
                      <PageSpace
                        {...getTestId(
                          'PageSpace.6f974f4f-2a95-4a17-8f9e-f97ef220dbcd'
                        )}
                      />
                      <TextV2
                        {...getTestId(
                          'TextV2.a2cd200d-1317-4e12-bbfa-caab3b95c38b'
                        )}
                        size={24}
                        color={AppStylesV2.content_heading}>
                        {t('Help.Inactive.Section2')}
                      </TextV2>
                      <PageSpace
                        {...getTestId(
                          'PageSpace.15f64847-2a21-448a-8540-e8ad46f2c82d'
                        )}
                      />
                      <Field
                        {...getTestId(
                          'Field.f449e648-08dd-4391-8590-3db263df55dc'
                        )}
                        name={'description'}
                        label={t('Help&Sup.Create.Placeholder')}
                        component={InputField}
                        keyboardType={'default'}
                        multiline={true}
                        numberOfLines={10}
                        minLength={descriptionMinLength()}
                        maxLength={descriptionLengthLimit()}
                        showLength={true}
                        style={styles.messageInputArea}
                        inputFieldStyle={styles.messageInput}
                      />
                    </View>
                  </View>

                  <ButtonV2
                    {...getTestId(
                      'ButtonV2.ef872469-ef0e-4cde-95af-63a4799557db'
                    )}
                    disabled={
                      values.description.length < descriptionMinLength() ||
                      isSubmitting
                    }
                    label={t('Submit.Button')}
                    action={handleSubmit}
                  />
                </FormBody>
              );
            }}
          </Form>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

export default AddingLocal2;

const styles = StyleSheet.create({
  messageInputArea: {
    height: 140,
  },
  messageInput: {
    height: 120,
  },
});
