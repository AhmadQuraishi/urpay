// @flow

import type { SliderRefProps } from '../transactions.list/accountListDetails/index.type';
import type { Node } from 'react';
import { AppHeader } from '../../components/AppHeaderV2';
import { Loader } from '../../components/Loader';
import PageContainer from '../../components/PageContainer';
import QRCodeViewShot from '../../components/QRCodeViewShot';
import { Tabs } from '../../components/Tabs/Tabs1';
import { InviteFriendsTab } from './components/InviteFriendsTab';
import { ReferralCodeTab } from './components/ReferralCodeTab';
import { ShareOptionsModal } from './components/ShareOptionsModal';
import { getInviteFriendLink } from './hooks/useLink';
import { useReferralCode } from './hooks/useReferralCode';
import { useReferralDetails } from './hooks/useReferralDetails';
import { useNavigation } from '@react-navigation/core';

import React, {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import { useTranslation } from 'react-i18next';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import { useDispatch, useSelector } from 'react-redux';
import API from 'urpay/api';
import { SetIsTabsShowing, SetToast } from 'urpay/redux/redux.actions';
import {
  getHasPendingLinkToFamilyRequest,
  getUserConsumerId,
  getUserFirstNameAndLastNameBasedOnLang,
  getUserTierCode,
} from 'urpay/redux/redux.selectors';
import { Util } from 'urpay/utils';
import getTestId from 'urpay/utils/getTestId';
import { useTheme } from 'src/Theme/useTheme';
import { useStyle } from 'src/Theme/useStyle';

export const Rewards = (): Node => {
  const { AppStylesV2 } = useTheme();
  const styles = useStyle(style);
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const tierCode = useSelector(getUserTierCode);
  const userConsumerId = useSelector(getUserConsumerId);
  const hasPendingLinkToFamilyRequest = useSelector(
    getHasPendingLinkToFamilyRequest
  );
  const firstNameAndLastNameBasedOnLang = useSelector(
    getUserFirstNameAndLastNameBasedOnLang
  );

  const { users, submitting } = useReferralDetails();
  const { referralCode, shareReferralCode, copyReferralCode } =
    useReferralCode();

  const [selectedTab, setSelectedTab] = useState(0);
  const [didShareQRCode, setShareQRCode] = useState(false);
  const [link, setLink] = useState('');

  const modalRef = useRef<SliderRefProps>(null);

  // Check if user is entitled to Invite Friend feature
  const isInviteFriendEntitled = useMemo(
    () =>
      Util.Functions.IsItemEntitled(Util.Constants.ITEM_ENTITLEMENTS.BRANCH_IO)
        ?.entitled ?? false,
    []
  );

  const tabItems = useMemo(() => {
    const items = [];
    if (isInviteFriendEntitled) {
      items.push(t('Referral.AdultRef.Tab1'));
    }
    items.push(t('Referral.AdultRef.Tab2'));
    return items;
  }, [isInviteFriendEntitled, t]);

  const isKidAccount = useMemo(
    () =>
      ['EXTERNAL_FAMILY', 'FAMILY'].includes(tierCode) ||
      hasPendingLinkToFamilyRequest,
    [tierCode, hasPendingLinkToFamilyRequest]
  );

  useEffect(() => {
    (async () => {
      try {
        const inviteUrl = await getInviteFriendLink(userConsumerId);
        setLink(inviteUrl);
      } catch (err) {
        dispatch(SetToast(API.getErrorMessage(err.errorCode), 'warning'));
      }
    })();
  }, [dispatch, userConsumerId]);

  useEffect(() => {
    dispatch(SetIsTabsShowing(false));
    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, []);

  const openInviteFriendsOptionModal = useCallback(
    () => modalRef.current?.open(),
    []
  );
  const closeInviteFriendsOptionModal = useCallback(
    () => modalRef.current?.close(),
    []
  );

  const onCaptureImage = useCallback(
    async (uri: string) => {
      await Util.Functions.ShareImage(
        t('ShareQRCode.Button'),
        uri,
        undefined,
        'Urpay App'
      );
      setShareQRCode(false);
    },
    [t]
  );

  const handleQrCodeSharing = useCallback(() => {
    setShareQRCode(true);
    closeInviteFriendsOptionModal();
  }, [closeInviteFriendsOptionModal]);

  const isTabVisible = useMemo(
    () => isKidAccount || tabItems.length < 2 || !isInviteFriendEntitled,
    [isKidAccount, tabItems.length, isInviteFriendEntitled]
  );

  useEffect(() => {
    if (!isInviteFriendEntitled && selectedTab === 0) {
      setSelectedTab(1);
    }
  }, [isInviteFriendEntitled, selectedTab]);

  return (
    <Fragment>
      <SafeAreaView
        {...getTestId('SafeAreaView.38600764-3a63-4233-a544-e220d3cd27d5')}
        style={styles.safeArea}
      >
        <AppHeader disableSafeArea 
          bgColor={AppStylesV2.background_default}
          statusBarStyle={'dark-content'}
          headerText={t('Referral.NewVER.Header')}
          leftIcon={{
            icon: 'ArrowLeft',
            action: () => navigation.goBack(),
          }}
        />
        <PageContainer
          {...getTestId('PageContainer.eb300b0b-2e61-45c8-99f1-50d7ddb63444')}
          style={styles.pageContainer}
          withScroll={true}
          bgColor={AppStylesV2.background_default}
          withBottomPadding={true}
        >
          {isTabVisible ? null : (
            <Tabs
              {...getTestId('Tabs.c013129a-a22b-4e3e-b9e4-b7d3d1b93736')}
              items={tabItems}
              activeTab={selectedTab}
              onPress={setSelectedTab}
              unActiveBgColor={AppStylesV2.background_gray_10}
              unActiveFontColor={AppStylesV2.content_paragraph}
            />
          )}
          {selectedTab === 0 && isInviteFriendEntitled ? (
            <InviteFriendsTab
              link={link}
              onShareLink={openInviteFriendsOptionModal}
              isKidAccount={isKidAccount}
              referralCode={referralCode}
              copyReferralCode={copyReferralCode}
              users={users}
            />
          ) : (
            <ReferralCodeTab
              referralCode={referralCode}
              shareReferralCode={shareReferralCode}
              copyReferralCode={copyReferralCode}
            />
          )}
        </PageContainer>
        <Loader
          {...getTestId('Loader.6c32c110-7d73-4085-bce5-09aa48c130d0')}
          visible={submitting}
        />

        <ShareOptionsModal
          ref={modalRef}
          link={link}
          onQrCodeShare={handleQrCodeSharing}
          referralCode={referralCode}
        />
      </SafeAreaView>
      {link && didShareQRCode ? (
        <QRCodeViewShot
          {...getTestId('QRCodeViewShot.22df3530-ea40-4a4b-8174-7a20d44e0c3e')}
          onCaptureImage={onCaptureImage}
          qrData={link}
          userName={firstNameAndLastNameBasedOnLang}
          containerStyle={styles.qrContainer}
          urpayIconContainerStyle={styles.urpayIconContainer}
          pieceSize={9}
          imageContainerStyle={styles.imageContainer}
          delay={Util.Functions.IsIOS() ? 500 : 1000}
        />
      ) : null}
    </Fragment>
  );
};

const style = (AppStylesV2) =>
  StyleSheet.create({
    safeArea: {
      flex: 0,
      height: '100%',
      backgroundColor: AppStylesV2.background_default,
    },
    pageContainer: {
      marginTop: 16,
    },
    qrContainer: {
      left: widthPercentageToDP(100),
    },
    urpayIconContainer: {
      flex: 1,
      justifyContent: 'flex-end',
      marginBottom: 36,
    },
    imageContainer: {
      height: 450,
      marginTop: heightPercentageToDP(5),
    },
  });
