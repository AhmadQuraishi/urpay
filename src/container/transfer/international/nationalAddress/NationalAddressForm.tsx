import PageContainer from 'src/components/PageContainer';
import { AppHeader } from 'src/components/AppHeaderV2';
import React, { useCallback, useState } from 'react';
import { useNavigation } from '@react-navigation/core';
import { useTranslation } from 'react-i18next';
import { Platform, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FormBody, MultiStepFlowContext } from 'src/components';
import getTestId from 'src/util/getTestId';
import {Form} from 'src/components/Form';
import InputField from 'src/components/InputFieldsV2/textInput';
import {Field} from 'formik';
import TextV2 from 'src/components/TextV2';
import style from 'src/container/sendMoney.beneficiaries.create/style';
import {SelectInput} from 'src/components/InputFieldsV2/SelectInput';
import API from 'src/api';
import {SetToast} from 'src/redux/redux.actions';
import {useDispatch, useSelector} from 'react-redux';
import {Util} from 'src/util';
import {getUserConsumerId} from 'src/redux/redux.selectors';
import Button from 'src/components/ButtonV2';
import {useTheme} from 'src/Theme/useTheme';

export default function () {
  const {AppStylesV2} = useTheme();

  const [cityList, setCityList] = useState([]);
  const [loading, setLoading] = useState(false);
  const multiStepContext = React.useContext(MultiStepFlowContext);

  const navigation = useNavigation();
  const dispatch = useDispatch();
  const {t} = useTranslation();

  const userConsumerId = useSelector(getUserConsumerId);

  const handleMapClick = useCallback(() => {
    multiStepContext?.setActiveStep(2);
  }, [multiStepContext]);

  const onSubmit = useCallback(
    async (values) => {
      setLoading(true);
      try {
        // Use city as region in the request
        const response = await API.API_Calls.ConsumerMng.UpdateManualAddress({
          partyId: userConsumerId,
          manualAddress: {
            buildingNumber: values.buildingNo,
            streetName: values.streetName,
            district: values.district,
            city: values.city,
            postalCode: values.postalCode,
            additionalNumber: values.additionalNo,
            country: 'SAU',
            region: values.city, // use city as region
            unitNumber: values.unitNO,
            shortAddress: values.shortAddress || undefined,
          },
        });

        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
        await Util.SharedProcess.GetConsumerDetails(userConsumerId);
        dispatch(SetToast(t('profile.messages.10'), 'success'));
        multiStepContext?.setActiveStep(1);
        // props.closeSuccess();
        // props.refresh();
      } catch (e) {
        dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      } finally {
        setLoading(false);
      }
    },
    [userConsumerId, dispatch, t, multiStepContext]
  );

  React.useEffect(() => {
    setCityList(
      Util.Functions.getStrapiList('005').map((v) => ({
        value: v.name_en,
        label: v.name_en,
      }))
    );
  }, []);

  return (
    <SafeAreaView
      {...getTestId('SafeAreaView.8d407d6d-fa27-4d6f-84fd-eeae88c88a60')}
      style={{
        height: '100%',
        backgroundColor: AppStylesV2.background_default,
      }}
    >
      <Form
        {...getTestId('Form.8d407d6d-fa27-4d6f-84fd-eeae88c88a51')}
        enableReinitialize={true}
        validateSchema={Util.FormValidations.nonEligibleAddress(cityList)}
        initialValues={{
          unitNO:
            manualAddress.unitNumber ||
            multiStepContext?.values?.location?.unitNumber ||
            '',
          city:
            manualAddress.city ||
            multiStepContext?.values?.location?.locality ||
            '',
          district:
            manualAddress.district ||
            multiStepContext?.values?.location?.sublocality ||
            '',
          streetName:
            manualAddress.streetName ||
            multiStepContext?.values?.location?.route ||
            '',
          postalCode:
            manualAddress.postalCode ||
            multiStepContext?.values?.location?.postal_code ||
            '',
          additionalNo:
            manualAddress.additionalNumber ||
            multiStepContext?.values?.location?.street_number ||
            '',
          buildingNo:
            manualAddress.buildingNumber ||
            multiStepContext?.values?.location?.buildingNumber ||
            '',
          shortAddress: manualAddress.shortAddress || '',
        }}
        onSubmit={onSubmit}
      >
        {({ handleSubmit, isSubmitting, isValid }) => {
          return (
            <>
              <AppHeader disableSafeArea 
                {...getTestId('AppHeader.8d407d6d-fa27-4d6f-84fd-eeae88c88a61')}
                bgColor={AppStylesV2.background_default}
                statusBarStyle={'dark-content'}
                headerText={t('Profile.NationalAddress.Header')}
                leftIcon={{
                  icon: 'ArrowLeft',
                  action: navigation.goBack,
                }}
              />
              <PageContainer
                {...getTestId(
                  'PageContainer.8d407d6d-fa27-4d6f-84fd-eeae88c88a62'
                )}
                style={{
                  paddingBottom: Platform.select({
                    ios: 48,
                    android: 60,
                  }),
                }}
                bgColor={AppStylesV2.background_default}
                withBottomPadding={false}
              >
                <FormBody
                  {...getTestId(
                    'FormBody.8d407d6d-fa27-4d6f-84fd-eeae88c88a63'
                  )}
                  handleKeyboard={true}
                  withBottomPadding={true}
                  backgroundColor={AppStylesV2.background_default}
                >
                  <TextV2
                    {...getTestId(
                      'TextV2.8d407d6d-fa27-4d6f-84fd-eeae88c88a63'
                    )}
                    size={16}
                    weight={'light'}
                    align={'left'}
                    style={{
                      marginTop: 20,
                      marginBottom: 36,
                      color: AppStylesV2.content_paragraph,
                    }}
                  >
                    {t('Profile.NationalAddress.Description')}
                  </TextV2>
                  <Field
                    {...getTestId('Field.353b5114-6152-4421-9120-d7f282482355')}
                    name={'buildingNo'}
                    placeholder={t('profile.messages.15')}
                    style={style.fieldStyle}
                    label={t('Profile.NationalAddress.Label1')}
                    keyboardType={'phone-pad'}
                    component={InputField}
                  />
                  <Field
                    {...getTestId('Field.86026432-4057-45c0-b03a-aefbc45d8127')}
                    name={'unitNO'}
                    placeholder={t('profile.messages.16')}
                    style={style.fieldStyle}
                    // options={regionList}
                    keyboardType={'phone-pad'}
                    label={t('Profile.NationalAddress.Label2')}
                    component={InputField}
                  />
                  <Field
                    {...getTestId('Field.b93e513f-343b-4830-8287-2a6fcb9c0f33')}
                    name={'additionalNo'}
                    placeholder={t('profile.messages.17')}
                    keyboardType={'phone-pad'}
                    style={style.fieldStyle}
                    label={t('Profile.NationalAddress.Label3')}
                    component={InputField}
                  />
                  <Field
                    {...getTestId('Field.89e51c01-2f01-4ab8-8b8c-59631e0f479a')}
                    name={'streetName'}
                    placeholder={t('profile.messages.18')}
                    style={style.fieldStyle}
                    label={t('Profile.NationalAddress.Label4')}
                    component={InputField}
                  />
                  <Field
                    {...getTestId('Field.798e3c8f-356c-4c65-83ee-66533296975e')}
                    name={'district'}
                    placeholder={t('profile.messages.19')}
                    style={style.fieldStyle}
                    label={t('Profile.NationalAddress.Label5')}
                    component={InputField}
                  />
                  <Field
                    {...getTestId('Field.d02c4726-d2e2-4b73-acbe-56c59dcfdbcf')}
                    name={'city'}
                    type={'searchable'}
                    placeholder={t('profile.messages.20')}
                    style={style.fieldStyle}
                    options={cityList}
                    label={t('Profile.NationalAddress.Label6')}
                    component={SelectInput}
                  />
                  <Field
                    {...getTestId('Field.1b4adf9f-e3d1-45ae-9916-f12c44fc4f84')}
                    name={'postalCode'}
                    placeholder={t('profile.messages.21')}
                    style={style.fieldStyle}
                    keyboardType={'phone-pad'}
                    label={t('Profile.NationalAddress.Label7')}
                    component={InputField}
                  />
                  <Field
                    {...getTestId('Field.798e3c8f-356c-4c65-83ee-66533296975e')}
                    name={'shortAddress'}
                    placeholder={t('Profile.NationalAddress.Label8')}
                    style={style.fieldStyle}
                    label={t('Profile.NationalAddress.Label8')}
                    component={InputField}
                  />
                </FormBody>
              </PageContainer>
              <View
                {...getTestId('View.8d407d6d-fa27-4d6f-84fd-eeae88c88a68')}
                style={{
                  width: '100%',
                  alignItems: 'center',
                  flex: 0,
                  backgroundColor: 'transparent',
                  position: 'absolute',
                  bottom: Platform.select({
                    ios: 24,
                    android: 0,
                  }),
                  paddingHorizontal: 30,
                  paddingVertical: 10,
                }}
              >
                {Util.Functions.isEligibleForSPL() ? null : (
                  <Button
                    {...getTestId(
                      'Button.8d407d6d-fa27-4d6f-84fd-eeae88c88a70'
                    )}
                    label={t('SelectLocationonMap.Button')}
                    type={'secondary'}
                    containerStyle={{width: '100%', marginVertical: 10}}
                    action={handleMapClick}
                  />
                )}
                <Button
                  {...getTestId('Button.8d407d6d-fa27-4d6f-84fd-eeae88c88a69')}
                  label={t('Save.Button')}
                  containerStyle={{width: '100%'}}
                  action={handleSubmit}
                  loading={isSubmitting || loading}
                  disabled={isSubmitting || !isValid || loading}
                />
              </View>
            </>
          );
        }}
      </Form>
    </SafeAreaView>
  );
}
