import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTravelINSFromController } from './useController';
import { Field } from 'formik';
import InputField from 'src/v2/components/atoms/inputField';
import DropDownListField from 'src/v2/components/organisms/form/dropDownListField';
import ScreenWithFormik from 'src/v2/components/templates/screens/screenWithFormik';
import { TravelINSStackParamList } from 'src/v2/features/travelINS/routes/types.ts';
import { View } from 'react-native';
import { DatePickerMode } from 'src/components/flexiblePicker/utils/enum.ts';
import DatePickerField from 'src/v2/components/organisms/form/datePickerField';
import {Util} from "src/util";

type Props = NativeStackScreenProps<TravelINSStackParamList, 'TravelINSForm'>;

const TravelINSForm: React.FC<Props> = () => {
  const { onSubmit, statusOptions, validationSchema, initialValues } =
    useTravelINSFromController();

  return (
    <ScreenWithFormik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
      headerProps={{
        headerLabel: { key: 'neopC&P.HolderDets.Header' },
        subTitleLabel: { key: 'neopC&P.HolderDets.Description' },
        closeIndicator: 'POP',
        stepsProps: {
          currentStep: 2,
          steps: 4,
        },
      }}
      footerProps={{
        primaryButton: {
          label: { key: 'Next.Button' },
        },
      }}
    >
      <View style={{ gap: 16 }}>
        <Field
          disabled
          component={InputField}
          name={'poi'}
          placeholder={{ key: 'neopC&P.InsuTravel.Placeholder1' }}
        />
        <Field
          disabled
          component={DatePickerField}
          name={'dob'}
          label={{ key: 'neopC&P.InsuTravel.Placeholder4' }}
          withRange={false}
          isHijri={false}
          format="DD.MM.YYYY"
          mode={DatePickerMode.DAY_MONTH_YEAR}
        />
        <Field
          disabled
          component={InputField}
          name={'mobile'}
          placeholder={{ key: 'neopC&P.InsuTravel.Placeholder2' }}
        />
        <Field
          component={InputField}
          name={'name'}
          placeholder={{ key: 'neopC&P.InsuTravel.Placeholder3' }}
          maxLength={100}
        />
        <Field
          component={InputField}
          name={'arabicName'}
          placeholder={{ key: 'neopC&P.InsuTravel.Placeholder7' }}
          maxLength={100}
        />
        <Field
          component={DropDownListField}
          name={'maritalStatus'}
          label={{ key: 'neopC&P.InsuTravel.Placeholder9' }}
          options={statusOptions}
          valueKey="value"
          modalTitle={{ key: 'neopC&P.InsuTravel.Placeholder9' }}
          hideModalSubtitle
          showCloseButton={false}
          saveButtonLabel={{ key: 'General.Save' }}
        />
        <Field
          autoCapitalize={'characters'}
          component={InputField}
          name={'passport'}
          maxLength={12}
          placeholder={{ key: 'neopC&P.InsuTravel.Placeholder6' }}
          fieldFormatter={ Util.Functions.ConvertArabicNumberToEnglish}
        />
        <Field
          component={InputField}
          name={'email'}
          placeholder={{ key: 'neopC&P.InsuTravel.Placeholder5' }}
          keyboardType={'email-address'}
        />
      </View>
    </ScreenWithFormik>
  );
};

export default React.memo(TravelINSForm);
