import {useCallback, useEffect, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {useNavigation, useRoute} from '@react-navigation/core';
import {Field} from 'formik';
import moment from 'moment';

import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';

import {FormBody, PageSpace} from 'src/components';
import {Form} from 'src/components/Form';
import {DatePicker} from 'src/components/InputFieldsV2/datePicker';
import InputField from 'src/components/InputFieldsV2/textInput';
import BottomStickyButton from 'src/features/sadad/components/bottomStickyButton';
import Screen from 'src/features/sadad/components/screen';
import {PrivateRoutes} from 'src/routes/RoutesList';
import {Util} from 'src/util';

import BackHandlerPopup from '../../components/backHandlerPopup';
import {dateServerFormat, getMinDate} from '../../utils';

const TakafulAddingDriverDetails = () => {
  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const route = useRoute();
  const {vehicleId, insuranceRequestId, selectedCoverage, selectedAmount} =
    route.params || {};
  const [policyHolder, setPolicyHolder] = useState(null);
  useEffect(() => {
    const policyHolderID = selectedCoverage.drivers.find(
      (driver) => driver.isPolicyHolder === true
    );
    setPolicyHolder(policyHolderID?.poiNumber);
  }, []);

  const onSubmit = async (values) => {
    try {
      const response = await API.API_Calls.Takaful.addDriver({
        insuranceRequestId: insuranceRequestId,
        dateOfBirth: dateServerFormat(values.driverDateOfBirth),
        poiType: Util.Functions.getPoiType(values.driverNationalID),
        poiNumber: values.driverNationalID,
        vehicleId: vehicleId,
      });

      if (response.withError === true) {
        throw response;
      } else {
        navigation.navigate(PrivateRoutes.TAKAFUL.PLANS_CUSTOMIZATION, {
          ...route.params,
          newSelectedAmount: selectedAmount,
          driversListChange: Date.now(),
        });
      }
    } catch (e) {
      console.log('error:', e);
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  };
  const modalRef = useRef();

  const onCrossPress = useCallback(() => {
    modalRef?.current.open();
  }, [modalRef]);

  return (
    <Screen
      headerText={t('TakafulMotorInsurance.Header')}
      title={t('Takaful.DriveDet.Title1')}
      onCrossPress={onCrossPress}
      withHeaderRightIcon>
      <Form
        onSubmit={onSubmit}
        initialValues={{
          driverNationalID: '',
          driverDateOfBirth: '',
          policyHolderID: policyHolder || '',
        }}
        validateSchema={Util.FormValidations.addingDriverForm}
        validateOnChange={true}>
        {({
          isSubmitting,
          isValid,
          dirty,
          handleSubmit,
          setTouched,
          setFieldValue,
        }) => {
          return (
            <>
              <FormBody
                backgroundColor={'transparent'}
                withPagePadding={false}
                containerStyle={{flexGrow: 1}}>
                <Field
                  name="policyHolderID"
                  component={() => null}
                  value={policyHolder}
                />
                <Field
                  name={'driverNationalID'}
                  label={t('Takaful.DriveDet.Label1')}
                  component={InputField}
                  disabled={isSubmitting}
                  maxLength={10}
                  keyboardType={'numeric'}
                  parentHandleValue
                  onChange={(val) => {
                    setTouched(
                      {
                        driverNationalID: true,
                      },
                      true
                    );
                    setFieldValue('driverNationalID', val);
                  }}
                />
                <PageSpace size={16} />
                <Field
                  name={'driverDateOfBirth'}
                  label={t('Takaful.DriveDet.Label2')}
                  component={DatePicker}
                  maxAllowed={getMinDate()}
                  minAllowed={getMinDate()}
                  disabled={isSubmitting}
                  withoutMinDate={true}
                />

                <PageSpace size={12} />
              </FormBody>
              <BottomStickyButton
                label={'Add.Button'}
                onPress={handleSubmit}
                disabled={!isValid || !dirty || isSubmitting}
                loading={isSubmitting}
              />
            </>
          );
        }}
      </Form>
      <BackHandlerPopup modalRef={modalRef} crossPress={true} />
    </Screen>
  );
};

export default TakafulAddingDriverDetails;
