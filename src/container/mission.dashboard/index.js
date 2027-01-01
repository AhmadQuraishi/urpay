// @flow

import getTestId from 'urpay/utils/getTestId';
import moment from 'moment';
import * as React from 'react';
import {useTranslation} from 'react-i18next';
import {
  DeviceEventEmitter,
  FlatList,
  Image,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import {TextInput} from 'react-native-gesture-handler';
import {useDispatch, useSelector} from 'react-redux';
import Button from '../../components/ButtonV2';
import API from '../../api';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {AppHeader} from '../../components/AppHeader';
import Icons from '../../components/Icons';
import PageContainer from '../../components/PageContainer';
import Text from '../../components/Text';
import {SetToast} from 'urpay/redux/redux.actions';
import styles from './styles';
import {useNavigation} from '@react-navigation/core';
import OTP from '../../components/OTP';
import {SliderModalV2} from '../../components/SliderModalV2/sliderModalV2';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import Icon from '../../components/Icons';
import {SuccessSendRewardDone} from './SuccessSendRewardDone';
import {Util} from 'urpay/utils';
import {Loader} from '../../components/Loader';
import {DeleteTopupModal} from './deleteTopupModal';
import _ from 'lodash';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {InsufficientBalModal} from './InsufficientModal';
import {DeleteMissionModal} from './deleteMissionModal';
import {getFamilyMembers, getUserMobile} from 'urpay/redux/redux.selectors';
import Images from 'src/components/images';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};

export const Card = ({
  title,
  description,
  type,
  onPress,
  loading,
  proofAchievement,
}) => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();

  return (
    <View
      {...getTestId('View.850da0ef-8aa4-4aeb-aebd-2c469e0e071a')}
      style={[
        style.cardContainer,
        {borderBottomWidth: type === 'Comments' ? 0 : 1},
      ]}>
      <Text
        {...getTestId('Text.f42a69a6-621d-4c36-813c-37c23f4d12eb')}
        style={style.cardTitle}>
        {title}
      </Text>
      {type === 'proof' ? (
        loading ? (
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.9996540e-4e8d-461d-878d-382173b5fd78'
            )}
            size={'small'}
          />
        ) : (
          <Text
            {...getTestId('Text.19fc0eec-34dd-483b-b03d-d5a8e83efbf9')}
            style={[
              style.cardDescription,
              {
                color: proofAchievement
                  ? AppStylesV2.content_secondary
                  : AppStylesV2.content_heading,
              },
            ]}
            onPress={onPress}>
            {description}
          </Text>
        )
      ) : (
        <Text
          {...getTestId('Text.92c2af45-d3d2-49a6-80f3-c341f7c0a4d8')}
          style={style.cardDescription}>
          {description}
        </Text>
      )}
      {loading ? (
        <ActivityIndicator
          {...getTestId(
            'ActivityIndicator.b416b27f-98d7-45db-82f2-f3e90695185a'
          )}
          size={'small'}
        />
      ) : (
        <Text
          {...getTestId('Text.c7bc22d5-76f0-4751-b326-be7b8f3b3ef4')}
          style={style.cardDescription}>
          {description}
        </Text>
      )}
    </View>
  );
};

export const MissionDashboard = (props: Props) => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const multiStepContext: AutoTopupModalContext =
    React.useContext(MultiStepFlowContext);
  const modalRef = React.useRef();
  const dateRef = React.useRef(
    moment(new Date()).format('YYYY-MM-DD hh:mm:ss').toString()
  );
  const currentStatusRef = React.useRef(null);
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [selected, setSelected] = React.useState(
    t('FamilyWallets.ParentView.Tab1')
  );
  const otpRef = React.useRef();
  const [missions, setMissions] = React.useState([]);
  const [missionDetails, setMissionDetails] = React.useState({});
  const [imgView, setImgView] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isLoadingRewards, setIsLoadingRewards] = React.useState(false);
  const [isCommentLoading, setIsCommentLoading] = React.useState(false);
  const [comment, setComment] = React.useState('');
  const [otpReference, setOTPReference] = React.useState('');
  const [proofIsLoading, setProofIsLoading] = React.useState(false);
  const [proofAchievement, setProofAchievement] = React.useState();
  const {id, statusColor, familyStatusMapping} = props.route?.params;

  const familyMembers = useSelector(getFamilyMembers);

  const currentKid = _.filter(familyMembers, ['consumerId', id]);
  const missionData = currentKid[0];
  const nameAr = `${missionData?.nameAr?.firstName} ${
    missionData?.nameAr?.fatherName !== undefined &&
    missionData?.nameAr?.fatherName
  }`;
  const nameEn = `${missionData?.nameEn?.firstName} ${
    missionData?.nameEn?.fatherName !== undefined &&
    missionData?.nameEn?.fatherName
  }`;
  const childNameRef = React.useRef('');
  childNameRef.current = i18n.language === 'ar' ? nameAr : nameEn;
  const defaultContextState = {
    missionName: '',
    missionType: '',
    missionRule: '',
    rewardAmount: 0,
    savingAmount: 0,
    startDate: '',
    endDate: '',
    familyMembers: [missionData],
    applyToAll: missionData?.applyToAll ?? false,
    submitting: false,
  };
  const [parentComment, setParentComment] = React.useState([]);
  const [submitting, setSubmitting] = React.useState(false);
  const [edit, setEdit] = React.useState(false);
  const [contextData, setContextData] = React.useState(defaultContextState);
  const [otpReff, setOTPRef] = React.useState(null);

  const userMobile = useSelector(getUserMobile);

  const lastFourDigit = userMobile.substr(userMobile.length - 4);
  const openSuccessRef = React.useRef();
  const [selectedReward, setSelectedReward] = React.useState();
  const deleteModalRef = React.useRef(null);
  const deleteMissionRef = React.useRef();
  const insufficientModalRef = React.useRef();

  React.useEffect(() => {
    getFamilyMission().then();
    const eventListener = DeviceEventEmitter.addListener(
      Util.Constants.EVENTS_LIST.UpdateMission,
      () => {
        getFamilyMission().then();
      }
    );
    return () => {
      eventListener.remove();
    };
  }, []);

  const open = () => {
    modalRef.current.open('top');
  };

  const rejectMemberReward = async () => {
    const data = {
      missionId: missionDetails?.familyMission?.missionId,
    };
    try {
      setIsLoadingRewards(true);
      let response = await API.API_Calls.Family.rejectFamilyMemberRewardRequest(
        {
          ...data,
        }
      );
      if (response.withError === true) {
        setIsLoadingRewards(false);
        throw response;
      }
      deleteClose();
      setIsLoadingRewards(false);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setIsLoadingRewards(false);
      await getFamilyMission();
    }
  };
  const openOtp = async () => {
    const data = {
      missionId: selectedReward?.missionId,
    };
    try {
      setIsLoadingRewards(true);
      let response = await API.API_Calls.Family.validateFamilyRewardRequest({
        ...data,
      });
      if (response.withError === true) {
        setIsLoadingRewards(false);
        throw response;
      }
      generateOTP();
      setIsLoadingRewards(false);
    } catch (e) {
      if (e?.errorCode === 'E430025') {
        insufficientModalRef?.current?.open('top');
      } else {
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
    } finally {
      setIsLoadingRewards(false);
    }
  };

  const generateOTP = async () => {
    setIsLoadingRewards(true);
    try {
      const response = await API.API_Calls.Authentication.generateOTP({
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.SEND_REWARD,
        params: {
          AMOUNT: selectedReward?.rewardAmount?.toString(),
          DATE_TIME: dateRef.current,
        },
      });
      if (response.withError === true) {
        setIsLoadingRewards(false);
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return Promise.resolve(false);
      }
      setIsLoadingRewards(false);
      setOTPReference(response?.body?.OTPReference);
      API.setHeaderData({otpToken: response.body.OTPToken});
      modalRef.current.close();
      otpRef.current.open('top');
      return Promise.resolve(true);
    } catch (e) {
      setIsLoadingRewards(false);
      otpRef.current.open('top');
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      return Promise.resolve(false);
    }
  };
  const close = () => {
    modalRef.current.close();
  };
  const deleteOpen = () => {
    deleteModalRef.current.open();
  };
  const deleteMissionOpen = () => {
    deleteMissionRef.current.open();
  };
  const deleteMissionClose = () => {
    deleteMissionRef.current.close();
  };
  const deleteClose = () => {
    deleteModalRef?.current?.close();
  };
  const insufficientClose = () => {
    insufficientModalRef?.current?.close();
  };

  const getStatusByType = (status) => {
    if (!status) {
      currentStatusRef.current = 0;
      return '';
    } else if (status === 'Ongoing') {
      currentStatusRef.current = 1;
      return 'OPEN';
    } else if (status === 'Closed') {
      currentStatusRef.current = 3;
      return 'CLOSED';
    } else if (status === 'Completed') {
      currentStatusRef.current = 2;
      return 'ACHIEVED';
    }
  };
  const getFamilyMission = async (status) => {
    const data = {
      familyMemberConsumerId: id,
      limit: 30,
      offset: 0,
    };
    if (status) {
      data.missionStatusCategory = getStatusByType(status);
    } else {
      setSelected(null);
    }
    try {
      setMissions([]);
      setIsLoading(true);
      let response = await API.API_Calls.Family.getFamilyMissions({
        ...data,
      });
      if (response.withError === true) {
        setIsLoading(false);
        throw response;
      }
      setMissions(response.body?.familyMissions);
      setIsLoading(false);
      return response.body;
    } catch (e) {
      setIsLoading(false);
    }
  };
  const getMissionById = async (missionId) => {
    setMissionDetails({});
    setIsLoading(true);
    try {
      let response = await API.API_Calls.Family.getMissionsById({
        missionId,
      });
      if (response.withError === true) {
        return;
      } else {
        setMissionDetails(response?.body);
        setProofAchievement(false);
        if (response?.body?.proofOfAchievement) {
          await getProofOfAcheivement(response?.body);
        }
        await filterComment(response?.body);
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
    // finally {
    //   setIsLoading(false);
    // }
  };

  const deleteMissionById = async () => {
    // return
    setIsLoading(true);
    try {
      let response = await API.API_Calls.Family.deleteFamilyMission({
        missionId: missionDetails?.familyMission?.missionId,
      });
      if (response.withError === true) {
        return;
      }
      // return
      setIsLoading(false);
      deleteMissionClose();
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setIsLoading(false);
      await getFamilyMission();
    }
  };

  const addComment = async (missionId) => {
    if (!comment) {
      return;
    }
    const data = {
      comment: comment,
      missionId: missionId,
    };
    try {
      setComment('');
      setIsCommentLoading(true);
      let response = await API.API_Calls.Family.AddfamilyMissionsComment({
        ...data,
      });
      if (response.withError === true) {
        setIsCommentLoading(false);
        throw response;
      }
      setIsCommentLoading(false);
      getMissionById(missionId);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setIsCommentLoading(false);
    }
  };
  const getProofOfAcheivement = async (details) => {
    setProofIsLoading(true);
    const data = {
      proofOfAchievementReferenceId:
        details?.proofOfAchievement?.proofOfAchievementReference,
      missionId: details?.familyMission?.missionId,
    };
    try {
      if (!details?.proofOfAchievement?.proofOfAchievementReference) {
        return;
      }
      let response = await API.API_Calls.Family.getMissionProof({
        ...data,
      });
      if (response.withError === true) {
        setProofAchievement(false);
        setProofIsLoading(false);
        return;
      } else {
        setProofAchievement(response?.body);
      }
    } catch (e) {
      return;
      // dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setProofIsLoading(false);
      setIsLoading(false);
    }
  };
  const goBack = React.useCallback(() => {
    props.navigation.goBack();
  }, []);
  const CircleIcon = ({image, color}) => {
    return (
      <View
        {...getTestId('View.3e4ca44c-f8a2-4935-b15e-776edd830095')}
        style={[style.circle, {backgroundColor: color}]}>
        <Image
          {...getTestId('Image.8fa8f004-9109-43cf-be67-fbbd042338e6')}
          source={image}
          style={style.itemIcon}
        />
      </View>
    );
  };
  const navigateToCreateMissions = () => {
    const {missions, onRefresh, id} = props.route.params;
    navigation.navigate('MultiStepMissions', {
      onRefresh: onRefresh,
      missions: missions,
      activeStep: 1,
      id: id,
    });
  };
  const navigateToEditMissions = (item, index) => {
    const {missions, onRefresh} = props.route.params;
    _.delay(() =>
      navigation.navigate('MultiStepMissions', {
        onRefresh: onRefresh,
        missions: missions,
        missionItem: item,
        activeStep: 1,
        edit: true,
        missionId: item.missionId,
      })
    );
  };
  const getStatus = (status) => {
    if (status === 'NOT_STARTED') {
      return t('FamilyWallets.Missions.Tab5');
    } else if (status === 'REWARDED') {
      return t('FamilyWallets.Missions.Tab6');
    } else if (status === 'REWARD_INITIATED') {
      return t('FamilyWallets.Missions.Tab4');
    } else if (status === 'ACHIEVED') {
      return t('FamilyWallets.Missions.Tab11');
    } else if (status === 'STARTED') {
      return t('FamilyWallets.Missions.Tab3');
    } else if (status === 'REJECTED') {
      return t('FamilyWallets.Missions.Tab7');
    } else if (status === 'NOT_ACHIEVED') {
      return t('FamilyWallets.Missions.Tab9');
    } else if (status === 'REWARD_FAILED') {
      return t('FamilyWallets.Missions.Tab8');
    }
  };
  const getIcons = (status) => {
    return require('../../assets/img/defaultImgOption2.png');
  };
  const getColors = (status) => {
    switch (status) {
      case 'ACADEMIC':
        return '#8433A0';
      case 'SAVING':
        return '#C34646';
      case 'SPORT':
        return '#DF6747';
      case 'HEALTH':
        return '#37AFA9';
      case 'ENTERTAINMENT':
        return '#FFD31A';
      case 'TRAVEL':
        return '#2097C2';
      case 'OTHER':
        return '#195174';
    }
  };
  const filterComment = async (data) => {
    setIsLoading(true);
    try {
      setParentComment(_.filter(data?.comments, ['senderType', 'PARENT']));
    } catch (e) {
      // dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setIsLoading(false);
    }
  };
  const submitOTP = async (otp) => {
    setIsLoadingRewards(true);
    try {
      const response = await API.API_Calls.Authentication.validateOTP({
        otp: otp,
        otpRef: otpReference,
        mobileNumber: userMobile,
        purpose: Util.Constants.OTP_GENERATION_PURPOSE.SEND_REWARD,
        params: {
          AMOUNT: selectedReward?.rewardAmount?.toString(),
          DATE_TIME: dateRef.current,
        },
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        setIsLoadingRewards(false);
        return Promise.reject();
      }
      API.setHeaderData({otpToken: response.body.otpToken});
      setIsLoadingRewards(false);
      sendReward();
    } catch (e) {
      setIsLoadingRewards(false);
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      // setIsSubmittingOTP(false);
      return Promise.reject();
    }
  };
  const sendReward = async () => {
    const data = {
      missionId: selectedReward?.missionId,
    };
    try {
      setIsLoadingRewards(true);
      let response = await API.API_Calls.Family.sendFamilyRewardRequest({
        ...data,
      });
      if (response.withError === true) {
        setIsLoadingRewards(false);
        throw response;
      }
      setIsLoadingRewards(false);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setIsLoadingRewards(false);
    }
    otpRef.current.close();
    openSuccessRef.current.open('top');
  };
  const onSendSuccessRewardClosed = async () => {
    await getFamilyMission();
    openSuccessRef.current.close();
  };

  //   const ImagePreview = () => {
  //     return ();
  //   };
  const Item = ({item, index, name}) => (
    <View {...getTestId('View.c696b251-854c-4fd0-a403-ead15cf4262a')}>
      <TouchableOpacity
        {...getTestId('TouchableOpacity.b2d05852-446a-41c0-a38f-9ae710f5d5b7')}
        onPress={() => {
          getMissionById(item?.missionId);
          const tempData = JSON.parse(JSON.stringify(missions));
          tempData?.map((i, ind) => {
            if (index === ind) {
              i.isOpen = !item?.isOpen;
            } else {
              i.isOpen = false;
            }
          });
          setMissions(tempData);
        }}
        style={[
          style.itemContainer,
          {borderBottomWidth: index === missions.length - 1 ? 0 : 1},
        ]}>
        <CircleIcon
          {...getTestId('CircleIcon.ee784d5b-da73-4b9b-b9a7-52b5dbe7fdc1')}
          image={getIcons(item?.missionType)}
          color={getColors(item?.missionType)}
        />
        {item?.missionStatus === 'ACHIEVED' ? (
          <View
            {...getTestId('View.1fe5454f-22df-4768-97d5-cfbdfc86e629')}
            style={style.greenDot}
          />
        ) : null}
        <View
          {...getTestId('View.7c0a9432-f0cd-4c9b-a09e-7928ebba43ae')}
          style={style.descriptionInfo}>
          <Text
            {...getTestId('Text.6f2e3259-559d-4be8-8396-ba9de82bb024')}
            numberOfLines={1}
            style={style.itemTitle}>
            {item?.missionName}
          </Text>
          <Text
            {...getTestId('Text.af16c0b0-aee1-43d9-a4c8-24692291b849')}
            numberOfLines={1}
            style={style.itemDescription(item?.missionStatus === 'ACHIEVED')}>
            {getStatus(item?.missionStatus)}
          </Text>
        </View>
        <View
          {...getTestId('View.5889249e-5796-4796-a75f-338086516766')}
          style={style.pricingInfo}>
          <Text
            {...getTestId('Text.cd5dc1b8-4d07-48f4-b0cd-2fda6de5a10f')}
            numberOfLines={1}
            style={style.itemTitle}>
            {'SAR ' + item?.rewardAmount}
          </Text>
          <Text
            {...getTestId('Text.4d7c5e4a-ae38-4ce4-898b-02d5b3b9452f')}
            numberOfLines={1}
            style={style.dateDescription}>
            {moment(item?.endDate).format('MMM DD')}
          </Text>
        </View>
      </TouchableOpacity>
      {item?.isOpen && (
        <>
          {isLoading ? (
            <ActivityIndicator
              {...getTestId(
                'ActivityIndicator.ad093cef-adf8-4a48-9b42-015dd41c8b0e'
              )}
              size="small"
              style={style.loader}
            />
          ) : (
            <View {...getTestId('View.026d67fc-d684-41bb-a82d-dcb3652ebcf2')}>
              <Card
                title={t('FamilyWallets.ParentView.Label1')}
                description={
                  _.find(Util.Constants.MISSION_TYPE, {
                    value: _.capitalize(item?.missionType),
                  })?.label
                }
              />
              <Card
                title={t('FamilyWallets.ParentView.Label2')}
                description={item?.missionName}
              />
              {item?.missionType === 'SAVING' ? (
                <Card
                  title={t('FamilyWallets.ConfirmaMission.Label8')}
                  description={
                    'SAR ' + Util.Functions.MoneyFormat(item?.savingAmount)
                  }
                />
              ) : (
                <Card
                  title={t('FamilyWallets.ParentView.Label3')}
                  description={item?.missionRule}
                />
              )}
              <Card
                title={t('FamilyWallets.ParentView.Label4')}
                description={
                  'SAR ' + Util.Functions.MoneyFormat(item?.rewardAmount)
                }
              />
              <Card
                title={t('FamilyWallets.ParentView.Label5')}
                description={moment(item?.startDate).format('MMM DD, YYYY')}
              />
              <Card
                title={t('FamilyWallets.ParentView.Label6')}
                description={moment(item?.endDate).format('MMM DD, YYYY')}
              />

              <Card
                title={t('FamilyWallets.ParentView.Label7')}
                loading={proofIsLoading}
                proofAchievement={proofAchievement}
                description={
                  proofAchievement
                    ? t('FamilyWallets.ParentView.ViewProof.status1')
                    : t('FamilyWallets.ParentView.ViewProof.status2')
                }
                type="proof"
                onPress={() =>
                  proofAchievement
                    ? navigation.navigate('ProofViewModal', {
                        imageUrl: proofAchievement?.proofOfAchievementContent,
                      })
                    : ''
                }
              />
              {item?.missionStatus === 'REWARDED' && (
                <Card
                  title={t('FamilyWallets.ParentView.Label10')}
                  description={t('FamilyWallets.Missions.Tab6')}
                />
              )}
              {(item?.missionStatus === 'REJECTED' ||
                item?.missionStatus === 'NOT_ACHIEVED') && (
                <Card
                  title={t('FamilyWallets.ParentView.Label10')}
                  description={t('FamilyWallets.Missions.Tab7')}
                />
              )}
              <View
                {...getTestId('View.5f0e6c22-c7e5-4636-938e-a50fd32d311f')}
                style={style.commentContainer}>
                <Card
                  title={t('FamilyWallets.ParentView.Label8')}
                  description={`${parentComment.length}/2`}
                  type="Comments"
                />
                {missionDetails?.comments?.map((i) => (
                  <View
                    {...getTestId('View.b7264d66-8d37-4342-a28d-437896002a1b')}
                    style={
                      i?.senderType !== 'CHILD'
                        ? style.sendChatContainer
                        : style.receiverChatContainer
                    }>
                    <Text
                      {...getTestId(
                        'Text.ad01055b-e268-4e2d-870d-d7685f6ae936'
                      )}
                      style={
                        i?.senderType !== 'CHILD'
                          ? style.commentTextSender
                          : style.commentText
                      }>
                      {i?.comment}
                    </Text>
                  </View>
                ))}
                {(item?.missionStatus === 'ACHIEVED' ||
                  item?.missionStatus === 'STARTED') && (
                  <View
                    {...getTestId('View.45dd815f-c1af-45b5-b69a-d0f2b80666ec')}
                    style={style.commentInputContainer}>
                    <View
                      {...getTestId(
                        'View.6b878f09-ce9a-4548-b1f1-b88847a16350'
                      )}
                      style={{flex: 4}}>
                      <TextInput
                        {...getTestId(
                          'TextInput.a728fab3-e685-48cc-99a2-e97f03147809'
                        )}
                        style={style.commentTextInput}
                        multiline
                        placeholder={t('FamilyWallets.ParentView.Placeholder')}
                        placeholderTextColor={AppStylesV2.background_dark_40}
                        maxLength={80}
                        value={comment}
                        onChangeText={(text) => setComment(text)}
                      />
                    </View>
                    {isCommentLoading ? (
                      <ActivityIndicator
                        {...getTestId(
                          'ActivityIndicator.82ad8b3c-645a-4fed-a25f-ed4b75b89302'
                        )}
                        size="small"
                        style={style.commentLoader}
                      />
                    ) : (
                      <TouchableOpacity
                        {...getTestId(
                          'TouchableOpacity.b7565bc0-0da2-4a89-aea2-c0b95509597f'
                        )}
                        style={style.cummentSubmit}
                        disabled={
                          comment.length < 1 ||
                          comment.length > 80 ||
                          parentComment.length >= 2
                        }
                        onPress={() => {
                          addComment(item?.missionId);
                        }}>
                        <Images
                          {...getTestId(
                            'Images.abfc457e-70e5-41bd-b1f6-65fa1d8c28cb'
                          )}
                          name={'submit_arrow'}
                          style={style.submitImg}
                        />
                      </TouchableOpacity>
                    )}
                  </View>
                )}
                {(item?.missionStatus === 'STARTED' ||
                  item?.missionStatus === 'NOT_STARTED') && (
                  <>
                    <View
                      {...getTestId(
                        'View.bacfb083-9b74-4194-b22a-752bbe0363ca'
                      )}
                      style={style.buttonContainer}>
                      <TouchableOpacity
                        {...getTestId(
                          'TouchableOpacity.22fa2470-868c-4add-b23b-2e12f698c96e'
                        )}
                        style={style.buttonSubContainer}
                        onPress={() => {
                          navigateToEditMissions(item, index), setEdit(true);
                        }}>
                        <Images
                          {...getTestId(
                            'Images.138d606f-0141-40ed-8d30-9444946a11d9'
                          )}
                          name={'Edit'}
                          style={style.editImg}
                        />
                        <Text
                          {...getTestId(
                            'Text.33260919-3cf7-438b-aedd-ae238d79d270'
                          )}
                          style={style.buttonTitle}>
                          {t('FamilyWallets.ParentView.IconicButton1')}
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        {...getTestId(
                          'TouchableOpacity.c6671e40-a6d8-4bfb-b5eb-3811f8920343'
                        )}
                        onPress={() => {
                          deleteMissionOpen();
                          // openSuccessRef.current.open('top');
                        }}
                        style={style.buttonSubContainer}>
                        <Images
                          {...getTestId(
                            'Images.65f54b82-91e5-4a77-99d3-e4e5825f3c77'
                          )}
                          name={'delete'}
                          style={style.deleteImg}
                        />
                        <Text
                          {...getTestId(
                            'Text.6b701d03-8324-457d-8c93-7907b582172a'
                          )}
                          style={style.buttonTitle}>
                          {t('FamilyWallets.ParentView.IconicButton2')}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </>
                )}
                {item?.missionStatus === 'ACHIEVED' && (
                  <>
                    <View
                      {...getTestId(
                        'View.5722f2de-523b-4ce2-b166-7eaa105749ce'
                      )}
                      style={style.buttonContainer}>
                      <TouchableOpacity
                        {...getTestId(
                          'TouchableOpacity.c67be316-052b-4aae-9784-cb226b7545da'
                        )}
                        style={style.buttonSubContainer}
                        onPress={() => deleteOpen()}>
                        <Images
                          {...getTestId(
                            'Images.4431cf92-ed63-435f-8495-c7709350d372'
                          )}
                          name={'cross'}
                          style={style.crossIcon}
                        />
                        <Text
                          {...getTestId(
                            'Text.9c3d6526-75de-4eff-a304-db01d5bd1713'
                          )}
                          style={style.failedText}>
                          {t('FamilyWallets.ParentView.IconicButton3')}
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        {...getTestId(
                          'TouchableOpacity.3e45e9d1-2dab-4be9-91f7-b5926cadf293'
                        )}
                        onPressIn={() => {
                          setSelectedReward(item);

                          open();
                          // openSuccessRef.current.open('top');
                        }}
                        style={style.buttonSubContainer}>
                        <Images
                          {...getTestId(
                            'Images.daee5867-5879-42b5-9b49-cb5fa45a5c37'
                          )}
                          name={'SendReward'}
                          style={style.sendRewardIcon}
                        />
                        <Text
                          {...getTestId(
                            'Text.64a3656d-0b0d-4a14-899a-b6b04ecec8be'
                          )}
                          style={style.failedText}>
                          {t('FamilyWallets.ParentView.IconicButton4')}
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </>
                )}
              </View>
            </View>
          )}
        </>
      )}
    </View>
  );

  return (
    <PageContainer
      {...getTestId('PageContainer.b5dc1ea4-faa1-4ba7-b55e-821078ed4c4e')}
      withPadding={false}
      withScroll={false}>
      <AppHeader
        headerText={t('FamilyWallets.ParentView.Header')}
        icon={'Notifications'}
        showHeaderTextAsTitle={true}
        leftIcon={{icon: 'Back', action: goBack}}
      />
      <PageContainer
        {...getTestId('PageContainer.129372e8-a4dd-458d-a17f-45a322a678eb')}
        withPadding={true}
        withScroll={false}
        withBottomPadding={false}
        style={{marginTop: 20}}>
        {props.data === null ? (
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.b8c426c3-526b-4d6a-b5e1-e822e0cf0f27'
            )}
          />
        ) : (
          <>
            <View
              {...getTestId('View.eb8ab156-47a9-4856-8da6-66f953e59096')}
              style={style.childContainer}>
              <Text
                {...getTestId('Text.da012fb7-7976-42e5-811b-596e7988ea79')}
                style={style.title}>
                {t('FamilyWallets.ParentView.Section')}
              </Text>
              <TouchableOpacity
                {...getTestId(
                  'TouchableOpacity.1831f415-3f44-423d-bf89-ab865829ede3'
                )}
                style={style.row2}
                onPress={() => navigateToCreateMissions()}>
                <Icons
                  {...getTestId('Icons.d317a3d6-e662-4e88-b972-49397df8d629')}
                  name={'AddCircle'}
                  height={16}
                  width={16}
                  fill={AppStylesV2.content_secondary}
                />
                <Text
                  {...getTestId('Text.0ac334ab-0421-48aa-932f-f48f3e6adace')}
                  style={style.addMissionText}>
                  {t('FamilyWallets.ParentView.ActionButton')}
                </Text>
              </TouchableOpacity>
              <View {...getTestId('View.5e01d6a5-4adb-42c6-be0b-16cd77145329')}>
                <ScrollView
                  {...getTestId(
                    'ScrollView.c81820b0-a08f-4a5d-a72f-c09042a73727'
                  )}
                  horizontal={true}
                  showsVerticalScrollIndicator={false}
                  showsHorizontalScrollIndicator={false}
                  style={style.row3}>
                  <TouchableOpacity
                    {...getTestId(
                      'TouchableOpacity.167aa546-0b2f-47c5-aa83-8ded783441a9'
                    )}
                    onPress={async () => {
                      await getFamilyMission();
                    }}
                    style={[
                      style.chipContainer,
                      {
                        backgroundColor:
                          selected === null
                            ? AppStylesV2.button_primary
                            : AppStylesV2.button_secondary,
                      },
                    ]}>
                    <Text
                      {...getTestId(
                        'Text.be86e04b-7c62-4ac3-a2bf-42afb9da5640'
                      )}
                      style={[
                        style.chipText,
                        {
                          color:
                            selected === null
                              ? AppStylesV2.content_heading
                              : AppStylesV2.content_secondary,
                        },
                      ]}>
                      {'  ' + t('FamilyWallets.Missions.Tab1') + '  '}
                    </Text>
                  </TouchableOpacity>
                  <PageSpace
                    {...getTestId(
                      'PageSpace.673fc621-d5a1-420d-8104-a6e4536fa04d'
                    )}
                  />
                  {Util.Constants.Mission_Filter_List.map((i) => {
                    return (
                      <TouchableOpacity
                        {...getTestId(
                          'TouchableOpacity.9a9ba6cd-0b67-4c68-beb6-52bfe018083f'
                        )}
                        onPress={() => {
                          setSelected(i.value);
                          getFamilyMission(i.value);
                        }}
                        style={[
                          style.chipContainer,
                          {
                            backgroundColor:
                              selected === i.value
                                ? AppStylesV2.button_primary
                                : AppStylesV2.button_secondary,
                          },
                        ]}>
                        <Text
                          {...getTestId(
                            'Text.3b353af5-9d4a-4501-9b94-9e58299365b8'
                          )}
                          style={[
                            style.chipText,
                            {
                              color:
                                selected === i.value
                                  ? AppStylesV2.content_heading
                                  : AppStylesV2.content_secondary,
                            },
                          ]}>
                          {i.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </ScrollView>
              </View>
              <FlatList
                {...getTestId('FlatList.7588267a-fed0-40fd-a57b-31e937950e24')}
                data={missions}
                renderItem={Item}
                keyExtractor={(i) => i?.missionId}
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                ListEmptyComponent={
                  isLoading ? (
                    <ActivityIndicator
                      {...getTestId(
                        'ActivityIndicator.e0018b29-b737-46b7-b6aa-0c02035e16db'
                      )}
                      style={style.loader}
                      size="large"
                    />
                  ) : (
                    <View
                      {...getTestId(
                        'View.813565aa-0ccf-4105-9770-f5260326c7a6'
                      )}
                      style={style.listEmptyContainer}>
                      <Icon
                        {...getTestId(
                          'Icon.157d5657-e9df-419c-a6fe-0e9e13039e31'
                        )}
                        name={'KidMissionDashboard'}
                        width={180}
                        height={180}
                      />
                      <Text
                        {...getTestId(
                          'Text.ee74a43e-900c-4050-a7f4-e53d1f5d5fd1'
                        )}
                        style={style.listEmptyText}>
                        {currentStatusRef.current === null
                          ? t('FamilyWallets.EmState.Description')
                          : t(
                              `FamilyWallets.EmState${currentStatusRef.current}.Description`
                            )}
                      </Text>
                    </View>
                  )
                }
              />
            </View>
          </>
        )}

        <SliderModalV2
          {...getTestId('SliderModalV2.0c6d20cf-4d75-4351-ac72-f2d8f03fbde8')}
          ref={modalRef}
          snapPoint={600}
          showsHorizontalScrollIndicator={false}
          biggerHeader={true}
          showsVerticalScrollIndicator={false}
          scrollEnabled={false}
          style={{
            backgroundColor: AppStylesV2.background_light,
            paddingHorizontal: 20,
          }}
          withBack={true}
          backAction={close}>
          <Text
            {...getTestId('Text.6f51fc64-54d6-44aa-9a25-36629c405eff')}
            style={style.sendRewardText}>
            {t('FamilyWallets.ConfirmReward.Parent.Title')}
          </Text>
          <Text
            {...getTestId('Text.daf4ed27-ea4a-4d4c-be50-1245f336e3d0')}
            style={style.sendRewardDescription}>
            {t('FamilyWallets.ConfirmReward.Parent.Description')}
          </Text>
          <Text
            {...getTestId('Text.695b600b-cfd0-4e52-88e2-6e6c3b53002e')}
            style={style.missionTitle}>
            {t('FamilyWallets.ConfirmReward.Section1')}
          </Text>
          <Card
            title={t('FamilyWallets.ParentView.Label1')}
            description={
              _.find(Util.Constants.MISSION_TYPE, {
                value: _.capitalize(selectedReward?.missionType),
              })?.label
            }
          />
          <Card
            title={t('FamilyWallets.ParentView.Label2')}
            description={selectedReward?.missionName}
          />
          {selectedReward?.missionType === 'SAVING' ? (
            <Card
              title={t('FamilyWallets.ConfirmaMission.Label8')}
              description={
                'SAR ' +
                Util.Functions.MoneyFormat(selectedReward?.savingAmount)
              }
            />
          ) : (
            <Card
              title={t('FamilyWallets.ParentView.Label3')}
              description={selectedReward?.missionRule}
            />
          )}
          <Card
            title={t('FamilyWallets.ParentView.Label6')}
            description={moment(selectedReward?.endDate).format('MMM DD, YYYY')}
          />
          <Card
            title={t('FamilyWallets.ConfirmReward.Label5')}
            description={childNameRef.current}
          />
          <Text
            {...getTestId('Text.deb3ddec-2699-4cff-9226-abfa78af1226')}
            style={[style.missionTitle, {marginTop: 15, marginBottom: 10}]}>
            {t('FamilyWallets.ConfirmReward.Section2')}
          </Text>
          <Card
            title={t('FamilyWallets.ParentView.Label4')}
            description={
              'SAR ' + Util.Functions.MoneyFormat(selectedReward?.rewardAmount)
            }
          />
          <Button
            label={t('FamilyWallets.ConfirmReward.Button')}
            action={openOtp}
            type={'primary'}
            style={{marginTop: 40}}
          />
        </SliderModalV2>
        <SliderModalV2
          {...getTestId('SliderModalV2.35e60fbd-3f38-4600-820b-1bde36dd07cf')}
          ref={otpRef}
          snapPoint={600}
          biggerHeader={true}
          style={{
            backgroundColor: AppStylesV2.background_light,
            paddingHorizontal: 20,
          }}
          withBack={true}>
          <OTP
            {...getTestId('OTP.967d9e26-d4a7-4504-ab9b-818a1c0e1413')}
            autoFocus={true}
            submitting={submitting}
            onSubmit={submitOTP}
            title={t('authentication.verificationCode')}
            message={t('authentication.messages.3') + ' 05XXXX' + lastFourDigit}
            close={() => {}}
            resendAction={async () => {
              const otpRef = await API.API_Calls.Authentication.resendOTP(
                multiStepContext.topupData.amount,
                multiStepContext.topupData.otpDate
              );
              setOTPRef(otpRef);
            }}
          />
        </SliderModalV2>
        <SuccessSendRewardDone
          {...getTestId(
            'SuccessSendRewardDone.eaf3b578-19a6-41f2-9e7d-89e624ef6ee8'
          )}
          onSuccess={onSendSuccessRewardClosed}
          ref={openSuccessRef}
        />
        <DeleteMissionModal
          {...getTestId(
            'DeleteMissionModal.8530f8f4-d02d-44d1-a7ae-1edac8792b87'
          )}
          onSuccess={() => deleteMissionById()}
          ref={deleteMissionRef}
          onClose={deleteMissionClose}
        />
        <DeleteTopupModal
          {...getTestId(
            'DeleteTopupModal.e1a81330-4418-452b-ace5-aa004f454d4d'
          )}
          onSuccess={rejectMemberReward}
          ref={deleteModalRef}
          onClose={deleteClose}
          missionId={selectedReward?.missionId}
        />
        <InsufficientBalModal
          {...getTestId(
            'InsufficientBalModal.3843ac1f-dfac-48b1-9659-03710bd8adc8'
          )}
          onSuccess={() => {
            insufficientModalRef?.current.close();
            modalRef?.current.close();
            setTimeout(() => {
              DeviceEventEmitter.emit(Util.Constants.EVENTS_LIST.TOPUP_OPTIONS);
            }, 500);
          }}
          ref={insufficientModalRef}
          onClose={insufficientClose}
          missionId={selectedReward?.missionId}
        />
      </PageContainer>
      <Loader
        {...getTestId('Loader.9d9f0ae4-04b3-4206-9e4c-e5600ec86d87')}
        visible={isLoadingRewards}
      />
    </PageContainer>
  );
};
