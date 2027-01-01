// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';

import {MultiStepFlow} from '../../../components/MultiStepFlow/multiStepFlow';
import _ from 'lodash';
import PageContainer from '../../../components/PageContainer';
import {DeviceEventEmitter, Dimensions, Platform, View} from 'react-native';
import ModalHeader from '../../../components/modalHeader';
import {MissionEntry} from './ModalSteps/MissionEntry';
import {MissionDetails} from './ModalSteps/MissionDetails';
import {useNavigation} from '@react-navigation/core';

import {useDispatch, useSelector} from 'react-redux';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {useTranslation} from 'react-i18next';
import {SliderModalTitle} from '../../../components/SliderModalV2/sliderModalV2';
import {ParentDashboardContext} from '../index';
import {useContext, useEffect, useState} from 'react';
import moment from 'moment/moment';
import Button from '../../../components/ButtonV2';
import {MissionDetails2} from './ModalSteps/MissionDetails2';
import {MissionDetails3} from './ModalSteps/MissionDetails3';
import {ConfirmaMission} from './ModalSteps/ConfirmaMission';
import API from '../../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useAmountValidate} from './Hooks/useAmountValidate';
import {SuccessMission} from './ModalSteps/SuccessMission';
import {useCheckFirstTime} from './Hooks/useCheckFirstTime';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Util} from 'urpay/utils';
import {useRoute} from '@react-navigation/native';
import {useCheckFamily} from 'src/hooks/useCheckFamily';
import {getFamilyDetails, getFamilyMembers} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

export type excuteDataContextType = {};
export const Mission = {
  Details: 1,
  Details2: 2,
  Details3: 3,
  Confirmation: 4,
  Success: 5,
};
type Props = {
  initialStep?: number,
  refresh?: () => {},
  onClose: () => {},
  member: any,
};
export type MissionContext = {
  setActiveStep: () => {},
  close: close,
  updateContextData: () => {},
};
export const MultiStepMissions = (props): React.Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();

  const familyDetails = useSelector(getFamilyDetails);
  const familyMembers = useSelector(getFamilyMembers);

  const currentKid = _.filter(familyMembers, [
    'consumerId',
    props?.route?.params?.id,
  ]);
  const {checkFamily} = useCheckFamily();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const memberContext = useContext(ParentDashboardContext);
  const missionData = memberContext?.member;
  const route = useRoute();
  const isEdit = route?.params?.edit === true;
  const missionId = route?.params?.missionId ?? '';
  const defaultContextState = {
    missionName: route?.params?.missionItem?.missionName ?? '',
    missionType: route?.params?.missionItem?.missionType ?? '',
    missionRule: route?.params?.missionItem?.missionRule ?? '',
    rewardAmount: route?.params?.missionItem?.rewardAmount ?? 0,
    savingAmount: route?.params?.missionItem?.savingAmount ?? 0,
    startDate: route?.params?.missionItem?.startDate ?? '',
    endDate: route?.params?.missionItem?.endDate ?? '',
    familyMembers: [familyDetails],
    applyToAll: missionData?.applyToAll ?? false,
    submitting: false,
    dteInvalid: false,
    EditStartDate: route?.params?.missionItem?.startDate ?? '',
  };
  const [contextData, setContextData] = useState(defaultContextState);
  const [activeStep, setActiveStep] = useState(
    props.route?.params?.activeStep ? props.route?.params?.activeStep : 0
  );
  const disableRef = React.useRef(false);
  const [openMission, setOpenMission] = useState();
  const [isLoading, setLoading] = useState(false);
  const {isFirsTime, GetFirsTime} = useCheckFirstTime();
  const dteInvalidRef = React.useRef(false);
  React.useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    GetFirsTime();
    updateContextData({
      member: currentKid[0],
      familyMembers: [memberContext.member],
    });
    isEdit &&
      setContextData({
        ...contextData,
        ...route?.params?.missionItem,
      });
    getFamilyMission();
    // return () => {
    //   props.route.params.onRefresh();
    // };
  }, [missionData, memberContext.members]);
  const mainPageIndex = 0;
  const onBack = () => {
    activeStep === null || activeStep === mainPageIndex
      ? props.close()
      : setActiveStep(activeStep - 1);
  };
  const closeModel = async () => {
    DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.UpdateMission);
    navigation.goBack();
  };
  const {validateAmount} = useAmountValidate(
    contextData.rewardAmount + contextData.savingAmount
  );
  const haveSavingMission = async (checkForSaving, id) => {
    let otherMember, currentMember, mission;
    if (id) {
      const mission = await getFamilyMission(id);
      if (mission) {
        otherMember = _.find(mission, ['missionType', 'SAVING']);
      }
    } else {
      currentMember = _.find(openMission, ['missionType', 'SAVING']);
    }
    if (openMission?.length >= 30) {
      disableRef.current = true;
      return dispatch(
        SetToast(t('FamilyWallets.MissDetails1.ErrorMsg'), 'danger')
      );
    } else if (mission && mission?.length >= 30) {
      disableRef.current = true;
      return dispatch(
        SetToast(t('FamilyWallets.MissDetails1.ErrorMsg4'), 'danger')
      );
    } else if (currentMember !== undefined && checkForSaving) {
      disableRef.current = true;
      return dispatch(
        SetToast(t('FamilyWallets.MissDetails1.ErrorMsg2'), 'danger')
      );
    } else if (otherMember !== undefined && checkForSaving) {
      disableRef.current = true;
      return dispatch(
        SetToast(t('FamilyWallets.MissDetails1.ErrorMsg5'), 'danger')
      );
    } else {
      return;
    }
  };
  const getHeaderContent = () => {
    switch (activeStep) {
      case 1:
        return {
          title: t(
            isEdit
              ? 'FamilyWallets.EditMiss.Title'
              : 'FamilyWallets.MissDetails1.Title'
          ),
          subTitle: t(
            isEdit
              ? 'FamilyWallets.EditMiss.Description2'
              : 'FamilyWallets.MissDetails1.Description'
          ),
        };
      case 2:
        return {
          title: t(
            isEdit
              ? 'FamilyWallets.EditMiss.Title'
              : 'FamilyWallets.MissDetails1.Title'
          ),
          subTitle: t(
            contextData?.missionType === 'Saving'
              ? 'FamilyWallets.MissDetails2.Description2'
              : isEdit
                ? 'FamilyWallets.EditMiss.Description'
                : 'FamilyWallets.MissDetails2.Description'
          ),
        };
      case 3:
        return {
          title: t('FamilyWallets.MissDetails3.Title'),
          subTitle: t('FamilyWallets.MissDetails3.Description'),
        };
      case 4:
        return {
          title: t('FamilyWallets.ConfirmaMission.Title'),
          subTitle: t(
            isEdit
              ? 'FamilyWallets.Edit.ConfirmaMission.Description'
              : 'FamilyWallets.ConfirmaMission.Description'
          ),
        };
      default:
        return {
          title: '',
          subTitle: '',
        };
    }
  };
  const createFamilyMission = async () => {
    setLoading(true);
    let members = [contextData?.member?.consumerId];
    for (
      let currentMember = 1;
      currentMember < contextData.familyMembers.length;
      currentMember++
    ) {
      contextData.familyMembers[currentMember].consumerId !==
        contextData?.member?.consumerId &&
        members.push(contextData.familyMembers[currentMember].consumerId);
    }

    const data = {
      endDate: moment(contextData.endDate).format().split('T')[0],
      familyMembers: _.values(members),
      missionName: contextData.missionName,
      missionType: contextData.missionType.toUpperCase(),
      rewardAmount: parseFloat(contextData.rewardAmount),
      startDate: moment(contextData.startDate).format().split('T')[0],
    };
    contextData?.savingAmount > 1
      ? (data.savingAmount = parseFloat(contextData.savingAmount))
      : (data.missionRule = contextData.missionRule);
    try {
      let response = await API.API_Calls.Family.createFamilyMission({
        ...data,
      });
      if (response.withError === true) {
        updateContextData({
          createResponse: response?.body?.familyMissions,
        });
      } else {
        if (isFirsTime) {
          AsyncStorage.setItem(
            Util.Constants.ASYNC_STORAGE_KEYS.HIDE_MISSION_TUTORIAL,
            'true'
          );
        }
        updateContextData({
          createResponse: response?.body?.familyMissions,
        });
        return response.body;
      }
    } catch (e) {
      updateContextData({
        createResponse: ['FAILED'],
      });
      // dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      console.error(e);
    } finally {
      setLoading(false);
      setActiveStep(activeStep + 1);
    }
  };
  const editFamilyMission = async () => {
    setLoading(true);
    let members = [contextData?.member?.consumerId];
    for (
      let currentMember = 1;
      currentMember < contextData.familyMembers.length;
      currentMember++
    ) {
      contextData.familyMembers[currentMember].consumerId !==
        contextData?.member?.consumerId &&
        members.push(contextData.familyMembers[currentMember].consumerId);
    }
    const data = {
      missionId: missionId,
      endDate: moment(contextData.endDate).locale('en').format().split('T')[0],
      familyMembers: _.values(members),
      missionName: contextData.missionName,
      rewardAmount: parseFloat(contextData.rewardAmount),
      startDate: moment(contextData.startDate)
        .locale('en')
        .format()
        .split('T')[0],
    };
    contextData?.savingAmount > 1
      ? (data.savingAmount = parseFloat(contextData.savingAmount))
      : (data.missionRule = contextData.missionRule);
    try {
      let response = await API.API_Calls.Family.editFamilyMission({
        ...data,
      });
      if (response.withError === true) {
        updateContextData({
          createResponse: response?.body?.familyMissions,
        });
      } else {
        updateContextData({
          createResponse: response?.body?.familyMissions,
        });
        return response.body;
      }
    } catch (e) {
      updateContextData({
        createResponse: ['FAILED'],
      });
      // dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      console.error(e);
    } finally {
      setLoading(false);
      setActiveStep(activeStep + 1);
    }
  };

  const getFamilyMission = async (id) => {
    const member = id ? id : missionData?.consumerId;
    const data = {
      familyMemberConsumerId: member,
      limit: 30,
      offset: 0,
      missionStatusCategory: 'OPEN',
    };
    try {
      let response = await API.API_Calls.Family.getFamilyMissions({
        ...data,
      });
      if (response.withError === true) {
        return;
      }
      if (id) {
        return response.body.familyMissions;
      } else {
        setOpenMission(response.body.familyMissions);
      }
    } catch (e) {
      // dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };
  const validateDates = (start, end) => {
    if (start.toString().length > 1 && end.toString().length > 1) {
      dteInvalidRef.current =
        moment(start).isAfter(moment(end)) ||
        (!isEdit && moment(start).diff(moment(), 'days') < 0) ||
        moment(end).isSame(moment(start), 'days');
      return dteInvalidRef.current;
    }
  };
  const updateContextData = (newData) => {
    setContextData({...contextData, ...newData});
  };

  const showBackOption = () => {
    return activeStep !== 0 && activeStep !== 1 && activeStep !== 5;
  };
  const isBlank = (str) => {
    return !str || /^\s*$/.test(str);
  };
  const footerButton = () => {
    switch (activeStep) {
      case 0:
        return {
          label: t('FamilyWallets.MissionEntry.PrimaryButton'),
          disabled: contextData?.submitting,
          loading: contextData?.submitting,
          action: async () => {
            setActiveStep(Mission.Details);
          },
        };
      case 1:
        return {
          label: t('Qatta.QattaDetails.PrimaryButton'),
          disabled:
            contextData?.missionType?.length === undefined ||
            isBlank(contextData?.missionType) ||
            isBlank(contextData?.missionName) ||
            contextData?.missionName?.length > 21 ||
            (contextData?.missionType === 'Saving' && disableRef.current),
          loading: contextData?.submitting,
          action: async () => {
            setActiveStep(Mission.Details2);
          },
        };
      case 2:
        return {
          label: t('Qatta.QattaDetails.PrimaryButton'),
          disabled:
            (contextData?.missionType === 'Saving' &&
              contextData?.savingAmount < 1) ||
            (contextData?.missionType !== 'Saving' &&
              contextData?.missionRule?.length < 1) ||
            contextData?.rewardAmount < 1,
          loading: contextData?.submitting,
          action: async () => {
            const canContinue = await validateAmount(
              contextData?.missionType !== 'Saving'
                ? parseFloat(contextData.rewardAmount)
                : parseFloat(contextData.rewardAmount) +
                    parseFloat(contextData.savingAmount),
              contextData?.missionType === 'Saving'
            );
            canContinue && setActiveStep(Mission.Details3);
          },
        };
      case 3:
        return {
          label: t('Qatta.QattaDetails.PrimaryButton'),
          disabled:
            contextData?.startDate?.length < 1 ||
            contextData?.endDate?.length < 1 ||
            validateDates(contextData?.startDate, contextData?.endDate),
          loading: isLoading,
          action: async () => {
            setActiveStep(Mission.Confirmation);
          },
        };
      case 4:
        return {
          label: t(
            isEdit
              ? 'FamilyWallets.Edit.ConfirmaMission.Button'
              : 'FamilyWallets.ConfirmaMission.Button'
          ),
          disabled: isLoading,
          loading: contextData?.isLoading,
          action: async () => {
            isEdit && missionId
              ? editFamilyMission()
              : await createFamilyMission();
          },
        };
      case 5:
        return {
          label: t('general.done'),
          loading: contextData?.submitting,
          action: async () => {
            closeModel();
          },
        };
    }
  };
  return (
    <View
      {...getTestId('View.7d7a8377-83ff-40bb-89bd-92d0c21b70ed')}
      style={{
        backgroundColor: AppStylesV2.background_light,
        marginTop:
          Platform.OS === 'android'
            ? Dimensions.get('screen').height * 0.009
            : 0,
        height:
          Platform.OS === 'ios'
            ? Dimensions.get('screen').height * 0.93
            : Dimensions.get('screen').height * 0.96,
      }}>
      <ModalHeader
        {...getTestId('ModalHeader.788232e9-b08e-41c6-821e-d67ef8fb585d')}
        onClose={closeModel}
      />
      <PageContainer
        {...getTestId('PageContainer.7cdf9cab-061d-454c-b385-ae538982170d')}
        bgColor={AppStylesV2.background_light}
        withPadding={false}
        withScroll={false}
        withBottomPadding={false}
        style={{
          backgroundColor: AppStylesV2.background_light,
          height: Dimensions.get('window').height,
        }}>
        <SliderModalTitle
          {...getTestId(
            'SliderModalTitle.8588dbae-51c7-4adb-9867-199c34d33bda'
          )}
          title={getHeaderContent().title}
          subTitle={getHeaderContent().subTitle}
          icon={showBackOption() ? {onPress: onBack, name: 'Back'} : null}
        />
        <MultiStepFlow
          {...getTestId('MultiStepFlow.efc28552-5888-49d4-a73a-33538cb000a0')}
          activeStep={activeStep}
          states={{
            setActiveStep: setActiveStep,
            activeStep: activeStep,
            onBack: onBack,
            contextData: contextData,
            setContextData: setContextData,
            updateContextData: updateContextData,
            refreshMembers: memberContext.refreshMembers,
            onRefresh: () => checkFamily(),
            haveSavingMission: haveSavingMission,
            dteInvalidRef: dteInvalidRef.current,
            missionItem: route?.params?.missionItem,
            isEdit: isEdit,
          }}>
          <MissionEntry
            {...getTestId('MissionEntry.a0e5acbd-00e8-4faa-88e3-d674df0eb218')}
          />
          <MissionDetails
            {...getTestId(
              'MissionDetails.22ba98c8-cc4d-422e-ba9f-d2f409fa27d2'
            )}
          />
          <MissionDetails2
            {...getTestId(
              'MissionDetails2.7384f02e-66e5-4a95-b812-936b33860816'
            )}
          />
          <MissionDetails3
            {...getTestId(
              'MissionDetails3.0adf2f50-ba69-483a-b18e-b5d1e7240753'
            )}
          />
          <ConfirmaMission
            {...getTestId(
              'ConfirmaMission.b4459771-30f0-4f68-9ee7-12354fd314a8'
            )}
          />
          <SuccessMission
            {...getTestId(
              'SuccessMission.3e7dbd48-f233-4aff-9892-31e74cc7a291'
            )}
          />
        </MultiStepFlow>
      </PageContainer>
      <View {...getTestId('View.93f8b383-2d7c-4046-aa29-aba0fcf4a5be')}>
        <Button
          style={{
            width: '80%',
            justifySelf: 'flex-end',
            marginBottom:
              Platform.OS === 'android'
                ? Dimensions.get('window').height * 0.08
                : Dimensions.get('window').height * 0.05,
            alignSelf: 'center',
          }}
          label={footerButton()?.label}
          action={() => footerButton()?.action()}
          disabled={footerButton()?.disabled}
          loading={isLoading}
        />
      </View>
    </View>
  );
};
