//@flow

import type {Node} from 'react';

import {AppHeader} from '../../../components/AppHeaderV2';
import {Avatar} from '../../../components/Avatar';
import {Loader} from '../../../components/Loader';
import {PageSpace} from '../../../components/PageSpace/pageSpace';
import Tag from '../../../components/TagsV2';
import Text from '../../../components/TextV2';
import {CancelFamilyRequest} from '../components/CancelFamilyRequest';
import {PendingStatusCategory} from '../components/PendingStatusCategory';
import {RejectFamilyRequest} from '../components/RejectRequest';
import {RequestDetailsContent} from '../components/RequestDetailsContent';
import {useFamilyRequestDetails} from '../hooks/useFamilyRequestDetails';
import {useKidAccount} from '../hooks/useKidAccount';
import {headerName} from '../utils/headerName';
import {username} from '../utils/requestName';
import {requestDetailsStatusLabel} from '../utils/statusLabel';
import {useNavigation, useRoute} from '@react-navigation/core';

import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {
  getUserProfilePic,
  getUserUpgradeConsumerRules,
} from 'urpay/redux/redux.selectors';
import {Util} from 'urpay/utils';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {PublicRoutes} from '../../../routes/RoutesList';
import {isUserInFamilyTier} from 'src/features/authentication/registration/useAuthController/utils';
import {useAuthController} from 'src/features/authentication/registration/useAuthController';
import delay from 'lodash/delay';

const FamilyRequestDetail = (): Node => {
  const [loading, setLoading] = useState(false);

  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t, i18n} = useTranslation();
  const navigation = useNavigation();
  const {isKidAccount} = useKidAccount();
  const dispatch = useDispatch();
  const {params} = useRoute();
  const {id, selectedTabIndex, onRefreshRequest, isLogin} = params || {};

  const {navigationAction} = useAuthController();
  const rules = useSelector(getUserUpgradeConsumerRules);

  const rejectSliderRef = useRef();
  const cancelFamilyRequestRef = useRef(null);

  const openRejectSlider = useCallback(() => {
    rejectSliderRef.current?.open();
  }, []);

  const userProfilePic = useSelector(getUserProfilePic);

  const {
    getFamilyRequestDetail,
    handleAcceptRequest,
    isSubmitting,
    requestDetail,
  } = useFamilyRequestDetails({id, onRefreshRequest, selectedTabIndex});

  useEffect(() => {
    (async () => {
      await getFamilyRequestDetail();
      dispatch(SetIsTabsShowing(false));
    })();
  }, []);

  const goBack = useCallback(() => {
    navigation.goBack();
    onRefreshRequest?.(selectedTabIndex === 0);
  }, [navigation, onRefreshRequest, selectedTabIndex]);

  const headerTitle = useMemo(
    () => headerName(requestDetail?.type),
    [requestDetail?.type]
  );
  const name = useMemo(() => username(requestDetail), [requestDetail]);

  const onCancelRequest = useCallback(() => {
    cancelFamilyRequestRef.current?.open();
  }, []);

  const statusLabel = useMemo(
    () =>
      requestDetailsStatusLabel()[
        requestDetail?.statusCategory === 'PENDING'
          ? 'PENDING'
          : requestDetail?.status || ''
      ],
    [requestDetail?.statusCategory, requestDetail?.status]
  );

  const imageBgColor = useMemo(
    () => Util.Functions.GetNameBgColor(name),
    [name]
  );

  const profileImg = useMemo(
    () => Util.Functions.GetProfileImageURI(requestDetail?.profilePicture),
    [requestDetail?.profilePicture]
  );

  const handleUpdateStatuses = useCallback(async () => {
    if (isLogin) {
      if (isUserInFamilyTier(rules)) {
        setLoading(true);
        await navigationAction();
        delay(() => setLoading(false), 1500);
      } else
        navigation.navigate(
          PublicRoutes.AUTHENTICATION.REGISTRATION_THROUGH_PARENT,
          {hideLeftIcon: true}
        );
    } else await getFamilyRequestDetail();
  }, [isLogin, getFamilyRequestDetail, navigation, rules, navigationAction]);

  return (
    <>
      <View
        {...getTestId('View.7c362f8d-0dcf-4ba5-a4ec-0be6d8743d2e')}
        style={styles.container}>
        <AppHeader
          {...getTestId('AppHeader.c3b7aa06-c379-4d13-abd4-d9cd0c8e0b30')}
          headerText={headerTitle}
          leftIcon={{
            icon: 'ArrowLeft',
            fill: AppStylesV2.primary,
            action: goBack,
          }}
          bgColor={AppStylesV2.background_default}
        />
        <PageSpace
          {...getTestId('PageSpace.b86c2e51-f9f3-4aa8-a650-8d00c4aa50e1')}
          size={30}
        />
        <View
          {...getTestId('View.d272f624-9767-418d-88ba-74ce12c863ce')}
          style={{justifyContent: 'center'}}>
          {isKidAccount ? (
            <Avatar
              {...getTestId('Avatar.cba34a6a-f97f-4001-a127-e2bbce900fe5')}
              color={AppStylesV2.content_inverted}
              name={userProfilePic || name}
              type={userProfilePic ? 'img' : 'text'}
              size={56}
              bgColor={imageBgColor}
            />
          ) : (
            <Avatar
              {...getTestId('Avatar.2c7e9bbc-c478-4508-8601-346444130bc4')}
              color={AppStylesV2.content_inverted}
              name={requestDetail?.profilePicture ? profileImg : name}
              type={requestDetail?.profilePicture ? 'img' : 'text'}
              size={56}
              bgColor={imageBgColor}
            />
          )}
          <PageSpace
            {...getTestId('PageSpace.c6049758-9f5a-43aa-9675-84e8c555c4b9')}
            size={25}
          />
          <Text
            {...getTestId('Text.40efb1f2-3481-4df5-ae28-d2b4ac2c96fa')}
            size={16}
            weight={'regular'}
            align="center"
            color={AppStylesV2.content_heading}>
            {name}
          </Text>
          <PageSpace
            {...getTestId('PageSpace.80ec9bdf-ea5b-4be5-8f4d-827678bca052')}
            size={15}
          />
          <Tag
            {...getTestId('Tag.747a5d41-c4ae-4c11-8e3e-80b1547a5905')}
            style={styles.tag}
            text={statusLabel?.label}
            textColor={statusLabel?.color}
            bgColor={statusLabel?.bgColor}
          />
        </View>
        <PageSpace
          {...getTestId('PageSpace.c429f09b-4d36-4c94-984f-49119e37af6d')}
          size={25}
        />

        <RequestDetailsContent requestDetail={requestDetail} />
      </View>
      {requestDetail?.statusCategory === 'PENDING' && !loading ? (
        <PendingStatusCategory
          isKidAccount={isKidAccount}
          handleAcceptRequest={handleAcceptRequest}
          handleCancelRequest={onCancelRequest}
          handleReject={openRejectSlider}
        />
      ) : null}
      <RejectFamilyRequest
        {...getTestId(
          'RejectFamilyRequest.6fa0417d-7de2-4dc5-afc6-a347a7fe3f43'
        )}
        selectedItem={requestDetail}
        ref={rejectSliderRef}
        updateStatuses={getFamilyRequestDetail}
      />
      <Loader
        {...getTestId('Loader.f7d37510-8f68-4ccb-b9a3-a81ed5d20ef4')}
        visible={isSubmitting || loading}
      />
      <CancelFamilyRequest
        ref={cancelFamilyRequestRef}
        selectedItem={requestDetail}
        updateStatuses={handleUpdateStatuses}
      />
    </>
  );
};

export default FamilyRequestDetail;

const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      backgroundColor: AppStylesV2.background_default,
      flex: 1,
    },
    tag: {
      padding: 6,
      alignSelf: 'center',
    },
    cardContainer: {
      paddingHorizontal: AppStylesV2.page_padding,
    },
    button: {
      paddingHorizontal: AppStylesV2.page_padding,
      flex: 0.25,
      backgroundColor: AppStylesV2.background_default,
    },
    cancelButton: {
      paddingHorizontal: AppStylesV2.page_padding,
      flex: 0.13,
      backgroundColor: AppStylesV2.background_default,
    },
  });
