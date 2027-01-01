import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {StyleSheet, View} from 'react-native';
import PageContainer from 'src/components/PageContainer';
import {AppHeader} from 'src/components/AppHeaderV2';
import TextV2 from 'src/components/TextV2';
import {PageSpace} from 'src/components/PageSpace/pageSpace';
import ButtonV2 from 'src/components/ButtonV2';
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
import {PrivateRoutes} from 'src/routes/RoutesList';
import {useTheme} from 'src/Theme/useTheme';
import {
  descriptionLengthLimit,
  descriptionMinLength,
  HELP_CENTER_ROUTES,
} from '../constants';

const CreateSupportTicket = (props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const openModal = React.useRef();
  const dispatch = useDispatch();
  const {
    classificationCode,
    code,
    attributes: receivedAttributes,
  } = props.route?.params;
  const submitHandler = async (values) => {
    try {
      // Transform attributes object into array of key-value pairs
      const attributes = receivedAttributes
        ? Object.entries(receivedAttributes)?.map?.(([key, value]) => ({
            key: key,
            value: `${value}`,
          }))
        : [];

      const response = await API.API_Calls.HelpCenterAndSupport.createCase({
        classificationCode: classificationCode || code,
        caseDescription: values.description,
        attributes: attributes,
      });
      if (response.withError === true) {
        if (response.errorCode === 'E219033') {
          openModal.current?.open();
        } else {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        }
      } else {
        // success page
        navigation.navigate(HELP_CENTER_ROUTES.success, {
          caseNumber: response?.body?.body?.caseNumber,
        });
      }
    } catch (error) {
      if (error.errorCode === 'E219033') {
        openModal.current?.open();
      } else {
        dispatch(SetToast(API.getErrorMessage(error.errorCode), 'danger'));
      }
    }
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.2662b55c-319e-47d2-9606-1a10284a43f9')}
      withPadding={true}
      withBottomPadding={false}
      bgColor={AppStylesV2.background_default}>
      <AppHeader
        headerText={t('Help&Sup.Create.Header')}
        headerColor={AppStylesV2.content_inverted}
        bgColor={'transparent'}
        headerTextStyle={{color: AppStylesV2.content_heading}}
        style={{paddingRight: 0, paddingLeft: 0}}
        rightIcon={[
          {
            icon: 'Cancel',
            action: () =>
              navigation.navigate(HELP_CENTER_ROUTES.HELP_CENTER_DASHBOARD),
          },
        ]}
        leftIcon={{
          icon: 'ArrowLeft',
          action: () => navigation.goBack(),
        }}
      />
      <View
        style={styles.container}
        {...getTestId('View.2662b55c-b2a7-13de-9606-1a10284a43f9')}>
        <PageSpace
          {...getTestId('PageSpace.1eb61985-0bde-411a-adbf-0c091b68553d')}
          size={20}
        />
        <TextV2
          {...getTestId('TextV2.34be9d29-8c4e-496e-a84a-a9de3308a801')}
          size={24}
          color={AppStylesV2.content_heading}>
          {t('Help&Sup.Create.Section')}
        </TextV2>
        <PageSpace
          {...getTestId('PageSpace.1eb61985-0bde-411a-adbf-0c091b68553d')}
          size={20}
        />

        <View
          {...getTestId('View.1877f469-fe84-e2ed-abe5-dd542d8b4884')}
          style={{
            flex: 1,
            backgroundColor: AppStylesV2.background_default,
          }}>
          <Form
            {...getTestId('Form.853d72a4-b7bd-4609-be77-f9ef4aeb4301')}
            initialValues={{description: ''}}
            onSubmit={submitHandler}
            enableReinitialize={true}>
            {({handleSubmit, isSubmitting, values, setFieldValue}) => {
              return (
                <FormBody
                  {...getTestId(
                    'FormBody.43a7a3bb-bc96-4f98-99a9-cb93ce46889f'
                  )}
                  handleKeyboard={true}
                  handlebackgroundColor={false}
                  backgroundColor={AppStylesV2.background_default}
                  containerStyle={{
                    justifyContent: 'space-between',
                    flex: 1,
                    paddingHorizontal: 0,
                    paddingBottom: 0,
                  }}>
                  <View>
                    <Field
                      {...getTestId(
                        'Field.cee5c38e-2ba9-3a22-8840-0de86db19e1f'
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
      </View>
      <DuplicateModal
        {...getTestId('DuplicateModal.44f93f44-b0d3-40fc-ba8d-5df34eca6bdb')}
        ref={openModal}
      />
    </PageContainer>
  );
};

export default CreateSupportTicket;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 29,
  },
  messageInputArea: {
    height: 140,
  },
  messageInput: {
    height: 120,
  },
});
