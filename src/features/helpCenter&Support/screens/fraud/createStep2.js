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
import {useTheme} from 'src/Theme/useTheme';
import {descriptionLengthLimit, descriptionMinLength} from '../../constants';

const CreateStep2 = (props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const dispatch = useDispatch();
  const openModal = React.useRef();
  const submitHandler = async (values) => {
    try {
      const response = await API.API_Calls.HelpCenterAndSupport.createCase({
        classificationCode: multiStepContext.state.classificationCode,
        caseDescription: values.description,
        attributes: [{key: 'reasonOfRequest', value: values.description}],
      });
      if (response.withError === true) {
        if (response.errorCode === 'E219033') {
          openModal.current?.open();
        } else {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        }
      } else {
        multiStepContext.setContextState({
          step: 2,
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
      {...getTestId('View.8337865b-d82f-4488-9dfc-7a116623f60c')}
      style={{
        height: '100%',
      }}>
      <View
        {...getTestId('View.4e087957-d4cc-45e5-a458-66220066dc4c')}
        style={{padding: AppStylesV2.page_padding}}>
        <TextV2
          {...getTestId('TextV2.c3d491c6-0d17-496d-af19-123a3e614337')}
          size={24}
          color={AppStylesV2.content_heading}>
          {t('Help&Sup.Create.Section')}
        </TextV2>
      </View>

      <View
        {...getTestId('View.17a27435-b90a-4c58-881c-183d0eb3902f')}
        style={{
          flex: 1,
          backgroundColor: AppStylesV2.background_default,
        }}>
        <Form
          {...getTestId('Form.93fac9ed-e5a1-4ce8-af13-6c332d9bd5fa')}
          initialValues={{description: ''}}
          onSubmit={submitHandler}
          enableReinitialize={true}>
          {({handleSubmit, isSubmitting, values, setFieldValue, isLoading}) => {
            return (
              <FormBody
                {...getTestId('FormBody.d0de640d-fb11-492f-87c9-f09cf6308958')}
                handleKeyboard={true}
                handlebackgroundColor={false}
                backgroundColor={AppStylesV2.background_default}
                containerStyle={{
                  justifyContent: 'space-between',
                  flex: 0.8,
                  paddingBottom: 20,
                }}>
                <Field
                  {...getTestId('Field.9f4b05b4-5b6a-44c5-a6cc-6eae48f21164')}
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
                    'ButtonV2.66c083b0-966e-495d-83b6-84f9369ee79c'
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
        {...getTestId('DuplicateModal.09e8ab11-ab15-4f6c-98b9-c7e5afd64e66')}
        ref={openModal}
      />
    </View>
  );
};

export default CreateStep2;

const styles = StyleSheet.create({
  messageInputArea: {
    height: 140,
  },
  messageInput: {
    height: 120,
  },
});
