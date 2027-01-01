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
import {useNavigation} from '@react-navigation/core';
import API from 'src/api';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {DatePicker} from 'src/components/InputFieldsV2/datePicker';
import {Util} from 'src/util';
import DuplicateModal from 'src/features/helpCenter&Support/components/duplicateModal';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';
import {descriptionLengthLimit, descriptionMinLength} from '../../constants';

const CardTicketCreateDate = (props) => {
  const {AppStylesV2} = useTheme();
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const openModal = React.useRef();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const submitHandler = async (values) => {
    try {
      const response = await API.API_Calls.HelpCenterAndSupport.createCase({
        classificationCode: multiStepContext.state.selected,
        caseDescription: values.description,
        attributes: [
          {
            key: 'CardId',
            value:
              multiStepContext.state.cardDetails?.responseCardIdentifier?.vPan,
          },
          {
            key: 'issueDate',
            value: values.date,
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
      {...getTestId('View.c91203c2-b7d0-4d15-9ae3-9362985004bd')}
      style={{
        height: '100%',
        paddingBottom: 29,
      }}>
      <View
        {...getTestId('View.69685406-efd4-4b64-a3b4-119d126e81ca')}
        style={{padding: AppStylesV2.page_padding}}>
        <TextV2
          {...getTestId('TextV2.3b7bde94-2bb7-418a-a265-75365460b540')}
          size={24}
          color={AppStylesV2.content_heading}>
          {t('Help.CardIssue.Section')}
        </TextV2>
      </View>

      <View
        {...getTestId('View.c3029994-9751-4374-badd-2d6c0b26cb83')}
        style={{
          flex: 1,
          backgroundColor: AppStylesV2.background_default,
        }}>
        <Form
          {...getTestId('Form.940eb9ad-0bf2-4663-b317-5717a61d1fed')}
          initialValues={{description: '', date: ''}}
          onSubmit={submitHandler}
          validateSchema={Util.FormValidations.ticketValidationSchemaCard}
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
              validateForm();
            }, [validateForm]);
            return (
              <FormBody
                {...getTestId('FormBody.fb6cf03d-2bfe-4f70-ad7f-1a7377fdc4b2')}
                handleKeyboard={true}
                handlebackgroundColor={false}
                backgroundColor={AppStylesV2.background_default}
                containerStyle={{
                  flex: 1,
                  paddingBottom: 0,
                  justifyContent: 'space-between',
                }}>
                <View
                  {...getTestId('View.0c2fe248-4243-4cd9-b155-f000085118f6')}>
                  <Field
                    {...getTestId('Field.339e42f8-1a8a-4837-8af7-59a366ac3943')}
                    name={'date'}
                    label={t('Help.CardIssue.Label')}
                    component={DatePicker}
                    keyboardType={'default'}
                    maxAllowed={new Date()}
                    onChange={(value) => {
                      setFieldValue('date', value);
                    }}
                  />

                  <PageSpace
                    {...getTestId(
                      'PageSpace.5ec9dcf6-1097-43ba-ba99-e9ba52575b19'
                    )}
                  />
                  <View
                    {...getTestId('View.3d01875e-f3c0-4620-bc8e-de22f7905eb4')}>
                    <PageSpace
                      {...getTestId(
                        'PageSpace.ff3316bc-9320-4c52-a013-6edc6979c1fd'
                      )}
                    />
                    <TextV2
                      {...getTestId(
                        'TextV2.c7713595-9ecd-4e52-97c2-a13e45da9714'
                      )}
                      size={24}
                      color={AppStylesV2.content_heading}>
                      {t('Help&Sup.Create.Section')}
                    </TextV2>
                    <PageSpace
                      {...getTestId(
                        'PageSpace.d6f63af1-5273-416e-89a1-768eaeb061c3'
                      )}
                    />
                    <Field
                      {...getTestId(
                        'Field.3f2a3a9e-a46b-4f05-80ba-a91a75f17ba3'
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
                    'ButtonV2.b4fd0cd8-a8fc-4861-ad8f-13aebe70a700'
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
        {...getTestId('DuplicateModal.eab6f943-4d61-4fa3-b6a3-0712a79e0807')}
        ref={openModal}
      />
    </View>
  );
};

export default CardTicketCreateDate;

const styles = StyleSheet.create({
  messageInputArea: {
    height: 140,
  },
  messageInput: {
    height: 120,
  },
});
