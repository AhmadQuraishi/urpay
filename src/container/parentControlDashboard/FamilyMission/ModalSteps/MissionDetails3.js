// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import PageContainer from '../../../../components/PageContainer';
import {useTranslation} from 'react-i18next';
import {View} from 'react-native';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import {Form} from '../../../../components/Form';
import {Field} from 'formik';
import {MissionEntryStyle} from '../styles';
import {PageSpace} from '../../../../components/PageSpace/pageSpace';
import _ from 'lodash';
import {useEffect, useState} from 'react';
import {DatePicker} from '../../../../components/inputFields/DatePicker';
import moment from 'moment';
import Icon from '../../../../components/Icons';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {useRoute} from '@react-navigation/native';
import FormBody from '../../../../components/FormBody';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';

type Props = {};

export const MissionDetails3 = (props) => {
  const {AppStylesV2} = useTheme();
  const MissionEntryStyles = useStyle(MissionEntryStyle);
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const route = useRoute();
  const [values, setValues] = useState({
    startDate: moment().local('en'),
    endDate: '',
  });
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const ediTable = route.params.edit === true;
  useEffect(() => {
    _.delay(() => handleChange(values), 10);
    _.delay(() => handleError(), 10);
  }, [values]);

  const handleChange = (value) => {
    multiStepContext?.updateContextData({
      startDate: value?.startDate,
      endDate: value?.endDate,
    });
  };
  const handleError = () => {
    if (
      moment(values?.startDate).isAfter(moment(values?.endDate)) ||
      (!ediTable && moment(values?.startDate).diff(moment(), 'days') < 0) ||
      moment(values?.endDate).isSame(moment(values?.startDate), 'days')
    ) {
      return dispatch(
        SetToast(t('FamilyWallets.MissDetails3.ErrorMsg1'), 'danger')
      );
    }
  };
  const validateFields = (value) => {
    let error;
    if (!value) {
      error = t('beneficiaries.messages.22');
    }
    return error;
  };
  return (
    <PageContainer
      {...getTestId('PageContainer.12e39fa7-99db-4326-8f03-20a9082dcd3b')}
      withScroll={true}
      withPadding={true}
      style={MissionEntryStyles.mainContainer}
      bgColor={AppStylesV2.background_light}>
      <PageSpace
        {...getTestId('PageSpace.cb580c67-4418-4561-bb1b-6b14e1b232be')}
        size={30}
      />
      <Form
        {...getTestId('Form.4d17e1a2-3b2f-4db3-9af2-2e57fb03c2a9')}
        initialValues={{
          startDate: ediTable
            ? moment(multiStepContext?.contextData?.EditStartDate).local('en')
            : moment().locale('en'),
          endDate: multiStepContext?.contextData?.endDate,
        }}
        innerRef={(formikActions) =>
          formikActions ? setValues(formikActions.values) : setValues({})
        }>
        <FormBody
          {...getTestId('FormBody.15d95be6-6da8-4b55-a80f-1fde3a1b4163')}
          handleKeyboard={false}
          withScroll={false}>
          <View {...getTestId('View.f4f1f28e-48a5-4f65-a16f-703897368ead')}>
            <PageSpace
              {...getTestId('PageSpace.8c95d85f-3116-4ec3-bb79-63335ff1ad33')}
            />
            <View {...getTestId('View.6413cd76-eb0a-4042-9db3-7564466a6685')}>
              <Field
                {...getTestId('Field.95f5da89-d845-4ad2-a095-84bdd70cbcc5')}
                name={'startDate'}
                component={DatePicker}
                label={t('FamilyWallets.MissDetails3.Label1')}
                placeholder={'DD / MM / YYYY'}
                style={{flex: 1}}
                minAllowed={
                  !ediTable
                    ? new Date(moment())
                    : new Date(multiStepContext?.contextData?.EditStartDate)
                }
              />
              <Icon
                {...getTestId('Icon.a1e1693f-1fb6-44c3-8c6d-71d33c2b263c')}
                fill={AppStylesV2.secondary_yellow}
                name={'Calender'}
                width={20}
                height={20}
                style={{position: 'absolute', right: 10, bottom: 15}}
              />
            </View>
            <View {...getTestId('View.ffad3c01-af5a-4b29-a548-6f0d756faf4f')}>
              <Field
                {...getTestId('Field.fd8dd790-cf77-47d3-a739-85248289e439')}
                name={'endDate'}
                component={DatePicker}
                label={t('FamilyWallets.MissDetails3.Label2')}
                placeholder={'DD / MM / YYYY'}
                style={{flex: 1}}
                minAllowed={new Date(moment())}
                maxAllowed={
                  values?.startDate?.toString().length > 1
                    ? new Date(moment(values?.startDate).add(365, 'd'))
                    : null
                }
              />
              <Icon
                {...getTestId('Icon.3d0caa27-723a-4fee-8ebe-30c5f72f854f')}
                fill={AppStylesV2.secondary_yellow}
                name={'Calender'}
                width={20}
                height={20}
                style={{position: 'absolute', right: 10, bottom: 15}}
              />
            </View>
          </View>
        </FormBody>
      </Form>
    </PageContainer>
  );
};
