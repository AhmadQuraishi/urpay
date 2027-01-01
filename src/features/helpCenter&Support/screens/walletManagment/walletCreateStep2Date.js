import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {StyleSheet, View} from 'react-native';
import TextV2 from 'src/components/TextV2';
import {PageSpace} from 'src/components/PageSpace/pageSpace';
import ButtonV2 from 'src/components/ButtonV2';
import {MultiStepFlowContext} from 'src/components/MultiStepFlow/multiStepFlow';
import InputField from 'src/components/InputFieldsV2/textInput';
import FormBody from 'src/components/FormBody';
import {Field} from 'formik';
import {Form} from 'src/components/Form';
import API from 'src/api';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {DatePicker} from 'src/components/InputFieldsV2/datePicker';
import {Util} from 'src/util';
import {useTranslation} from 'react-i18next';
import DuplicateModal from 'src/features/helpCenter&Support/components/duplicateModal';
import {useTheme} from 'src/Theme/useTheme';
import {descriptionLengthLimit, descriptionMinLength} from '../../constants';

const WalletCreateStepDate = (props) => {
  const {AppStylesV2} = useTheme();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const {t} = useTranslation();
  const openModal = React.useRef();
  const dispatch = useDispatch();
  const submitHandler = async (values) => {
    try {
      const response = await API.API_Calls.HelpCenterAndSupport.createCase({
        classificationCode: multiStepContext.state.classificationCode,
        caseDescription: values.description,
        attributes: [
          {key: 'errorMessage', value: values?.errorMessage},
          {key: 'issueDate', value: values.date},
          {key: 'issueDetails', value: values.description},
        ],
      });
      if (response.withError === true) {
        if (response.errorCode === 'E219033') {
          openModal.current?.open();
        } else {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        }
      } else {
        multiStepContext.setContextState({
          step: multiStepContext.state.step + 1,
          caseNumber: response?.body?.body?.caseNumber,
        });
      }
    } catch (e) {
      if (e.errorCode === 'E219033') {
        openModal.current?.open();
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      }
    }
  };

  // TODO: DON'T FORGET TO ADD THE VALIDATION KEYS
  return (
    <View
      {...getTestId('View.327d52a7-4ab1-4a0d-ba80-1d3738542384')}
      style={{
        height: '100%',
        paddingBottom: 29,
      }}>
      <View
        {...getTestId('View.1fc9d0e6-b0e4-4947-8a26-b4f17c0126b4')}
        style={{padding: AppStylesV2.page_padding}}>
        <TextV2
          {...getTestId('TextV2.5c65783a-7c40-4d59-8cae-09c6389e7513')}
          size={24}
          color={AppStylesV2.content_heading}>
          {t('Help.Inactive.Section1')}
        </TextV2>
      </View>

      <View
        {...getTestId('View.fd69f71c-f801-4f74-b37a-17e6e99e6c90')}
        style={{
          flex: 1,
          backgroundColor: AppStylesV2.background_default,
        }}>
        <Form
          {...getTestId('Form.468a8155-dd96-41c7-9d28-100c61667eb6')}
          initialValues={{description: '', date: '', errorMessage: ''}}
          onSubmit={submitHandler}
          validateSchema={Util.FormValidations.ticketValidationSchema}
          validateOnMount={true}
          enableReinitialize={true}>
          {({
            handleSubmit,
            isSubmitting,
            values,
            setFieldValue,
            isValid,
            validateForm,
          }) => {
            React.useEffect(() => {
              validateForm(); // Manually trigger validation on mount
            }, [validateForm]);
            return (
              <FormBody
                {...getTestId('FormBody.bb2178f3-712e-4e93-85a6-75471b6a3197')}
                handleKeyboard={true}
                handlebackgroundColor={false}
                backgroundColor={AppStylesV2.background_default}
                containerStyle={{
                  flex: 1,
                  paddingBottom: 0,
                  justifyContent: 'space-between',
                }}>
                <View
                  {...getTestId('View.34651fcc-599a-4dae-98e9-cb39baeb39a1')}>
                  <Field
                    {...getTestId('Field.83fb8ef3-b25b-43e6-b05d-0c2bfa9d8cdb')}
                    name={'date'}
                    label={t('Help.Inactive.Label1')}
                    component={DatePicker}
                    keyboardType={'default'}
                    maxAllowed={new Date()}
                    onChange={(value) => {
                      setFieldValue('date', value);
                    }}
                  />

                  <PageSpace
                    {...getTestId(
                      'PageSpace.65039d99-d6ea-4de6-99c3-2083687cc6dc'
                    )}
                  />
                  <Field
                    {...getTestId('Field.68c0a364-6311-499d-ac47-7f28cea378a7')}
                    name={'errorMessage'}
                    label={t('Help.Inactive.Label2')}
                    component={InputField}
                    keyboardType={'default'}
                    maxLength={500}
                  />

                  <View
                    {...getTestId('View.78273e81-34cf-433b-bdcd-5c083b93cc05')}>
                    <PageSpace
                      {...getTestId(
                        'PageSpace.1889d1c0-94e9-4916-9694-84f6a6e25424'
                      )}
                    />
                    <TextV2
                      {...getTestId(
                        'TextV2.32d262f4-8670-413a-a803-f5bca7eab300'
                      )}
                      size={24}
                      color={AppStylesV2.content_heading}>
                      {t('Help.Inactive.Section2')}
                    </TextV2>
                    <PageSpace
                      {...getTestId(
                        'PageSpace.bcfdcac7-dae3-4369-b190-8f8f6507520f'
                      )}
                    />
                    <Field
                      {...getTestId(
                        'Field.50973190-df4a-44e8-ba7a-660ec2319de3'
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
                    'ButtonV2.e98debda-8353-4f48-85da-55ba211d5c5d'
                  )}
                  disabled={
                    values.description.length < descriptionMinLength() ||
                    isSubmitting
                  }
                  loading={isSubmitting}
                  label={t('Submit.Button')}
                  action={handleSubmit}
                />
              </FormBody>
            );
          }}
        </Form>
      </View>
      <DuplicateModal
        {...getTestId('DuplicateModal.bb93081f-ff16-4da3-affe-3b16cdeab560')}
        ref={openModal}
      />
    </View>
  );
};

export default WalletCreateStepDate;

const styles = StyleSheet.create({
  messageInputArea: {
    height: 140,
  },
  messageInput: {
    height: 120,
  },
});
