import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {StyleSheet, View} from 'react-native';
import TextV2 from 'src/components/TextV2';
import ButtonV2 from 'src/components/ButtonV2';
import {MultiStepFlowContext} from 'src/components/MultiStepFlow/multiStepFlow';
import InputField from 'src/components/InputFieldsV2/textInput';
import FormBody from 'src/components/FormBody';
import {Field} from 'formik';
import {Form} from 'src/components/Form';
import API from 'src/api';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTranslation} from 'react-i18next';
import DuplicateModal from 'src/features/helpCenter&Support/components/duplicateModal';
import {Util} from 'src/util';
import {useTheme} from 'src/Theme/useTheme';
import {
  descriptionLengthLimit,
  descriptionMinLength,
  TICKET_CLASSIFICATION_CODES,
} from '../../constants';

const CardListCreate3 = (props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const openModal = React.useRef();
  const dispatch = useDispatch();
  const submitHandler = async (values) => {
    try {
      const response = await API.API_Calls.HelpCenterAndSupport.createCase({
        classificationCode:
          typeof multiStepContext.state.selected === 'object'
            ? TICKET_CLASSIFICATION_CODES.CARDS.CAN_NOT_USE_CARD[
                multiStepContext.state?.cardDetails?.cardStatus === '00'
                  ? 'ACTIVE'
                  : 'INACTIVE'
              ]
            : multiStepContext.state.selected,
        caseDescription: values.description,
        attributes: [
          {
            key: 'CardId',
            value:
              multiStepContext.state.cardDetails?.responseCardIdentifier?.vPan,
          },
          {
            key: 'TransactionId',
            value: multiStepContext.state.transactionData?.id,
          },
        ],
      });
      if (response.withError === true) {
        if (response.errorCode === 'E219033') {
          openModal?.current?.open();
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
        openModal.current.open();
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      }
    }
  };
  return (
    <View
      {...getTestId('View.6395a54c-a4a7-4d6a-907d-20c452122140')}
      style={{
        height: '100%',
        paddingBottom: 29,
      }}>
      <View
        {...getTestId('View.1ee608a7-2bed-4ef0-9500-c42229ea802c')}
        style={{padding: AppStylesV2.page_padding}}>
        <TextV2
          {...getTestId('TextV2.9372c2d5-605d-44bc-ae35-50a87ee9096b')}
          size={24}
          color={AppStylesV2.content_heading}>
          {t('Help&Sup.Create.Section')}
        </TextV2>
      </View>

      <View
        {...getTestId('View.8b0c454e-d8b0-4f04-9e3d-39a1c3d3f7bf')}
        style={{
          flex: 1,
          backgroundColor: AppStylesV2.background_default,
        }}>
        <Form
          {...getTestId('Form.077492bf-8519-4753-b7e4-d6b6bda8a1f1')}
          initialValues={{description: ''}}
          onSubmit={submitHandler}
          enableReinitialize={true}>
          {({handleSubmit, isSubmitting, values, setFieldValue, isLoading}) => {
            return (
              <FormBody
                {...getTestId('FormBody.88c3643f-91e0-4919-96bf-3e5f4f52227b')}
                handleKeyboard={true}
                handlebackgroundColor={false}
                backgroundColor={AppStylesV2.background_default}
                containerStyle={{
                  justifyContent: 'space-between',
                  flex: 1,
                  paddingBottom: 0,
                }}>
                <Field
                  {...getTestId('Field.ec60fae4-3811-4384-b085-c41b4eccc50a')}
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

                <ButtonV2
                  {...getTestId(
                    'ButtonV2.e80814ff-f9ef-4d64-973a-44680db8ba3b'
                  )}
                  disabled={
                    values.description.length < descriptionMinLength() ||
                    isSubmitting
                  }
                  label={t('Submit.Button')}
                  action={handleSubmit}
                  loading={isSubmitting}
                />
              </FormBody>
            );
          }}
        </Form>
      </View>
      <DuplicateModal
        {...getTestId('DuplicateModal.a5d83199-fed7-4bd2-816f-9f84672c12dc')}
        ref={openModal}
      />
    </View>
  );
};

export default CardListCreate3;

const styles = StyleSheet.create({
  messageInputArea: {
    height: 140,
  },
  messageInput: {
    height: 120,
  },
});
