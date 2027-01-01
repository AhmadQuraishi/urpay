// @flow

import type {GetConsumerDetailsResType} from '../../../../api/consumerMng.types';
import type {Node} from 'react';

import API from '../../../../api';
import {KidKYC} from '../../../../components/KidKYC';
import {MultiStepFlow} from '../../../../components/MultiStepFlow/multiStepFlow';
import {PrivateRoutes} from '../../../../routes/RoutesList';
import VerifyChild from './verifyChild';
import {useNavigation, useRoute} from '@react-navigation/core';

import * as React from 'react';
import {useCallback, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import getTestId from 'urpay/utils/getTestId';

export const FamilyWalletLinking = (): Node => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {t} = useTranslation();
  const {params} = useRoute();

  const {item, onRefreshRequest, selectedTabIndex} = params || {};

  const [activeStep, setActiveStep] = useState(0);
  const [requestDetail, setRequestDetail] = useState(item);
  const [submitting, setSubmitting] = useState(false);
  const [familyMemberConsumerId, setFamilyMemberConsumerId] = useState('');

  const prevStep = useCallback(
    () => navigation.navigate(PrivateRoutes.FAMILY_REQUEST.FAMILY_REQUEST_LIST),
    []
  );
  const navigateToDashboard = useCallback(
    (tabChanged: boolean) => {
      onRefreshRequest?.(selectedTabIndex === 0, tabChanged);
      navigation.navigate(PrivateRoutes.FAMILY_REQUEST.FAMILY_REQUEST_LIST);
    },
    [navigation, onRefreshRequest, selectedTabIndex]
  );
  const onUpdateFamilyMemberKYC = useCallback(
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
        const data = {
          employmentStatus: values.employmentStatus,
          basicIncomeSource: values.basicIncomeSource,
          incomeRange: values.incomeRange,
          familyMemberConsumerId: familyMemberConsumerId,
          isPoliticallyRelated: values.isPoliticallyRelated === 'true',
        };
        setSubmitting(true);
        const response =
          await API.API_Calls.FamilyRequest.updateFamilyMemberKYC(data);
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          return;
        } else {
          dispatch(SetToast(t('FWRevamp.LinkSuccess.Description'), 'success'));
          navigateToDashboard(true);
        }
      } catch (err) {
        dispatch(SetToast(API.getErrorMessage(err.errorCode), 'danger'));
      } finally {
        setSubmitting(false);
      }
    },
    [dispatch, familyMemberConsumerId]
  );

  return (
    <MultiStepFlow
      {...getTestId('MultiStepFlow.3dc7a6e9-3bc2-4d0b-a883-0c2688d19974')}
      activeStep={activeStep}
      states={{
        activeStep,
        setActiveStep,
        requestDetail,
        setRequestDetail,
        setFamilyMemberConsumerId,
        familyMemberConsumerId,
        submitting,
        setSubmitting,
      }}>
      <VerifyChild
        selectedIndex={selectedTabIndex}
        onRefreshRequest={onRefreshRequest}
        {...getTestId('KidKYC.2bd205d8-c00c-466e-91e5-37e97513a755')}
      />

      <KidKYC
        {...getTestId('KidKYC.f901b121-7761-4227-bd37-3b18bbae5565')}
        onSubmit={onUpdateFamilyMemberKYC}
        onPressBack={prevStep}
        source={'P'}
      />
    </MultiStepFlow>
  );
};
