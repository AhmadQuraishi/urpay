// @flow

import getTestId from 'urpay/utils/getTestId';
import {useSelector} from 'react-redux';
import type {ReducerTypes} from 'urpay/redux/types';
import type {ButtonPressedType, FamilyMissionContext} from './types';

import _ from 'lodash';
import {useFamilyMissionTypes} from '../../../../hooks/useFamilyMissionTypes';
import {FamilyMission} from 'src/api/family.types';
import {useEffect, useState} from 'react';
import API from '../../../../api';
import moment from 'moment';

type Props = {id: string; familyMissionDetails?: FamilyMission};

export const useFamilyMissionState = ({
  id,
  familyMissionDetails,
}: Props): FamilyMissionContext => {
  const familyDetails = useSelector((data: ReducerTypes) => data.FamilyDetails);
  const {familyMissionTypes, missionTypesLoading} = useFamilyMissionTypes();
  /* Generic state */
  const [submitting, setSubmitting] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  /* Family Mission state */
  const [rewardAmount, setRewardAmount] = useState('');
  const [savingAmount, setSavingAmount] = useState('');
  const [startDate, setStartDate] = useState(
    moment().locale('en').format('DD.MM.YYYY')
  );
  const [endDate, setEndDate] = useState('');
  const [missionType, setMissionType] = useState<
    FamilyMission['missionType'] | null
  >(null);
  const [missionName, setMissionName] = useState('');
  const [missionRule, setMissionRule] = useState('');
  const [missionIconId, setMissionIconId] = useState('');
  const [familyMembers, setFamilyMembers] = useState<string[]>([]);
  const [buttonPressedType, setButtonPressedType] =
    useState<ButtonPressedType>('DETAILS');
  const [maxBalanceLimit, setMaxBalanceLimit] = useState(0);
  const [familyMission, setFamilyMission] = useState<
    FamilyMission | undefined
  >();
  const currentKid = _.find(familyDetails?.familyMembers, ['consumerId', id]);

  useEffect(() => {
    setFamilyMission(familyMissionDetails);
    if (!familyMissionDetails) {
      clearState();
    } else {
      setEndDate(
        moment(familyMissionDetails.endDate, 'YYYY-MM-DD').format('DD.MM.YYYY')
      );
      setStartDate(
        moment(familyMissionDetails.startDate, 'YYYY-MM-DD').format(
          'DD.MM.YYYY'
        )
      );
      setRewardAmount(familyMissionDetails.rewardAmount.toFixed(2));
      setSavingAmount(familyMissionDetails.savingAmount?.toFixed(2) || '');
      setMissionType(
        _.upperFirst(
          _.toLower(familyMissionDetails.missionType)
        ) as FamilyMission['missionType']
      );
      setMissionName(familyMissionDetails.missionName || '');
      setMissionRule(familyMissionDetails.missionRule || '');
      setMissionIconId(familyMissionDetails.missionIconId || '');
    }
  }, [familyMissionDetails]);

  useEffect(() => {
    if (currentKid?.consumerId) {
      setFamilyMembers([currentKid.consumerId]);
    }
  }, [currentKid?.consumerId]);

  useEffect(() => {
    (async () => {
      if (!currentKid) {
        return;
      }
      const kidLimits = await API.API_Calls.WalletManage.getTierDetails({
        tierId: currentKid.wallets[0].tierId,
      });
      if (kidLimits.withError) {
        setMaxBalanceLimit(0);
      } else {
        setMaxBalanceLimit(kidLimits.body.maxBalance);
      }
    })();
  }, [currentKid?.consumerId]);

  const clearState = (includeSteps?: boolean, includeDetails?: boolean) => {
    if (includeSteps) {
      setActiveStep(0);
    }
    setRewardAmount('');
    setSavingAmount('');
    if (includeDetails) {
      setFamilyMission(undefined);
    }
    setSubmitting(false);
    setStartDate(moment().locale('en').format('DD.MM.YYYY'));
    setEndDate('');
    setMissionType(null);
    setMissionName('');
    setMissionRule('');
    if (currentKid?.consumerId) {
      setFamilyMembers([currentKid.consumerId]);
    }
    setButtonPressedType('DETAILS');
    setMissionIconId('');
  };

  const state = {
    activeStep,
    setActiveStep,
    rewardAmount,
    setRewardAmount,
    savingAmount,
    setSavingAmount,
    submitting,
    setSubmitting,
    currentKid,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    missionType,
    setMissionType,
    missionName,
    setMissionName,
    missionRule,
    setMissionRule,
    familyMembers,
    setFamilyMembers,
    buttonPressedType,
    setButtonPressedType,
    missionTypes: familyMissionTypes,
    missionIconId,
    setMissionIconId,
    maxBalanceLimit,
    clearState,
    familyMission,
    missionTypesLoading,
  };
  return state;
};
