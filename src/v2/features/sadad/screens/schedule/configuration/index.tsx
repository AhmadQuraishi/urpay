import React from 'react';
import {Field} from 'formik';

import {useTheme} from 'src/Theme/useTheme';

import {useScheduleConfigController, ValuesT} from './useController';
import ScreenWithFormik from 'src/v2/components/templates/screens/screenWithFormik';
import Button from 'src/v2/components/atoms/button';
import {BUTTON_TYPES} from 'src/v2/components/atoms/button/constants';
import CellView from 'src/v2/components/molecules/cellView';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {SadadBillsStackParamList} from 'src/v2/features/sadad/routes/types';
import InputField from 'src/v2/components/atoms/inputField';
import {View} from 'react-native';
import TouchableOpacity from 'src/v2/components/atoms/touchableOpacity';
import {ScheduleFields} from 'src/v2/features/sadad/components/scheduleFields';
import SwitchButton from 'src/v2/components/atoms/switchButton';
import {Util} from 'src/util';
import i18n from 'src/i18next/i18n';

type Props = NativeStackScreenProps<
  SadadBillsStackParamList,
  'SadadBillScheduleConfig'
>;

const SadadBillScheduleConfig: React.FC<Props> = () => {
  const {AppStylesV2} = useTheme();

  const {
    isEditing,
    frequencies,
    billItem,
    loading,
    initialValues,
    formRef,
    exactPaymentRequired,
    onSubmit,
    validationSchema,
    onEnterAmount,
  } = useScheduleConfigController();

  return (
    <ScreenWithFormik
      innerRef={formRef}
      initialValues={initialValues as ValuesT}
      onSubmit={onSubmit}
      enableReinitialize
      validationSchema={validationSchema}
      screenLoader={loading}
      headerProps={{
        headerLabel: {key: 'neoC&P.SchdB.Title1'},
        closeIndicator: 'BOTH',
      }}
      footerProps={{
        primaryButton: {
          label: {key: 'General.Next'},
        },
      }}>
      {({values}) => {
        return (
          <View style={{flex: 1, rowGap: AppStylesV2.page_padding}}>
            <CellView {...billItem} />
            <TouchableOpacity onPress={onEnterAmount}>
              <View pointerEvents={'none'}>
                <InputField
                  name={'maximumAmount'}
                  value={`${Util.Functions.MoneyFormat(Number(values.maximumAmount || 0))} ${i18n.t('general.sar')}`}
                  inputHintKey={{key: 'neoC&P.SchdB.Hint1'}}
                  placeholder={i18n.t('neoC&P.SchdB.Lable1')}
                  endElement={
                    <Button
                      type={BUTTON_TYPES.SECONDARY_DEFAULT}
                      label={{key: 'SetLimit.Button'}}
                      onPress={onEnterAmount}
                      appearance={'input_field_button'}
                    />
                  }
                />
              </View>
            </TouchableOpacity>
            {!exactPaymentRequired && (
              <Field
                name={'allowPartialPayment'}
                switchPosition={'start'}
                textSize={'XS'}
                subLebelSize={'XXS'}
                component={SwitchButton}
                label={{key: 'neoC&P.Partial.Title1'}}
                subLabel={{key: 'neoC&P.Partial.Des1'}}
              />
            )}
            <ScheduleFields options={frequencies} isEditing={isEditing} />
          </View>
        );
      }}
    </ScreenWithFormik>
  );
};

export default SadadBillScheduleConfig;
