// @flow

import getTestId from 'urpay/utils/getTestId';
import type {CreateFamilyWalletContext} from './types';

import {MultiStepFlow} from '../../../components/MultiStepFlow/multiStepFlow';
import {EnterChildDateOfBirth} from './components/EnterChildDateOfBirth';
import {EnterChildNationalID} from './components/EnterChildNationalID';
import {EnterChildNumber} from './components/EnterChildNumber';
import {useNavigation} from '@react-navigation/core';
import * as React from 'react';
import {useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {CompleteInfo} from './components/CompleteInfo';
import {CompleteKYC} from './components/CompleteKYC';
import moment from 'moment-hijri';
import _ from 'lodash';
import type {
  CreateFamilyProspectRelationRequestReqType,
  CreateFamilyProspectRelationRequestResType,
  CreateFamilyProspectRequestReqType,
  UpdateProspectFamilyKycReqType,
} from '../../../api/family.types';
import API from '../../../api';
import {Util} from 'urpay/utils';
import {SetToast} from 'urpay/redux/redux.actions';
import {KidKYC} from '../../../components/KidKYC';
import type {GetConsumerDetailsResType} from '../../../api/consumerMng.types';
import {useTranslation} from 'react-i18next';
import {getFamilyDependentProspects} from 'urpay/redux/redux.selectors';
import {useCheckFamily} from 'src/hooks/useCheckFamily';
// import {KidKYC} from '../../../components/KidKYC';

const initProspect = {
  familyProspectRelationId: '',
  relationship: '',
};

export const CreateFamilyWallet = (): React.Node => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {t} = useTranslation();
  const [activeStep, setActiveStep] = useState(0);
  const [childIdNumber, setChildIdNumber] = useState('');
  const [childMobile, setChildMobile] = useState('');
  const [childDateOfBirth, setChildDateOfBirth] = useState('');
  const [prospect, setProspect] =
    useState<CreateFamilyProspectRelationRequestResType>(initProspect);
  const [submitting, setSubmitting] = useState(false);
  const {checkFamily} = useCheckFamily();

  const familyDependentProspects = useSelector(getFamilyDependentProspects);

  const nextStep = React.useCallback(
    () => setActiveStep((step) => step + 1),
    []
  );

  const prevStep = React.useCallback(
    () => setActiveStep((step) => step - 1),
    []
  );

  const onSubmitChildId = React.useCallback(async () => {
    if (Util.Functions.ValidateSaudiID(childIdNumber) < 0) {
      dispatch(SetToast(t('general.messages.15'), 'danger'));
      return;
    }
    try {
      const data: CreateFamilyProspectRelationRequestReqType = {
        familyProspectPOI: {
          poiNumber: childIdNumber,
          poiType: Util.Functions.GetIDType(childIdNumber),
        },
      };
      setSubmitting(true);
      const response =
        await API.API_Calls.Family.createFamilyProspectRelationRequest(data);
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setProspect(initProspect);
        return;
      }
      setProspect(response.body);
      nextStep();
    } catch (err) {
      dispatch(SetToast(API.getErrorMessage(err.errorCode), 'danger'));
    } finally {
      setSubmitting(false);
    }
  }, [nextStep, childIdNumber, dispatch, t]);

  const onSubmitChildDateOfBirth = React.useCallback(
    async (date: string, isHijri: boolean) => {
      try {
        const data: CreateFamilyProspectRequestReqType = {
          familyProspectRelationId: prospect.familyProspectRelationId,
          approvedUnverifiedMobileNumber: '+966' + childMobile.substring(1),
        };
        if (Util.Functions.GetIDType(childIdNumber) === 'NAT') {
          data.dateOfBirthHijri = isHijri
            ? moment(date, 'iDD.iMM.iYYYY').locale('en').format('iYYYY-iMM-iDD')
            : moment(date, 'DD.MM.YYYY').locale('en').format('iYYYY-iMM-iDD');
        } else {
          data.dateOfBirth = isHijri
            ? moment(date, 'iDD.iMM.iYYYY').locale('en').format('YYYY-MM-DD')
            : moment(date, 'DD.MM.YYYY').locale('en').format('YYYY-MM-DD');
        }

        setSubmitting(true);
        const response =
          await API.API_Calls.Family.createFamilyProspectRequest(data);
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
        nextStep();
      } catch (err) {
        dispatch(SetToast(API.getErrorMessage(err.errorCode), 'danger'));
      } finally {
        setSubmitting(false);
      }
    },
    [
      nextStep,
      childIdNumber,
      childMobile,
      dispatch,
      prospect.familyProspectRelationId,
    ]
  );

  const onUpdateProspectKyc = React.useCallback(
    async (
      values: Pick<
        GetConsumerDetailsResType,
        | 'incomeRange'
        | 'basicIncomeSource'
        | 'employmentStatus'
        | 'isPoliticallyRelated',
      >
    ) => {
      try {
        const child = _.find(familyDependentProspects, [
          'mobileNumber',
          '+966' + childMobile.substring(1),
        ]);

        const data: UpdateProspectFamilyKycReqType = {
          dependentProspectId: child.prospectId,
          employmentStatus: values.employmentStatus,
          incomeSource: values.basicIncomeSource,
          incomeRange: values.incomeRange,
          isPoliticallyRelated: values.isPoliticallyRelated === 'true',
        };

        setSubmitting(true);
        const response =
          await API.API_Calls.Family.updateProspectFamilyKyc(data);
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        }
        nextStep();
      } catch (err) {
        dispatch(SetToast(API.getErrorMessage(err.errorCode), 'danger'));
      } finally {
        setSubmitting(false);
      }
    },
    [nextStep, familyDependentProspects, dispatch, childMobile]
  );

  const onPressCompleteKyc = React.useCallback(async () => {
    setSubmitting(true);
    await checkFamily();
    setSubmitting(false);
    setActiveStep((step) => step + 1);
  }, [checkFamily]);

  return (
    <MultiStepFlow
      {...getTestId('MultiStepFlow.88acce34-6699-44d0-b4d9-190ac7abb6cb')}
      activeStep={activeStep}
      states={{
        activeStep,
        setActiveStep,
        childIdNumber,
        setChildIdNumber,
        childMobile,
        setChildMobile,
        childDateOfBirth,
        setChildDateOfBirth,
        submitting,
        setSubmitting,
      }}>
      <EnterChildNationalID
        {...getTestId(
          'EnterChildNationalID.c7317a18-c8ae-447b-9509-4e3909fbac3f'
        )}
        onSubmit={onSubmitChildId}
      />
      <EnterChildNumber
        {...getTestId('EnterChildNumber.e90acd30-7c35-46fd-af75-45d6fed48dec')}
        onNext={nextStep}
      />
      <EnterChildDateOfBirth
        {...getTestId(
          'EnterChildDateOfBirth.845863e7-0d85-4dcb-bce4-eeb561d98adb'
        )}
        onSubmit={onSubmitChildDateOfBirth}
      />
      <CompleteInfo
        {...getTestId('CompleteInfo.1fd71ebc-c35a-45d2-b5cb-eff05bb1b974')}
        onPressCompleteKyc={onPressCompleteKyc}
      />
      <KidKYC
        {...getTestId('KidKYC.f901b121-7761-4227-bd37-3b18bbae5565')}
        onSubmit={onUpdateProspectKyc}
        onPressBack={prevStep}
        source={'R'}
      />
      <CompleteKYC
        {...getTestId('CompleteKYC.cb924f1f-9145-48d4-b2b1-40cbf5cb1a2c')}
      />
    </MultiStepFlow>
  );
};
