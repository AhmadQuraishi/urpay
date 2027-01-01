import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useDispatch, useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/native';
import {Field} from 'formik';

import {Form} from '../../components/Form';
import FormBody from '../../components/FormBody';
import style from '../sendMoney.beneficiaries.create/style';
import InputField from '../../components/inputFields/TextInputField';
import {SelectInput} from '../../components/inputFields/SelectInput';

import {Button, PageSpace} from 'urpay/components';
import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {getUserConsumerId} from 'urpay/redux/redux.selectors';
import {UserAddressType} from 'urpay/redux/types';
import i18n from 'i18next';

type Props = {
  addressDetails: AddressCreationDetailsPropType,
  close: () => void,
  onSubmit(values: AddressCreationSubmitValuesType): void,
};
export const AddressUpdateForm = (props: Props) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const userConsumerId = useSelector(getUserConsumerId);

  const [cityList, setCityList] = React.useState([
    {label: 'riyadh', value: 'ru', code: 'RUH'},
  ]);
  const [loading, setLoading] = React.useState(false);
  const {t} = useTranslation();
  const [stateLocation] = React.useState(props.route.params.userLocation);
  //const [stateClose] = React.useState(props.route.params.close);

  React.useEffect(() => {
    getCities();
  }, []);

  const getCities = async () => {
    setCityList(Util.Functions.getStrapiList('005').map(v => ({
      label: i18n.language === 'ar' ? v.name_ar : v.name_en,
      value: v.id,
      ...v,
    })));
  };

  const onSubmit = async (address: UserAddressType) => {
    setLoading(true);

    try {
      const response = await API.API_Calls.ConsumerMng.AddressUpdate({
        consumerId: userConsumerId,
        city: address.city ? cityList.find(v => v.value === address.city)?.code : undefined,
        country: 'SAU',
        unitNumber: address.unitNO ? address.unitNO : undefined,
        streetName: address.streetName ? address.streetName : undefined,
        postalCode: address.postalCode ? address.postalCode : undefined,
        district: address.district ? address.district : undefined,
        buildingNumber: address.buildingNo ? address.buildingNo : undefined,
        additionalNumber: address.additionalNo
          ? address.additionalNo
          : undefined,
      });

      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        closeModal();
        return;
      }
      await Util.SharedProcess.GetConsumerDetails(userConsumerId);
      dispatch(SetToast(t('profile.messages.10'), 'success'));
      closeModal();
      // props.closeSuccess();
      // props.refresh();
    } catch (e) {
      closeModal();
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
      console.error(e);
    } finally {
      setLoading(true);
    }
  };

  const closeModal = () => {
    //stateClose();
    navigation.goBack();
    props.route.params.close();
  };

  return (
    <SafeAreaView
      {...getTestId('SafeAreaView.70543e24-67d9-46d2-ad04-7827c885ea7c')}
    >
      {stateLocation !== null ? (
        <Form

          {...getTestId('Form.d799e197-6ae4-4acd-be2f-b96acbeb7d0a')}
          initialValues={{
            unitNO: stateLocation?.unitNumber,
            city: stateLocation?.locality,
            district: stateLocation?.sublocality,
            streetName: stateLocation?.route,
            postalCode: stateLocation?.postal_code,
            additionalNo: stateLocation?.street_number,
            buildingNo: stateLocation?.buildingNumber,
          }}
          enableReinitialize={true}
          validateSchema={Util.FormValidations.address(cityList)}
          onSubmit={onSubmit}>
          {({handleSubmit, isSubmitting}) => (
            <FormBody
              {...getTestId('FormBody.4803278f-d9ca-4c99-9cf3-e6580ec5f5cd')}
              handleKeyboard={true} withScroll={true}>
              <Field

                {...getTestId('Field.353b5114-6152-4421-9120-d7f282482355')}
                name={'buildingNo'}
                placeholder={t('profile.messages.15')}
                style={style.fieldStyle}
                label={t('profile.buildingNum')}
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
                label={t('profile.unitNum')}
                component={InputField}
              />
              <Field

                {...getTestId('Field.b93e513f-343b-4830-8287-2a6fcb9c0f33')}
                name={'additionalNo'}
                placeholder={t('profile.messages.17')}
                keyboardType={'phone-pad'}
                style={style.fieldStyle}
                label={t('profile.additionalNum')}
                component={InputField}
              />
              <Field

                {...getTestId('Field.89e51c01-2f01-4ab8-8b8c-59631e0f479a')}
                name={'streetName'}
                placeholder={t('profile.messages.18')}
                style={style.fieldStyle}
                label={t('profile.streetName')}
                component={InputField}
              />
              <Field

                {...getTestId('Field.798e3c8f-356c-4c65-83ee-66533296975e')}
                name={'district'}
                placeholder={t('profile.messages.19')}
                style={style.fieldStyle}
                // options={districtList}
                label={t('profile.district')}
                component={InputField}
              />
              <Field

                {...getTestId('Field.d02c4726-d2e2-4b73-acbe-56c59dcfdbcf')}
                name={'city'}
                type={'searchable'}
                placeholder={t('profile.messages.20')}
                style={style.fieldStyle}
                options={cityList}
                label={t('profile.city')}
                component={SelectInput}
              />
              <Field

                {...getTestId('Field.1b4adf9f-e3d1-45ae-9916-f12c44fc4f84')}
                name={'postalCode'}
                placeholder={t('profile.messages.21')}
                style={style.fieldStyle}
                keyboardType={'phone-pad'}
                label={t('profile.postalCode')}
                component={InputField}
              />
              {/*<View*/}
              {/*  style={{*/}
              {/*    flexDirection: 'row',*/}
              {/*    justifyContent: 'space-between',*/}
              {/*    alignItems: 'center',*/}
              {/*  }}>*/}
              {/*  <Text size={5}>Set as default</Text>*/}
              {/*  <Field*/}
              {/*    name={'isDefault'}*/}
              {/*    style={style.fieldStyle}*/}
              {/*    label={'Additional Number'}*/}
              {/*    component={Switcher}*/}
              {/*  />*/}
              {/*</View>*/}

              <Button
                label={t('profile.save')}
                action={handleSubmit}
                loading={isSubmitting}
                disabled={isSubmitting}
              />
              <PageSpace
                {...getTestId('PageSpace.24ac0b39-40cd-4c3a-86a3-ecf98ff387af')}
              />
            </FormBody>
          )}
        </Form>
      ) : (
        <></>
      )}
    </SafeAreaView>
  );
};
