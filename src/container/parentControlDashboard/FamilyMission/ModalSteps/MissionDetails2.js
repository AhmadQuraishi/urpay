// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import PageContainer from '../../../../components/PageContainer';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import {Form} from '../../../../components/Form';
import {Field} from 'formik';
import {Util} from 'urpay/utils';
import style from '../../../../components/Pages.KYC/style';
import TextInputField from '../../../../components/inputFields/TextInputField';
import {MissionEntryStyle} from '../styles';
import {PageSpace} from '../../../../components/PageSpace/pageSpace';
import InputField from '../../../../components/inputFields/TextInputField';
import _ from 'lodash';
import {useEffect, useState} from 'react';
import {useDispatch} from 'react-redux';
import {useRoute} from '@react-navigation/native';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {};

export const MissionDetails2 = (props) => {
  const {AppStylesV2} = useTheme();
  const MissionEntryStyles = useStyle(MissionEntryStyle);
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const route = useRoute();
  const [values, setValues] = useState({
    missionRule: multiStepContext?.contextData?.missionRule,
    rewardAmount: multiStepContext?.contextData?.rewardAmount.toString(),
    savingAmount: multiStepContext?.contextData?.savingAmount,
  });
  const multiStepContext = React.useContext(MultiStepFlowContext);
  useEffect(() => {
    _.delay(() => {
      handleChange(values);
    }, 10);
  }, [values]);

  const strMissionType = route?.params?.missionItem?.missionType;

  const ediTable = route.params.edit === true;

  const missionType = ediTable
    ? strMissionType.charAt(0).toUpperCase() +
      strMissionType.slice(1).toLowerCase()
    : multiStepContext?.contextData.missionType;
  const handleChange = (value) => {
    multiStepContext?.updateContextData({
      missionRule: value?.missionRule,
      rewardAmount: value?.rewardAmount,
      savingAmount: value?.savingAmount,
      missionType: missionType,
    });
  };
  return (
    <PageContainer
      {...getTestId('PageContainer.365551c9-4e4a-44c2-aeca-245a793a81b3')}
      withScroll={true}
      withPadding={true}
      style={MissionEntryStyles.mainContainer}
      bgColor={AppStylesV2.background_light}>
      <View {...getTestId('View.1cf98fe2-721a-48c7-85d7-22ae5726cda5')}>
        <PageSpace
          {...getTestId('PageSpace.4246a207-7be4-4e47-a1f9-f4a2804e962d')}
          size={30}
        />
        <Form
          {...getTestId('Form.0e905f73-6059-4468-a4b9-53e8226b2a01')}
          initialValues={{
            missionRule: multiStepContext?.contextData?.missionRule,
            rewardAmount:
              multiStepContext?.contextData?.rewardAmount === 0
                ? null
                : multiStepContext?.contextData?.rewardAmount,
            savingAmount:
              multiStepContext?.contextData?.savingAmount === 0
                ? null
                : multiStepContext?.contextData?.savingAmount,
          }}
          innerRef={(formikActions) =>
            formikActions ? setValues(formikActions.values) : setValues({})
          }>
          <View {...getTestId('View.bab8aeb8-89a3-4ead-bdab-2c1a7073948c')}>
            {missionType === 'Saving' ? (
              <Field
                {...getTestId('Field.8f54e8a4-0158-4645-974f-bff6c19038d2')}
                name={'savingAmount'}
                placeholder={'0.00'}
                label={t('FamilyWallets.MissDetails2.Label3')}
                type={'number'}
                withCurrency={true}
                keyboardType={'decimal-pad'}
                value={values?.savingAmount?.toString()}
                style={style.inputContainer}
                component={InputField}
                validate={[
                  Util.FormValidations.mandatoryValidation,
                  Util.FormValidations.numberAmount,
                ]}
                fieldFormatter={Util.Functions.HandleChangingAmount}
              />
            ) : (
              <Field
                {...getTestId('Field.e82d2fd8-1407-434c-ba29-694e194fbe60')}
                name={'missionRule'}
                label={t('FamilyWallets.MissDetails2.Title')}
                component={TextInputField}
                multiline={true}
                showMaxLength={true}
                style={style.inputContainer}
                inputFieldStyle={style.inputFieldStyle}
                maxLength={80}
                placeholder={t('FamilyWallets.MissDetails2.Placeholder')}
              />
            )}

            <Field
              {...getTestId('Field.fd8175d1-42bb-431c-b04b-78a0fd70d27e')}
              name={'rewardAmount'}
              placeholder={'0.00'}
              label={t('FamilyWallets.MissDetails2.Label2')}
              type={'number'}
              withCurrency={true}
              keyboardType={'decimal-pad'}
              component={InputField}
              value={values?.rewardAmount?.toString()}
              validate={[
                Util.FormValidations.mandatoryValidation,
                Util.FormValidations.numberAmount,
              ]}
              fieldFormatter={Util.Functions.HandleChangingAmount}
            />
          </View>
        </Form>
      </View>
    </PageContainer>
  );
};
