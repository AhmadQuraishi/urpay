// @flow

import getTestId from 'urpay/utils/getTestId';
import React, {useEffect, useRef, useState} from 'react';
import {
  DeviceEventEmitter,
  Dimensions,
  TouchableOpacity,
  View,
} from 'react-native';
import styles from '../../../mission.dashboard/styles';
import Text from '../../../../components/Text';
import moment from 'moment/moment';
import {ActivityIndicator} from '../../../../components/ActivityIndicator';
import {TextInput} from 'react-native-gesture-handler';
import API from '../../../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch, useSelector} from 'react-redux';
import {
  SliderModalTitle,
  SliderModalV2,
} from '../../../../components/SliderModalV2/sliderModalV2';
import {useTranslation} from 'react-i18next';
import LabelValue from '../../../../components/LabelValue/labelValue';
import {Util} from 'urpay/utils';
import PageContainer from '../../../../components/PageContainer';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import ModalHeader from '../../../../components/modalHeader';
import {useNavigation} from '@react-navigation/core';
import Icon from '../../../../components/Icons';
import missionStyle from '../../../kidDashboard/Missions/style';

import {statusHandler} from '../../../kidDashboard/Missions/MissionItem';
import _ from 'lodash';
import {DeleteMissionModal} from '../../../mission.dashboard/deleteMissionModal';
import {DeleteTopupModal} from '../../../mission.dashboard/deleteTopupModal';
import {InsufficientBalModal} from '../../../mission.dashboard/InsufficientModal';
import Button from '../../../../components/ButtonV2';
import OTP from '../../../../components/OTP';
import {SuccessSendRewardDone} from '../../../mission.dashboard/SuccessSendRewardDone';
import {Card} from '../../../mission.dashboard';
import {MultiStepFlowContext} from '../../../../components/MultiStepFlow/multiStepFlow';
import type {AutoTopupModalContext} from '../../autoTopup/autoTopupModal';
import i18n from 'i18next';
import {ParentDashboardContext} from '../../index';
import type {ParentDashboardContextType} from '../../index';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {getUserMobile} from 'urpay/redux/redux.selectors';
import Images from 'src/components/images';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

const DisplayMissionDetails = (props) => {
  const {AppStylesV2} = useTheme();
  const missionStyles = useStyle(missionStyle);
  const style = useStyle(styles);
  const userMobile = useSelector(getUserMobile);

  const [missionDetails, setMissionDetails] = useState();
  const [isLoading, setIsLoading] = useState();
  const dispatch = useDispatch();
  const [comment, setComment] = useState('');
  const [isCommentLoading, setIsCommentLoading] = useState();
  const navigation = useNavigation();
  const [parentComment, setParentComment] = useState([]);
  const [proofIsLoading, setProofIsLoading] = React.useState(false);
  const [proofAchievement, setProofAchievement] = React.useState();
  const deleteModalRef = React.useRef(null);
  const modalRef = React.useRef();
  const deleteMissionRef = React.useRef();
  const insufficientModalRef = React.useRef();
  const openSuccessRef = React.useRef();
  const otpRef = React.useRef();
  const customerMobile = userMobile;
  const multiStepContext: AutoTopupModalContext =
    React.useContext(MultiStepFlowContext);
  const lastFourDigit = customerMobile.substr(customerMobile.length - 4);
  const [otpReff, setOTPRef] = React.useState(null);

  const [isLoadingRewards, setIsLoadingRewards] = React.useState(false);
  const [otpReference, setOTPReference] = React.useState('');

  const dateRef = React.useRef(
    moment(new Date()).format('YYYY-MM-DD hh:mm:ss').toString()
  );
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
      navigation.goBack();
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setIsLoadingRewards(false);
    }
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
    }
  };
  const parentDashboardContext: ParentDashboardContextType = React.useContext(
    ParentDashboardContext
  );
  const missionData = parentDashboardContext?.member;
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

  const {t} = useTranslation();
  useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    getMissionById(props.route.params?.id).then();
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, []);

  const openOtp = async () => {
    const data = {
      missionId: missionDetails?.familyMission?.missionId,
    };
    try {
      setIsLoadingRewards(true);
      let response = await API.API_Calls.Family.validateFamilyRewardRequest({
        ...data,
      });
      if (response.withError === true) {
        setIsLoadingRewards(false);
        dispatch(
          SetToast(API.getErrorMessage(response.errorCode, response), 'danger')
        );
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
          AMOUNT: missionDetails?.familyMission?.rewardAmount?.toString(),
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
  const getMissionById = async (missionId) => {
    setMissionDetails({});
    setIsLoading(true);
    try {
      let response = await API.API_Calls.Family.getMissionsById({
        missionId,
      });
      if (response.withError === true) {
        navigation.goBack();
      } else {
        await filterComment(response?.body);
        setMissionDetails(response?.body);
        setProofAchievement(false);
        if (response?.body?.proofOfAchievement) {
          await getProofOfAcheivement(response?.body);
        }
      }
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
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
          AMOUNT: missionDetails?.familyMission?.rewardAmount?.toString(),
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
      return Promise.reject();
    }
  };
  const onSendSuccessRewardClosed = async () => {
    openSuccessRef.current.close();
    navigation.goBack();
  };
  const sendReward = async () => {
    const data = {
      missionId: missionDetails?.familyMission?.missionId,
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
    _.delay(() => navigation.goBack(), 2000);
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
      await getMissionById(missionId);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    } finally {
      setIsCommentLoading(false);
    }
  };
  const data = [
    {
      label: 'line',
    },
    {
      label: t('FamilyWallets.ConfirmaMission.Label1'),
      value: missionDetails?.familyMission?.missionType,
      bold: true,
    },
    {
      label: 'line',
    },
    {
      label: t('FamilyWallets.ConfirmaMission.Label2'),
      value: missionDetails?.familyMission?.missionName,
      bold: true,
    },
    {
      label: 'line',
    },
    missionDetails?.familyMission?.missionType === 'SAVING'
      ? {
          label: t('FamilyWallets.ConfirmaMission.Label8'),

          value: Util.Functions.MoneyFormat(
            missionDetails?.familyMission?.savingAmount
          ),
          currency: 'SAR',
          type: 'amount',
          bold: true,
        }
      : {
          label: t('FamilyWallets.ConfirmaMission.Label3'),
          value: missionDetails?.familyMission?.missionRule,
          bold: true,
        },
    {
      label: 'line',
    },
    {
      label: t('FamilyWallets.ConfirmaMission.Label4'),
      value: Util.Functions.MoneyFormat(
        missionDetails?.familyMission?.rewardAmount
      ),
      currency: 'SAR',
      type: 'amount',
      bold: true,
    },
    {
      label: 'line',
    },
    {
      label: t('FamilyWallets.ConfirmaMission.Label5'),
      value: moment(missionDetails?.familyMission?.startDate).format('ll'),
      bold: true,
    },
    {
      label: 'line',
    },
    {
      label: t('FamilyWallets.ConfirmaMission.Label6'),
      value: moment(missionDetails?.familyMission?.endDate).format('ll'),
      bold: true,
    },
    {
      label: 'line',
    },
    {
      label: t('FamilyWallets.ParentView.Label7'),
      loading: proofIsLoading,
      valueColor: proofAchievement
        ? AppStylesV2.secondary_yellow
        : AppStylesV2.content_heading,
      onPress: () => {
        proofAchievement
          ? navigation.navigate('ProofViewModal', {
              imageUrl: proofAchievement?.proofOfAchievementContent,
            })
          : '';
      },
      value: proofAchievement
        ? t('FamilyWallets.ParentView.ViewProof.status1')
        : t('FamilyWallets.ParentView.ViewProof.status2'),
      bold: true,
    },
    {
      label: 'line',
    },
  ];
  return (
    <PageContainer
      {...getTestId('PageContainer.cbd3d37f-ee55-475f-ae86-4fbc8079a9af')}
      withPadding={true}
      withScroll={false}
      withBottomPadding={true}
      bgColor={AppStylesV2.background_light}
      style={{
        marginTop: 0,
      }}>
      {missionDetails === null ? (
        <ActivityIndicator
          {...getTestId(
            'ActivityIndicator.1ec34d5b-da4a-477e-b7ff-062d10ef9057'
          )}
        />
      ) : (
        <>
          <ModalHeader
            {...getTestId('ModalHeader.ad97feda-9c25-4efa-a502-2a88aeda3c46')}
            onClose={() => navigation.goBack()}
          />

          <View
            {...getTestId('View.22d2d23f-5158-4459-a955-d9db36ac2459')}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '99%',
            }}>
            <View
              {...getTestId('View.27b654c6-7ee5-4f9c-a114-03f233a5a207')}
              style={{flexDirection: 'row', justifyContent: 'flex-start'}}>
              <Icon
                {...getTestId('Icon.1fe89bd1-b461-47b2-b7a3-be02edf78d6d')}
                name={missionDetails?.familyMission?.missionType?.toLowerCase()}
                width={40}
                height={40}
              />
              {missionDetails?.familyMission?.missionStatus === 'ACHIEVED' ? (
                <View
                  {...getTestId('View.81a5573a-bf46-40c9-8dd1-7883aad3c4de')}
                  style={[
                    missionStyles.iconStatus,
                    {backgroundColor: AppStylesV2.new_color_57},
                  ]}
                />
              ) : missionDetails?.familyMission?.missionStatus ===
                'REWARDED' ? (
                <Images
                  {...getTestId('Image.16c47bb4-620d-4f19-8ee6-7a9d798e3f49')}
                  name={'FullStar'}
                  width={18}
                  height={18}
                  style={missionStyles.imageContainer}
                />
              ) : null}
              <View
                {...getTestId('View.ff82cfb6-9f3a-4ea8-a1ee-e7152b7fa0b7')}
                style={{marginHorizontal: 20}}>
                <Text
                  {...getTestId('Text.6566aaa4-dafb-485e-847c-a0916d859eb5')}
                  color={AppStylesV2.content_heading}
                  weight={'bold'}
                  align={'left'}
                  size={6.5}>
                  {missionDetails?.familyMission?.missionName}
                </Text>
                <Text
                  {...getTestId('Text.9f064fa6-82cc-45f6-8415-fbeb34c05fea')}
                  color={
                    statusHandler(missionDetails?.familyMission?.missionStatus)
                      ?.color
                  }
                  weight={'regular'}
                  align={'center'}
                  size={6}>
                  {t(
                    statusHandler(missionDetails?.familyMission?.missionStatus)
                      ?.status
                  )}
                </Text>
              </View>
            </View>
            <View
              {...getTestId('View.21203e62-23fa-43ed-9d16-de5bf8f5de0b')}
              style={{justifyContent: 'flex-end'}}>
              <Text
                {...getTestId('Text.4d31adec-b84b-4084-93d6-6b36daff4995')}
                color={AppStylesV2.content_heading}
                weight={'bold'}
                align={'center'}
                size={6.5}>
                {'SAR  ' + missionDetails?.familyMission?.rewardAmount}
              </Text>
              <Text
                {...getTestId('Text.27c44162-73a9-4726-bffa-f69af3c282ff')}
                color={AppStylesV2.content_paragraph}
                weight={'light'}
                align={'center'}
                size={3}>
                {moment(missionDetails?.familyMission?.endDate).format(
                  'MMM DD'
                )}
              </Text>
            </View>
          </View>
          <>
            {isLoading ? (
              <ActivityIndicator
                {...getTestId(
                  'ActivityIndicator.518d99a6-868c-4400-92f3-36ccb036a67b'
                )}
                size="small"
                style={style.loader}
              />
            ) : (
              <KeyboardAwareScrollView
                {...getTestId(
                  'KeyboardAwareScrollView.652217c5-0e65-45b4-bcf9-95943b651f9b'
                )}
                showsVerticalScrollIndicator={false}>
                <LabelValue data={data} />
                <View style={style.commentContainer}>
                  <SliderModalTitle
                    {...getTestId(
                      'SliderModalTitle.45fcf141-9f43-4a9b-b5d9-2f37e2b553a1'
                    )}
                    subTitle={`${t('FamilyWallets.ParentView.Label8')}  (${
                      parentComment.length
                    }/2)`}
                    style={missionStyles.commentTitle}
                  />
                  {missionDetails?.comments?.map((i, index) => (
                    <View
                      key={`view-${index}`}
                      {...getTestId(
                        'View.31d2bd83-ccba-4925-8cec-73b49831759b.' + index
                      )}
                      style={
                        i?.senderType !== 'CHILD'
                          ? style.sendChatContainer
                          : style.receiverChatContainer
                      }>
                      <Text
                        {...getTestId(
                          'Text.3cf2df2f-defa-4d46-b8f4-1bf2caa18197.' + index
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
                  <View
                    {...getTestId('View.57414442-8095-4d26-bfa6-f88554a217d7')}
                    style={style.commentInputContainer}>
                    <View
                      {...getTestId(
                        'View.423883fc-0377-4f89-be70-c4ccd1f23d49'
                      )}
                      style={{flex: 4}}>
                      <TextInput
                        {...getTestId(
                          'TextInput.474ae831-103d-4d74-9d4b-a03d99b8219e'
                        )}
                        style={style.commentTextInput}
                        placeholder={t('FamilyWallets.ParentView.Placeholder')}
                        maxLength={80}
                        placeholderTextColor={AppStylesV2.background_dark_40}
                        value={comment}
                        onChangeText={(text) => setComment(text)}
                      />
                    </View>
                    {isCommentLoading ? (
                      <ActivityIndicator
                        {...getTestId(
                          'ActivityIndicator.5740912c-4303-4250-834c-012d7a6352bb'
                        )}
                        size="small"
                        style={style.commentLoader}
                      />
                    ) : (
                      <TouchableOpacity
                        {...getTestId(
                          'TouchableOpacity.e8c32b4e-cb75-4f4a-98f1-9f9c06323853'
                        )}
                        style={style.cummentSubmit}
                        disabled={
                          comment.length < 1 ||
                          comment.length > 80 ||
                          parentComment.length >= 2
                        }
                        onPress={() => {
                          addComment(props.route.params?.id).then((r) => {});
                        }}>
                        <Icon
                          {...getTestId(
                            'Icon.0d7a48a4-b291-45b9-bb14-e4e50ef4613c'
                          )}
                          width={15}
                          height={15}
                          name={'SubmitArrow'}
                          style={style.submitImg}
                        />
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              </KeyboardAwareScrollView>
            )}
          </>
        </>
      )}
      {missionDetails?.familyMission?.missionStatus === 'ACHIEVED' && (
        <>
          <View
            {...getTestId('View.6c966c41-4bcb-44a7-8e4c-d4c816b896ed')}
            style={[
              style.buttonContainer,
              {marginBottom: Dimensions.get('screen').height * 0.03},
            ]}>
            <TouchableOpacity
              {...getTestId(
                'TouchableOpacity.63011ab9-7402-41ae-969c-6e66483d6a21'
              )}
              style={style.buttonSubContainer}
              onPress={() => deleteOpen()}>
              <Images
                {...getTestId('Image.6f312023-3535-4581-b087-2ff16f3c1339')}
                name={'cross'}
                style={style.crossIcon}
              />
              <Text
                {...getTestId('Text.7fd08320-e009-4a6d-abd4-03427658322e')}
                style={style.failedText}>
                {t('FamilyWallets.ParentView.IconicButton3')}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              {...getTestId(
                'TouchableOpacity.83164a8c-0b6c-42c0-971f-cecae6112ee6'
              )}
              onPressIn={() => {
                open();
              }}
              style={style.buttonSubContainer}>
              <Images
                {...getTestId('Image.31659e2a-1d0f-44cb-a92a-755d3361ddec')}
                name={'SendReward'}
                style={style.sendRewardIcon}
              />
              <Text
                {...getTestId('Text.90490120-4885-4934-b37c-3f8577c26f7a')}
                style={style.failedText}>
                {t('FamilyWallets.ParentView.IconicButton4')}
              </Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      <SliderModalV2
        {...getTestId('SliderModalV2.c078d70e-bcb0-43a9-95cc-00b13e137f4d')}
        ref={modalRef}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        scrollEnabled={true}
        style={{
          backgroundColor: AppStylesV2.background_light,
          paddingHorizontal: 10,
        }}
        withBack={true}
        backAction={close}>
        <Text
          {...getTestId('Text.f6043952-218d-4a73-9ee2-8180f1fba22f')}
          style={style.sendRewardText}>
          {t('FamilyWallets.ConfirmReward.Parent.Title')}
        </Text>
        <Text
          {...getTestId('Text.7adb8a1b-e6ed-48f3-8bad-2fee0a0ac960')}
          style={style.sendRewardDescription}>
          {t('FamilyWallets.ConfirmReward.Parent.Description')}
        </Text>
        <Text
          {...getTestId('Text.4df0de35-0877-4376-b341-b03f868e401e')}
          style={style.missionTitle}>
          {t('FamilyWallets.ConfirmReward.Section1')}
        </Text>
        <Card
          title={t('FamilyWallets.ParentView.Label1')}
          description={
            _.find(Util.Constants.MISSION_TYPE, {
              value: _.capitalize(missionDetails?.familyMission?.missionType),
            })?.label
          }
        />
        <Card
          title={t('FamilyWallets.ParentView.Label2')}
          description={missionDetails?.familyMission?.missionName}
        />

        {missionDetails?.familyMission?.missionType === 'SAVING' ? (
          <Card
            title={t('FamilyWallets.ConfirmaMission.Label8')}
            description={
              'SAR ' +
              Util.Functions.MoneyFormat(
                missionDetails?.familyMission?.savingAmount
              )
            }
          />
        ) : (
          <Card
            title={t('FamilyWallets.ParentView.Label3')}
            description={missionDetails?.familyMission?.missionRule}
          />
        )}
        <Card
          title={t('FamilyWallets.ParentView.Label6')}
          description={moment(missionDetails?.familyMission?.endDate).format(
            'MMM DD, YYYY'
          )}
        />
        {/*<Card*/}
        {/*  title={t('FamilyWallets.ConfirmReward.Label5')}*/}
        {/*  description={childNameRef.current}*/}
        {/*/>*/}
        <Text style={[style.missionTitle, {marginTop: 15, marginBottom: 10}]}>
          {t('FamilyWallets.ConfirmReward.Section2')}
        </Text>
        <Card
          title={t('FamilyWallets.ParentView.Label4')}
          description={
            'SAR ' +
            Util.Functions.MoneyFormat(
              missionDetails?.familyMission?.rewardAmount
            )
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
        {...getTestId('SliderModalV2.57c30174-448d-4ff2-8ecf-4f89d7d6bab2')}
        ref={otpRef}
        snapPoint={600}
        biggerHeader={true}
        style={{
          backgroundColor: AppStylesV2.background_light,
          paddingHorizontal: 20,
        }}
        withBack={true}>
        <OTP
          {...getTestId('OTP.a03bef82-2ec7-4bd4-b3e4-5c38939bf45e')}
          autoFocus={true}
          submitting={false}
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
          'SuccessSendRewardDone.1fd6f80c-59dd-4e44-a75c-970e987d713d'
        )}
        onSuccess={onSendSuccessRewardClosed}
        ref={openSuccessRef}
      />
      <DeleteMissionModal
        {...getTestId(
          'DeleteMissionModal.6ac4cde0-bd12-43d2-b775-0798b9337134'
        )}
        onSuccess={() => deleteMissionById()}
        ref={deleteMissionRef}
        onClose={deleteMissionClose}
      />
      <DeleteTopupModal
        {...getTestId('DeleteTopupModal.26931a9e-442a-4a27-964b-8ad335146a5c')}
        onSuccess={rejectMemberReward}
        ref={deleteModalRef}
        onClose={deleteClose}
        fromModal={true}
        missionId={missionDetails?.familyMission?.missionId}
      />
      <InsufficientBalModal
        {...getTestId(
          'InsufficientBalModal.794f4db6-2844-4f7e-a1d5-ea0bbdca08fb'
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
        missionId={missionDetails?.familyMission?.missionId}
      />
    </PageContainer>
    // </PageContainer>
    // </View>
  );
};

export default DisplayMissionDetails;
