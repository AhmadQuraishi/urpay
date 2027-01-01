//@flow
import * as React from 'react';
import {View} from 'react-native';
import {Field} from 'formik';

import {PageSpace} from 'src/components';
import {Form} from 'src/components/Form';
import FormBody from 'src/components/FormBody';
import {HeaderWithSteps} from 'src/components/HeaderWithSteps';
import {InfoCard} from 'src/components/InfoCard';
import {DatePicker} from 'src/components/InputFieldsV2/datePicker';
import InputField from 'src/components/InputFieldsV2/textInput';
import BottomStickyButton from 'src/features/sadad/components/bottomStickyButton';
import Screen from 'src/features/sadad/components/screen';
import {Util} from 'src/util';
import getTestId from 'src/util/getTestId';

import useController from './useController';
import {getMinDate} from '../../utils';
import {useSelector} from 'react-redux';
import {getUserDateOfBirth, getUserPoiNumber} from 'src/redux/redux.selectors';

const TakafulPolicyForm = (): React.Node => {
  const {t, onSubmit, styles} = useController();

  const userPOINumber = useSelector(getUserPoiNumber);
  const userDOB = useSelector(getUserDateOfBirth);

  return (
    <Screen
      headerText={t('TakafulMotorInsurance.Header')}
      withHeaderRightIcon
      withPadding={false}>
      <View
        {...getTestId('View.20072b79-ebd0-4b91-a788-4a096f9ac22a')}
        style={styles.pageContainer}>
        <Form
          {...getTestId('Form.08bd2901-0d47-4d4f-b5df-895db25e013b')}
          initialValues={{
            holderID: userPOINumber,
            dateOfBirth: userDOB,
          }}
          // enableReinitialize={true}
          onSubmit={onSubmit}
          validateSchema={Util.FormValidations.policyHolderForm}>
          {({
            isSubmitting,
            setFieldValue,
            values,
            handleSubmit,
            dirty,
            isValid,
          }) => {
            return (
              <>
                <FormBody
                  handleKeyboard={true}
                  backgroundColor={'transparent'}
                  containerStyle={{flexGrow: 1}}>
                  <HeaderWithSteps
                    title={t('Takaful.Details.Section')}
                    withCircularProgress={{
                      stepNo: 1,
                      text: t('Takaful.InsuDetail.Label1'),
                      numOfSteps: 4,
                    }}
                    containerStyle={styles.header}
                  />
                  <Field
                    name={'holderID'}
                    label={t('Takaful.Details.Label1')}
                    component={InputField}
                    value={values.holderID}
                    onChange={(text) => setFieldValue('holderID', text)}
                    disabled
                    maxLength={10}
                  />
                  <PageSpace size={8} />
                  <Field
                    name={'dateOfBirth'}
                    label={t('Takaful.Details.Label2')}
                    component={DatePicker}
                    maxAllowed={getMinDate()}
                    disabled
                    minAllowed={getMinDate()}
                    withoutMinDate={true}
                    value={values.dateOfBirth}
                    parentHandleValue
                  />
                  <PageSpace size={12} />
                  <Field
                    {...getTestId('Field.f472558b-0af3-466d-8fd8-9e6527bdbfb4')}
                    name={'email'}
                    label={t('Takaful.Details.Label3')}
                    component={InputField}
                    disabled={isSubmitting}
                  />
                  <PageSpace size={16} />
                  <InfoCard message={t('Takaful.Details.Hint')} withIcon />
                  <PageSpace size={20} />
                </FormBody>
                <BottomStickyButton
                  label={'General.Next'}
                  onPress={handleSubmit}
                  disabled={!isValid || !dirty || isSubmitting}
                  loading={isSubmitting}
                />
              </>
            );
          }}
        </Form>
      </View>
    </Screen>
  );
};

export default TakafulPolicyForm;
