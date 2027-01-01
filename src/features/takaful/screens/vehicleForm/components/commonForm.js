//@flow
import * as React from 'react';
import {View} from 'react-native';
import {Field, useFormikContext} from 'formik';

import {PageSpace} from 'src/components';
import {DatePicker} from 'src/components/InputFieldsV2/datePicker';
import InputField from 'src/components/InputFieldsV2/textInput';
import {Tabs} from 'src/components/TabsV2/tabs';
import TextV2 from 'src/components/TextV2';
import {
  afterFortyFiveDaysDate,
  tomorrowDate,
} from 'src/features/takaful/constants';
import getTestId from 'src/util/getTestId';

import useController from '../useController';

type Props = {};

const CommonForm = (props: Props): React.Node => {
  const [activeTab, setActiveTab] = React.useState<number>(1);
  const {isSubmitting, setFieldValue} = useFormikContext();
  const {t, yNTabs, styles, handleNumberFelid} = useController();

  return (
    <>
      <Field
        {...getTestId('Field.1592d2a1-c7b6-4118-8b11-27dcc09fe6ef')}
        component={DatePicker}
        name={'startDate'}
        label={t('Takaful.SecStep.Label2')}
        minAllowed={tomorrowDate}
        maxAllowed={afterFortyFiveDaysDate}
        disabled={isSubmitting}
      />
      <PageSpace
        {...getTestId('PageSpace.be4c2e39-f263-42f8-b14f-8871d859f071')}
        size={8}
      />
      <Field
        {...getTestId('Field.1592d2a1-c7b6-4118-8b11-27dcc09fe6ef')}
        component={InputField}
        keyboardType={'number-pad'}
        name={'expectedVehicleValue'}
        label={t('Takaful.Custom2.Section1')}
        disabled={isSubmitting}
        fieldFormatter={handleNumberFelid}
      />
      <PageSpace />
      <View style={styles.rowDirection}>
        <TextV2
          {...getTestId('TextV2.0692aa93-fe2c-4ead-b54e-c056ef8423c9')}
          size={24}
          align={'left'}>
          {t('Takaful.VehicleD.Title5')}
        </TextV2>
      </View>
      <Field
        {...getTestId('Field.1592d2a1-c7b6-4118-8b11-27dcc09fe6ef')}
        component={Tabs}
        value={activeTab}
        name={'haveTrailer'}
        label={t('Takaful.VehicleD.Title5')}
        activeTab={activeTab}
        onPress={(index) => {
          setActiveTab(index);
          setFieldValue('haveTrailer', index);
        }}
        height={42}
        items={yNTabs}
        type={'wrap'}
      />
      {activeTab === 0 && (
        <>
          <PageSpace size={8} />
          <Field
            component={InputField}
            keyboardType={'number-pad'}
            name={'trailerValue'}
            label={t('Takaful.TailerValue.Label1')}
            fieldFormatter={handleNumberFelid}
          />
        </>
      )}
    </>
  );
};

export default CommonForm;
