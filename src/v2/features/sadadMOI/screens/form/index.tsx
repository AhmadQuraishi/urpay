import React from 'react';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

import ScreenWithFormik from 'src/v2/components/templates/screens/screenWithFormik';
import {MOIStackParamList} from 'src/v2/features/sadadMOI/routes/types';

import {Util} from 'src/util';

import {AutoFillField, DynamicField, ViolationTabs} from './components';
import {useMOIFormController} from './useController';
import {View} from 'react-native';
import {useStyle} from 'src/Theme/useStyle';
import styles from './styles';
import Disclaimer from 'src/v2/components/molecules/disclaimer';
import {MOI_BILLERS} from 'src/v2/features/sadadMOI/util';

type Props = NativeStackScreenProps<MOIStackParamList, 'SadadMOIForm'>;

const SadadMOIForm: React.FC<Props> = () => {
  const style = useStyle(styles);
  const {
    onSubmit,
    biller,
    autoFillFieldId,
    service,
    fields,
    isTrafficViolationFlow,
  } = useMOIFormController();

  const Banner =
    biller?.billerId === MOI_BILLERS.TRAFFIC_VIOLATION ? (
      <View style={style.banner}>
        <Disclaimer
          message={'neoC&P.GovSVio.Hint1'}
          type={'general'}
          showCloseButton={false}
        />
      </View>
    ) : null;

  return (
    <ScreenWithFormik
      initialValues={
        {
          autoFillToggle: 'false',
          service,
          category: biller,
        } as any
      }
      onSubmit={onSubmit}
      validationSchema={Util.FormValidations.moiFormV2}
      headerProps={{
        headerLabel: {key: 'neoC&P.GVSer.Title1'},
        subTitleLabel: {key: 'neoC&P.GVSer.Des1'},
        closeIndicator: 'BOTH',
      }}
      footerProps={{
        children: Banner,
        primaryButton: {
          label: {key: 'General.Next'},
        },
      }}>
      {isTrafficViolationFlow && <ViolationTabs />}
      <View style={style.content}>
        {fields?.map((field) => (
          <DynamicField key={field.fieldId} field={field} />
        ))}
      </View>
      <AutoFillField fieldId={autoFillFieldId} />
    </ScreenWithFormik>
  );
};

export default SadadMOIForm;
