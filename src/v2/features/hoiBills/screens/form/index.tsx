import React from 'react';

import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {Field, FormikProps} from 'formik';

import Card from 'src/v2/components/atoms/card';
import InputField from 'src/v2/components/atoms/inputField';
import Title from 'src/v2/components/atoms/title';
import View from 'src/v2/components/atoms/view';
import {useStyle} from 'src/Theme/useStyle';
import {PageSpace} from 'src/v2/components/molecules/pageSpace';
import ScreenWithFormik from 'src/v2/components/templates/screens/screenWithFormik';
import InsufficientBalanceModal from 'src/v2/components/templates/sheets/InsufficientBalanceModal';
import {HOIBillsStackParamList} from 'src/v2/features/hoiBills/routes/types';
import {PrivateRoutes} from 'src/v2/routes/RoutesList';

import styles from './styles';
import {useHOIBillsFormController} from './useController';
import {DynamicFieldType} from 'src/v2/features/hoiBills/util';

type Props = NativeStackScreenProps<
  HOIBillsStackParamList,
  typeof PrivateRoutes.HOI_BILLS.FORM
>;

const HOIBillsForm: React.FC<Props> = () => {
  const {
    transactionFields,
    receiverFields,
    initialValues,
    validationSchema,
    modalRef,
    onSubmit,
  } = useHOIBillsFormController();
  const viewStyle = useStyle(styles);

  const renderSection = (
    titleKey: string,
    fields: DynamicFieldType[]
  ): React.ReactNode =>
    fields.length > 0 && (
      <Card style={viewStyle.card}>
        <View style={viewStyle.title}>
          <Title label={{key: titleKey}} textSize="XL" />
        </View>
        {fields.map((field) => {
          return (
            <React.Fragment key={field.key}>
              <Field
                component={InputField}
                name={field.key}
                label={field.label}
                placeholder={field.placeholder}
                keyboardType={field.keyboardType || 'default'}
              />
              <PageSpace size={12} />
            </React.Fragment>
          );
        })}
      </Card>
    );

  return (
    <>
      <ScreenWithFormik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
        headerProps={{
          headerLabel: {key: 'Beneficiary.Details.Header'},
          subTitleLabel: {key: 'neoC&P.BillDetails.Description'},
          closeIndicator: 'BOTH',
        }}
        footerProps={{
          primaryButton: {
            label: {key: 'Next.Button'},
          },
        }}>
        {(formikProps: FormikProps<Record<string, string>>) => {
          return (
            <>
              {renderSection('neoC&P.BillDetails.Header', transactionFields)}
              {renderSection(
                'beneficiaries.creation.mto.details',
                receiverFields
              )}
            </>
          );
        }}
      </ScreenWithFormik>
      <InsufficientBalanceModal ref={modalRef} />
    </>
  );
};

export default HOIBillsForm;
