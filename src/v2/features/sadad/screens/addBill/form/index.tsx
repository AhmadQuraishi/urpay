import React from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Field} from 'formik';

import InputField from 'src/v2/components/atoms/inputField';
import SwitchButton from 'src/v2/components/atoms/switchButton';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import ChoiceBar from 'src/v2/components/organisms/choiceBar';
import ScreenWithFormik from 'src/v2/components/templates/screens/screenWithFormik';
import ConfirmSheet from 'src/v2/components/templates/sheets/confirmSheet';
import {SadadBillsStackParamList} from 'src/v2/features/sadad/routes/types';

import {Util} from 'src/util';

import {useSadadFormController} from './useController';

type Props = NativeStackScreenProps<
  SadadBillsStackParamList,
  'SadadAddBillForm'
>;

const SadadAddBillForm: React.FC<Props> = () => {
  const {
    initialIndex,
    typeOfPayments,
    modalRef,
    formikRef,
    initialValues,
    isScheduleFlow,
    onSaveBill,
    onCancel,
    onSubmit,
  } = useSadadFormController();

  return (
    <ScreenWithFormik
      innerRef={formikRef}
      initialValues={initialValues}
      onSubmit={onSubmit}
      enableReinitialize
      validationSchema={Util.FormValidations.addBillValidationSchema}
      headerProps={{
        headerLabel: {key: 'neoC&P.BillDet.Title1'},
        subTitleLabel: {key: 'neoC&P.BillDet.Des1'},
        closeIndicator: 'BOTH',
      }}
      footerProps={{
        primaryButton: {
          label: {key: 'General.Next'},
        },
      }}>
      {({values}) => (
        <>
          <Field
            disabled={isScheduleFlow}
            component={ChoiceBar}
            name={'billType'}
            chipsList={typeOfPayments}
            initialIndex={initialIndex}
            style={{marginBottom: 8}}
          />
          <Field
            disabled={isScheduleFlow}
            name={'number'}
            label={{key: 'neoC&P.BillDet.Label1'}}
            placeholder={{key: 'neoC&P.BillDet.Label1'}}
            component={InputField}
            keyboardType={'number-pad'}
            maxLength={parseInt(values.billType?.lengthMax, 10) || 50}
          />
          {!!values.isSaveFlag && (
            <>
              <PageSpace />
              <Field
                name={'alias'}
                label={{key: 'neoC&P.BillDet.Label2'}}
                placeholder={{key: 'neoC&P.BillDet.Label2'}}
                component={InputField}
                maxLength={20}
              />
            </>
          )}
          <PageSpace size={8} />
          {!isScheduleFlow && (
            <Field
              name={'isSaveFlag'}
              label={{key: 'neoC&P.BillDet.Toggle'}}
              component={SwitchButton}
            />
          )}
          <ConfirmSheet
            ref={modalRef}
            onConfirm={onSaveBill}
            onCancel={onCancel}
            titleLabel={{key: 'neopCards&Pay.BiiS.Title1'}}
            descriptionLabel={{key: 'neopCards&Pay.BiiS.Des1'}}
            cancelButtonLabel={{key: 'Cancel.Button'}}
            confirmButtonLabel={{key: 'SaveBill.Button'}}
            iconName="InvoiceV2"
          />
        </>
      )}
    </ScreenWithFormik>
  );
};

export default SadadAddBillForm;
