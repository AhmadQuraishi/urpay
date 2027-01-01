import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {TouchableOpacity, View} from 'react-native';
import {AppHeader} from '../../components/AppHeaderV2';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import TextV2 from '../../components/TextV2';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import ButtonV2 from '../../components/ButtonV2';
import {useDispatch} from 'react-redux';
import {SetIsTabsShowing, setLoyaltyDetails} from 'urpay/redux/redux.actions';
import {Form} from '../../components/Form';
import {Util} from '../../util';
import FormBody from '../../components/FormBody';
import {Field} from 'formik';
import InputField from '../../components/InputFieldsV2/textInput';
import {CheckBoxV2} from '../../components/CheckboxV2';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {PrivateRoutes as PRV_Routes} from '../../routes/RoutesList';
import {useTheme} from 'src/Theme/useTheme';
import TermsAndConditions from 'src/features/authentication/registration/components/termsAndConditions';

function OnBoardingLoyalty(props) {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [isActive, setIsActive] = React.useState(false);
  const [isTermAndConditionOpen, setIsTermAndConditionOpen] =
    React.useState(false);
  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
  }, []);

  const submitHandler = async (values) => {
    if (isActive === false) {
      return dispatch(
        SetToast('You Should accept the terms & Conditions', 'danger')
      );
    }
    try {
      const response = await API.API_Calls.Loyalty.enrollmentUser({
        loyaltyEmail: values.email.trim().toLowerCase(),
        termsAndConditions: 'Y',
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      } else {
        dispatch(setLoyaltyDetails(response.body));
        navigation.navigate(PRV_Routes.LOYALTY.MAINPAGE);
        dispatch(SetToast(t('Mokafaa.Dash.SuccessMsg'), 'success'));
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  };

  const toggleTermsAndConditions = () => {
    console.log('here open terms and conditions');
    setIsTermAndConditionOpen(!isTermAndConditionOpen);
  };

  const disableNextButton = (isValid, values) => {
    if (Object.keys(values).length == 2) {
      if (!isValid || !isActive) {
        return true;
      } else {
        return false;
      }
    } else {
      return true;
    }
  };

  return (
    <View
      {...getTestId('View.432e05ae-d328-422a-8ea9-415b68bd73a7')}
      style={{
        flex: 1,
        backgroundColor: AppStylesV2.background_default,
      }}>
      <AppHeader
        headerText={t('Mokafaa.GetStarted.Header')}
        bgColor={AppStylesV2.background_default}
        rightIcon={[
          {
            icon: 'Cancel',
            action: () => navigation.navigate(PRV_Routes.DASHBOARD.DASHBOARD),
          },
        ]}
        leftIcon={{
          icon: 'ArrowLeft',
          action: () => navigation.goBack(),
        }}
        // style={{paddingTop: StatusBar.currentHeight}}
      />
      <View
        {...getTestId('View.b3fc56fb-8137-48b1-b9bf-b2040e80ec8f')}
        style={{padding: AppStylesV2.page_padding, flex: 0.9}}>
        <TextV2
          {...getTestId('TextV2.f6e6555d-639d-45f1-854b-0f3749dcbe64')}
          size={24}
          weight={'regular'}
          color={AppStylesV2.content_heading}>
          {t('Mokafaa.Enroll1.Section')}
        </TextV2>
        <PageSpace
          {...getTestId('PageSpace.233e3c0a-3f26-4c33-8453-b2ddc7ece803')}
        />
        <Form
          {...getTestId('Form.e43a4014-5e28-4058-8a81-a6e4541ae579')}
          validateSchema={Util.FormValidations.loyaltyOnboarding}
          enableReinitialize={true}
          initialValues={{}}
          onSubmit={submitHandler}>
          {({handleSubmit, isSubmitting, setFieldValue, values, isValid}) => {
            return (
              <FormBody
                {...getTestId('FormBody.d3af6d96-448a-493f-a269-5a6374eb3584')}
                backgroundColor={'transparent'}
                handleKeyboard={true}
                withBottomPadding={false}
                withScroll={false}
                withPagePadding={false}
                containerStyle={{
                  height: '100%',
                  justifyContent: 'space-between',
                }}>
                <View
                  {...getTestId('View.3938adb8-b764-4e67-9c31-e3be2a345d95')}>
                  <Field
                    {...getTestId('Field.c5c43b96-5ba8-4f9e-8a6e-22dd16b0b7dc')}
                    name={'email'}
                    component={InputField}
                    keyboardType={'email-address'}
                    label={t('Mokafaa.Enroll1.Lable1')}
                    contextMenuHidden={true}
                    type={'text'}
                    // style={{marginBottom: 20}}
                    returnKeyType={'done'}
                    selection={false}
                  />
                  <PageSpace
                    {...getTestId(
                      'PageSpace.8a2f6658-b1fa-43a2-987c-4d9aba321f43'
                    )}
                    size={16}
                  />
                  <Field
                    {...getTestId('Field.f017f9ec-ac5e-4d2d-8c26-3ce0645e323d')}
                    name={'confirmEmail'}
                    component={InputField}
                    keyboardType={'email-address'}
                    label={t('Mokafaa.Enroll1.Lable2')}
                    // style={{marginBottom: 20}}
                    contextMenuHidden={true}
                    returnKeyType={'done'}
                  />
                </View>
                <View
                  {...getTestId('View.2ffe7490-4b65-44cc-945c-f4962ec12e82')}>
                  <View
                    {...getTestId('View.5297fd56-a519-4a8f-b2bc-8f77c198b569')}
                    style={{
                      alignItems: 'flex-start',
                      flexDirection: 'row',
                      alignSelf: 'flex-start',
                      marginBottom: 16,
                    }}>
                    <CheckBoxV2
                      {...getTestId(
                        'CheckBoxV2.20aa4631-0171-4262-af3b-7e08a953342d'
                      )}
                      onClick={() => setIsActive(!isActive)}
                      id={'termsAndConditions'}
                      isActive={isActive}
                    />
                    <TextV2
                      {...getTestId(
                        'TextV2.9856ee81-ec23-41e4-978f-f0d0a8875598'
                      )}
                      size={14}
                      color={AppStylesV2.content_heading}
                      style={{
                        alignItems: 'center',
                        alignContent: 'center',
                        marginStart: 10,
                      }}>
                      {t('Accept.Label')}
                    </TextV2>
                    <TouchableOpacity
                      {...getTestId(
                        'TouchableOpacity.0020f87c-6bc3-4ae4-9298-44d104f43d71'
                      )}
                      onPress={() => setIsTermAndConditionOpen(true)}
                      style={{
                        alignItems: 'center',
                        alignContent: 'center',
                      }}>
                      <TextV2
                        {...getTestId(
                          'TextV2.dec24254-1029-4697-afdb-24f635b28941'
                        )}
                        size={14}
                        color={AppStylesV2.content_action_light}
                        style={{
                          alignItems: 'center',
                          alignContent: 'center',
                        }}>
                        {t('TNC.Button2')}
                      </TextV2>
                    </TouchableOpacity>
                  </View>
                  <View
                    {...getTestId('View.a7ed0ac6-1e5a-4bc5-ae51-71d5ac480a30')}
                    style={{height: 70}}>
                    <ButtonV2
                      {...getTestId(
                        'ButtonV2.28e3d816-f6c8-4147-8303-bfcaf9b83c60'
                      )}
                      label={t('General.Next')}
                      action={handleSubmit}
                      loading={isSubmitting}
                      type={'primary'}
                      style={{marginTop: 24}}
                      disabled={disableNextButton(isValid, values)}
                    />
                  </View>
                </View>
              </FormBody>
            );
          }}
        </Form>
      </View>
      <TermsAndConditions
        {...getTestId(
          'TermsAndConditions.290b3945-b3e3-4e4e-9013-444d56cbb5c8'
        )}
        isTermAndConditionOpen={isTermAndConditionOpen}
        toggle={toggleTermsAndConditions}
        setHasConsented={(val) => setIsActive(val)}
        source={'terms'}
      />
    </View>
  );
}

export default OnBoardingLoyalty;
