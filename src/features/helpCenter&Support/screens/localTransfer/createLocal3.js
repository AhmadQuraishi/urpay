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
import {useNavigation} from '@react-navigation/core';
import API from 'src/api';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTranslation} from 'react-i18next';
import DuplicateModal from 'src/features/helpCenter&Support/components/duplicateModal';
import {useTheme} from 'src/Theme/useTheme';
import {descriptionLengthLimit, descriptionMinLength} from '../../constants';

const CreateLocal3 = (props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const openModal = React.useRef();
  const submitHandler = async (values) => {
    const attr =
      multiStepContext.state.flow === 'beneficiary'
        ? {
            key: 'BeneficiaryId',
            value: multiStepContext.state.beneficiaryDetails.item.beneficiaryId,
          }
        : {
            key: 'TransactionId',
            value: multiStepContext.state.transactionData?.id,
          };
    try {
      const response = await API.API_Calls.HelpCenterAndSupport.createCase({
        classificationCode: multiStepContext.state.selected,
        caseDescription: values.description,
        attributes: [attr],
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

  return (
    <View
      {...getTestId('View.15aea6d4-3e08-4c8c-a9ed-1f70b0aa8249')}
      style={{
        height: '100%',
        paddingBottom: 29,
      }}>
      <View
        {...getTestId('View.09009419-0e5e-4bc2-8e05-9c895f3e5a60')}
        style={{padding: AppStylesV2.page_padding}}>
        <TextV2
          {...getTestId('TextV2.4899f83e-93a2-434d-a413-0a5f44987261')}
          size={24}
          color={AppStylesV2.content_heading}>
          {t('Help&Sup.Create.Section')}
        </TextV2>
      </View>

      <View
        {...getTestId('View.77ff09c5-05f3-428a-89da-fd540c58b8b1')}
        style={{
          flex: 1,
          backgroundColor: AppStylesV2.background_default,
        }}>
        <Form
          {...getTestId('Form.08448057-81d6-43e1-846a-d28aa00cd298')}
          initialValues={{description: ''}}
          onSubmit={submitHandler}
          enableReinitialize={true}>
          {({handleSubmit, isSubmitting, values, setFieldValue, isLoading}) => {
            return (
              <FormBody
                {...getTestId('FormBody.7ca55f0e-4459-4ab6-83fb-393765945e0b')}
                handleKeyboard={true}
                handlebackgroundColor={false}
                backgroundColor={AppStylesV2.background_default}
                containerStyle={{
                  justifyContent: 'space-between',
                  flex: 1,
                  paddingBottom: 0,
                }}>
                <Field
                  {...getTestId('Field.3a7bd4a8-cefe-400b-83f5-f3dff70c1321')}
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
                    'ButtonV2.36ff7fc1-5bc7-4733-b0a8-12257fde882b'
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
        {...getTestId('DuplicateModal.18d4e124-0d58-4b92-9eeb-96a7e36ca08a')}
        ref={openModal}
      />
    </View>
  );
};

export default CreateLocal3;

const styles = StyleSheet.create({
  messageInputArea: {
    height: 140,
  },
  messageInput: {
    height: 120,
  },
});
