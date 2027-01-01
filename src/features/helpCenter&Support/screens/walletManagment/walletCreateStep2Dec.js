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
import remoteConfig from 'urpay/utils/remoteConfig';
import {descriptionLengthLimit, descriptionMinLength} from '../../constants';

const WalletCreateStep2Desc = (props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const navigation = useNavigation();
  const openModal = React.useRef();
  const dispatch = useDispatch();
  const {helpAndSupport} = remoteConfig.getGeneralConfig();
  const submitHandler = async (values) => {
    try {
      const response = await API.API_Calls.HelpCenterAndSupport.createCase({
        classificationCode: multiStepContext.state.classificationCode,
        caseDescription: values.description,
        attributes: [],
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
      {...getTestId('View.263147d4-8b52-4d89-9fc5-d34a4fee519e')}
      style={{
        height: '100%',
        paddingBottom: 29,
      }}>
      <View
        {...getTestId('View.4c3b3878-d20a-47ef-9178-2105881dea89')}
        style={{padding: AppStylesV2.page_padding}}>
        <TextV2
          {...getTestId('TextV2.34be9d29-8c4e-496e-a84a-a9de3308a801')}
          size={24}
          color={AppStylesV2.content_heading}>
          {t('Help&Sup.Create.Section')}
        </TextV2>
      </View>

      <View
        {...getTestId('View.1877f469-fe84-49cf-abe5-dd542d8b4884')}
        style={{
          flex: 1,
          backgroundColor: AppStylesV2.background_default,
        }}>
        <Form
          {...getTestId('Form.853d72a4-b7bd-4609-be77-f9cb03eb4301')}
          initialValues={{description: ''}}
          onSubmit={submitHandler}
          enableReinitialize={true}>
          {({handleSubmit, isSubmitting, values, setFieldValue}) => {
            return (
              <FormBody
                {...getTestId('FormBody.43a7a3bb-bc96-4f98-99a9-cb91ba06889f')}
                handleKeyboard={true}
                handlebackgroundColor={false}
                backgroundColor={AppStylesV2.background_default}
                containerStyle={{
                  justifyContent: 'space-between',
                  flex: 1,
                  paddingBottom: 0,
                }}>
                <Field
                  {...getTestId('Field.cee5c38e-2ba9-4872-8840-0de86db19e1f')}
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
                    'ButtonV2.f8f34781-89f5-4cb8-af60-1d57e689940a'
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
      </View>
      <DuplicateModal
        {...getTestId('DuplicateModal.44f90b44-b0d3-40fc-ba8d-5dcd99ca6bdb')}
        ref={openModal}
      />
    </View>
  );
};

export default WalletCreateStep2Desc;

const styles = StyleSheet.create({
  messageInputArea: {
    height: 140,
  },
  messageInput: {
    height: 120,
  },
});
