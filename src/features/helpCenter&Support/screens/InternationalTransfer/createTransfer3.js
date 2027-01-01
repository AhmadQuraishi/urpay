import getTestId from 'urpay/utils/getTestId';
import React, {useRef, useState} from 'react';
import {
  Keyboard,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import TextV2 from 'src/components/TextV2';
import {PageSpace} from 'src/components/PageSpace/pageSpace';
import ButtonV2 from 'src/components/ButtonV2';
import RadioButton from 'src/components/InputFieldsV2/RadioButton';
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
import {Util} from 'src/util';
import DuplicateModal from 'src/features/helpCenter&Support/components/duplicateModal';
import {useTheme} from 'src/Theme/useTheme';
import {
  descriptionLengthLimit,
  descriptionMinLength,
  TICKET_CLASSIFICATION_CODES,
} from '../../constants';

const CreateTransfer3 = (props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const openModal = useRef(null);
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const {deliveryOption, flow, transactionStatus} = multiStepContext.state;
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [selectedButton, setSelectedButton] = React.useState(null);
  const selectButton = (buttonName, classificationCode) => {
    setSelectedButton(buttonName);
  };

  const submitHandler = async (values) => {
    const classification = getClassificationCode();
    if (classification === 'AVAILABLE')
      return dispatch(SetToast(t('Help.Available.Error'), 'danger'));
    try {
      const response = await API.API_Calls.HelpCenterAndSupport.createCase({
        classificationCode: classification,
        caseDescription: values.description,
        attributes: [
          {
            key: 'TransactionId',
            value: multiStepContext.state.transactionData?.id,
          },
        ],
      });
      if (response.withError === true) {
        if (response.errorCode === 'E219033') {
          openModal.current.open();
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

  function getClassificationCode() {
    const isInternationalTransfer = 'cancel' === selectedButton;

    switch (deliveryOption) {
      case 'DIRECT_TO_ACCT':
        if (isInternationalTransfer) {
          if (
            transactionStatus === 'AVAILABLE' ||
            transactionStatus === 'AVAIL'
          ) {
            return 'AVAILABLE';
          } else {
            return TICKET_CLASSIFICATION_CODES.INTERNATIONAL_TRANSFER
              .CANCEL_THE_TRANSACTION;
          }
        } else {
          return 'NIND002';
        }

      case 'WILL_CALL': // Cash pickup
        if (isInternationalTransfer) {
          if (
            transactionStatus === 'AVAILABLE' ||
            transactionStatus === 'AVAIL'
          ) {
            return 'AVAILABLE';
          } else {
            return TICKET_CLASSIFICATION_CODES.INTERNATIONAL_TRANSFER
              .CANCEL_THE_TRANSACTION;
          }
        } else {
          return transactionStatus === 'PRCSS' ||
            transactionStatus === 'PROCESSING'
            ? 'NPAY_MONEY_GRAM_REVERSAL'
            : 'NPAY_MONEY_GRAM';
        }

      case 'BANK_DEPOSIT': // Direct To Account
        if (isInternationalTransfer) {
          if (
            transactionStatus === 'AVAILABLE' ||
            transactionStatus === 'AVAIL'
          ) {
            return 'AVAILABLE';
          } else {
            return TICKET_CLASSIFICATION_CODES.INTERNATIONAL_TRANSFER
              .CANCEL_THE_TRANSACTION;
          }
        } else {
          return transactionStatus === 'PRCSS' ||
            transactionStatus === 'PROCESSING'
            ? 'NPAY_MONEY_GRAM_REVERSAL_2'
            : 'NPAY_MONEY_GRAM_2';
        }

      default:
        return 'AVAILABLE';
    }
  }

  return (
    <TouchableWithoutFeedback
      {...getTestId(
        'TouchableWithoutFeedback.4dd445c2-2ace-489b-b913-f8f29044ca8e'
      )}
      onPress={Keyboard.dismiss}>
      <View
        {...getTestId('View.bf6a50a8-9ae9-41eb-a9c1-d82bdfc9c398')}
        style={{
          height: '100%',
          paddingBottom: 29,
        }}>
        <PageSpace
          {...getTestId('PageSpace.b956906b-02c4-4953-9960-8c97aa4c6008')}
        />
        <View
          {...getTestId('View.3e4a51a7-53ed-4e62-8683-9a77297a27e5')}
          style={{alignItems: 'flex-start', paddingHorizontal: 15}}>
          <TextV2
            {...getTestId('TextV2.68d239ca-2f0d-4271-8b84-ba847df6a0f3')}
            size={24}
            color={AppStylesV2.content_heading}>
            {t('HelpSupport.Selection.Section1')}
          </TextV2>
          <PageSpace
            {...getTestId('PageSpace.21c4fd98-e3b1-4763-aa04-a735786537dc')}
          />
          <View style={{alignSelf: 'stretch'}}>
            <RadioButton
              {...getTestId('RadioButton.61435d8f-9352-4117-b012-79ba10e9a7ba')}
              value={selectedButton}
              onChange={(id) => selectButton(id)}
              withShadow={true}
              type={'filled'}
              disabled={false}
              options={[
                {label: t('HelpSupport.Selection.Option1'), value: 'continue'},
                {label: t('HelpSupport.Selection.Option2'), value: 'cancel'},
              ]}
            />
          </View>
        </View>
        <View
          {...getTestId('View.358a0429-9c13-4604-a073-3c374d0ca41f')}
          style={{padding: 10, paddingHorizontal: AppStylesV2.page_padding}}>
          <TextV2
            {...getTestId('TextV2.f41ca46d-1a83-4f12-a449-966a3a32eaa4')}
            size={24}
            color={AppStylesV2.content_heading}>
            {t('Help&Sup.Create.Section')}
          </TextV2>
        </View>

        <View
          {...getTestId('View.9ea8c7c2-ab50-4ddf-a78a-5e3e150174ea')}
          style={{
            flex: 1,
            backgroundColor: AppStylesV2.background_default,
          }}>
          <Form
            {...getTestId('Form.987ba4b8-7693-4b3a-87ad-e9fdecf85423')}
            initialValues={{description: ''}}
            onSubmit={submitHandler}
            enableReinitialize={true}>
            {({
              handleSubmit,
              isSubmitting,
              values,
              setFieldValue,
              isLoading,
            }) => {
              return (
                <FormBody
                  {...getTestId(
                    'FormBody.b97dd0c0-41a9-4fc2-ab38-4a8fb2473e85'
                  )}
                  handleKeyboard={true}
                  handlebackgroundColor={false}
                  backgroundColor={AppStylesV2.background_default}
                  containerStyle={{
                    justifyContent: 'space-between',
                    flex: 1,
                    paddingBottom: 0,
                  }}>
                  <Field
                    {...getTestId('Field.0db4869b-6af9-4878-a08f-b01820c399a1')}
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
                      'ButtonV2.5b991639-5472-4d77-8f6b-8a4ce77edcff'
                    )}
                    disabled={
                      values.description.length < descriptionMinLength() ||
                      !selectedButton ||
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
          {...getTestId('DuplicateModal.36ab770f-a6bc-482f-92dd-29cb8a78b1b2')}
          ref={openModal}
        />
      </View>
    </TouchableWithoutFeedback>
  );
};

export default CreateTransfer3;

const styles = StyleSheet.create({
  messageInputArea: {
    height: 140,
  },
  messageInput: {
    height: 120,
  },
});
