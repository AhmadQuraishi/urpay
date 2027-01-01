import getTestId from 'urpay/utils/getTestId';
import {useRoute} from '@react-navigation/core';
import {FC, Fragment, useEffect, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {Dimensions, StyleSheet, TouchableOpacity, View} from 'react-native';
import {MultiStepFlow} from 'urpay/components';
import {SliderModalV2} from '../../../../components/NGO/SliderModalV2/sliderModalV2';
import Text from '../../../../components/TextV2';
import {AddMoney} from './components/AddMoney';
import {Confirmation} from './components/Confirmation';
import {EnterDate} from './components/EnterDate';
import {EnterMissionDetails} from './components/EnterMissionDetails';
import {FamilyMissionList} from './components/FamilyMissionList';
import {FamilyMissionSuccess} from './components/FamilyMissionSuccess';
import {useFamilyMissionState} from './useFamilyMissionState';
import {useMissionRewardAmountValidate} from '../../Hooks/useMissionRewardAmountValidate';
import {useCreateFamilyMission} from '../../Hooks/useCreateFamilyMission';
import {Loader} from '../../../../components/Loader';
import {
  CreateFamilyMissionReqType,
  CreateFamilyMissionResType,
  EditFamilyMissionReqType,
  FamilyMission,
} from '../../../../api/family.types';
import moment from 'moment';
import {useUpdateFamilyMission} from '../../Hooks/useUpdateFamilyMission';
import {SvgXml} from 'react-native-svg';
import {useStyle} from 'src/Theme/useStyle';

type ModalRefProps = {
  open: () => void;
  close: () => void;
  clear: () => void;
} | null;

type Params = {
  id: string;
  isOnboarding?: boolean;
  familyMissionDetails?: FamilyMission;
  step?: number;
  activeTab?: 0 | 1;
};

const {height} = Dimensions.get('window');

export const FamilyMissionDashboard: FC = () => {
  const styles = useStyle(style);
  const route = useRoute();
  const {t} = useTranslation();

  const {id, isOnboarding, familyMissionDetails, step, activeTab} =
    route.params as Params;

  const state = useFamilyMissionState({id, familyMissionDetails});

  const {
    activeStep,
    setActiveStep,
    missionTypes,
    setMissionType,
    setStartDate,
    setEndDate,
    setMissionIconId,
    setMissionName,
    setMissionRule,
    setSavingAmount,
    setFamilyMembers,
    rewardAmount,
    setRewardAmount,
    familyMembers,
    missionType,
    endDate,
    startDate,
    missionIconId,
    missionRule,
    missionName,
    savingAmount,
    maxBalanceLimit,
    clearState,
    familyMission,
    missionTypesLoading,
  } = state;

  const {validateAmount} = useMissionRewardAmountValidate(maxBalanceLimit);
  const {createFamilyMission, missionLoading} = useCreateFamilyMission();
  const {updateFamilyMission, missionLoading: updateLoading} =
    useUpdateFamilyMission();

  const [creationResponse, setCreationResponse] =
    useState<CreateFamilyMissionResType>({familyMissions: []});

  const modalRef = useRef<ModalRefProps>(null);

  const onSubmitDate = (startDate: string, endDate: string) => {
    setStartDate(startDate);
    setEndDate(endDate);
    nextStep();
  };

  const nextStep = () => setActiveStep((step) => step + 1);

  const openModal = () => modalRef.current?.open();
  const closeModal = () => modalRef.current?.close();

  const onSubmitMissionDetails = (
    missionName: string,
    missionRule: string,
    missionIconId: string,
    familyMembers: string[],
    savingAmount: string
  ) => {
    setMissionName(missionName);
    setMissionRule(missionRule);
    setMissionIconId(missionIconId);
    setFamilyMembers(familyMembers);
    setSavingAmount(savingAmount);
    nextStep();
  };

  const onEnterMoney = (value: string) => {
    if (!missionType) {
      return;
    }
    const amount =
      missionType?.toUpperCase() === 'SAVING'
        ? (Number(value) + Number(savingAmount)).toString()
        : value;
    const validate = validateAmount(amount, missionType);
    if (validate) {
      setRewardAmount(value);
      nextStep();
    }
  };

  const onConfirm = async () => {
    if (!missionType) {
      return;
    }

    const data: CreateFamilyMissionReqType | EditFamilyMissionReqType = {
      endDate: moment(endDate, 'DD.MM.YYYY').locale('en').format('YYYY-MM-DD'),
      startDate: moment(startDate, 'DD.MM.YYYY')
        .locale('en')
        .format('YYYY-MM-DD'),
      familyMembers,
      missionIconId,
      missionName,
      missionType: missionType.toUpperCase() as FamilyMission['missionType'],
      rewardAmount: parseFloat(rewardAmount),
    };
    if (missionType.toUpperCase() === 'SAVING') {
      data.savingAmount = parseFloat(savingAmount);
    } else {
      data.missionRule = missionRule;
    }
    if (familyMission) {
      const response = await updateFamilyMission({
        ...data,
        missionId: familyMission.missionId,
      });
      if (response) {
        setCreationResponse({familyMissions: [response]});
        nextStep();
      }
    } else {
      const response = await createFamilyMission(data);
      if (response) {
        setCreationResponse(response);
        nextStep();
      }
    }
  };

  useEffect(() => {
    if (isOnboarding && missionTypes.length > 0) {
      openModal();
    }
  }, [isOnboarding, missionTypes]);

  useEffect(() => {
    if (typeof step === 'number') {
      setActiveStep(step);
    }
  }, [step, setActiveStep]);

  return (
    <Fragment>
      <MultiStepFlow
        {...getTestId('MultiStepFlow.92380c33-e681-4353-9325-32e6b233b7b1')}
        activeStep={activeStep}
        states={state}>
        <FamilyMissionList
          {...getTestId(
            'FamilyMissionList.956bc963-13be-47bd-9e8d-7d6e192db9ce'
          )}
          activeTab={activeTab}
          onAddNewMission={() => {
            clearState();
            openModal();
          }}
        />
        <EnterMissionDetails
          {...getTestId(
            'EnterMissionDetails.ca67e18d-7084-47aa-ab79-8576ef47ee6c'
          )}
          onSubmitMissionDetails={onSubmitMissionDetails}
        />
        <AddMoney
          {...getTestId('AddMoney.276c78cf-45ab-46d8-87ca-5ecd5240c55d')}
          onSubmit={onEnterMoney}
        />
        <EnterDate
          {...getTestId('EnterDate.118bae6a-17f8-41d3-a7e0-e9eb5c0eaa72')}
          onSubmit={onSubmitDate}
        />
        <Confirmation
          {...getTestId('Confirmation.308e93d5-f0e1-4c39-b8dd-e6aa042de305')}
          onSubmit={onConfirm}
        />
        <FamilyMissionSuccess
          {...getTestId(
            'FamilyMissionSuccess.d99a2c8e-0d44-458e-aa2e-ef66326bff02'
          )}
          data={creationResponse}
          isEdit={!!familyMission}
        />
      </MultiStepFlow>
      <SliderModalV2
        {...getTestId('SliderModalV2.547cfbab-d03d-4732-9a16-4cf8f7aa9400')}
        ref={modalRef}
        header={t('FW.DropDModel.Title')}
        onClose={() => {}}
        withHeader={false}
        icon={{
          name: 'Cancel',
          style: styles.modalIcon,
          onClick: closeModal,
        }}
        maxHeight={height}
        snapPoint={height}
        style={styles.modalContainer}>
        {missionTypes
          .filter(({enabled}) => enabled)
          .map((item) => (
            <TouchableOpacity
              key={item.key}
              style={styles.itemContainer}
              onPress={() => {
                setMissionType(item.key);
                closeModal();
                setActiveStep(1);
              }}>
              <View style={[styles.center, {backgroundColor: item.color}]}>
                <SvgXml xml={item.icon} width={22} height={22} />
              </View>
              <Text size="14">{t(item.label)}</Text>
            </TouchableOpacity>
          ))}
      </SliderModalV2>
      <Loader
        {...getTestId('Loader.1678e7cd-92b5-4fe3-a25c-84a5b163535e')}
        visible={missionLoading || updateLoading || missionTypesLoading}
      />
    </Fragment>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    modalContainer: {
      backgroundColor: AppStylesV2.background_light,
      paddingTop: AppStylesV2.tabs_height * 0.5,
    },
    modalIcon: {marginRight: 20, marginLeft: -20},
    icon: {width: 22, height: 22},
    itemContainer: {
      padding: AppStylesV2.page_padding,
      backgroundColor: AppStylesV2.background_default,
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 10,
      columnGap: 12,
      borderRadius: 16,
      width: '90%',
      alignSelf: 'center',
    },
    center: {
      width: 42,
      height: 42,
      borderRadius: 42,
      alignItems: 'center',
      justifyContent: 'center',
    },
    headerStyle: {paddingTop: 0},
    headerTextStyle: {
      color: AppStylesV2.content_heading,
      fontWeight: 'normal',
      fontSize: 16,
    },
  });
