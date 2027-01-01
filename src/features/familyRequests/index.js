//@flow

import type {GetFamilyRequestDetailsResType} from './api/familyRequests.types';
import type {Node} from 'react';

import API from '../../api';
import HeaderWithTab from '../../components/HeaderWithTab/HeaderWithTab';
import {ListView} from '../../components/ListView';
import PageContainer from '../../components/PageContainer';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {SummeryPageWrapper} from '../../components/summaryWrapper';
import {PrivateRoutes} from '../../routes/RoutesList';
import {ApproveFamilyRequest} from './components/ApproveRequest';
import {EmptyRequestList} from './components/EmptyRequestList';
import {RejectFamilyRequest} from './components/RejectRequest';
import RequestListItem from './components/RequestListItem';
import {useFamilyRequest} from './hooks/useFamilyRequest';
import {useKidAccount} from './hooks/useKidAccount';
import {isDelinkOrMobileChange} from './utils/isDelinkOrMobileChange';
import {successMessage} from './utils/successMessage';
import {CommonActions, useNavigation} from '@react-navigation/native';

import React, {
  Fragment,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {useTranslation} from 'react-i18next';
import {StyleSheet, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {SetIsTabsShowing, SetToast} from 'urpay/redux/redux.actions';
import {getUserTierCode} from 'urpay/redux/redux.selectors';
import getTestId from 'urpay/utils/getTestId';
import {useTheme} from 'src/Theme/useTheme';
import {useStyle} from 'src/Theme/useStyle';
import {useCheckFamily} from 'src/hooks/useCheckFamily';

type PaginationConfigType = {
  pageNumber: number,
  recordPerPage: number,
  numberOfRecords: null | number,
};

export const FamilyRequestList = (): Node => {
  const currentSelectedItem = useRef<GetFamilyRequestDetailsResType | null>(
    null
  );

  const {AppStylesV2} = useTheme();
  const styles = useStyle(style);
  const {t, i18n} = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const [selectedItem, setSelectedItem] =
    useState<GetFamilyRequestDetailsResType | null>(null);

  const {checkFamily} = useCheckFamily();
  const {
    requests,
    getFamilyRequests,
    onRefreshRequestList,
    onLoadMoreRequests,
    onTabChanged,
    onRefreshRequest,
    isSubmitting,
    setIsSubmitting,
    selectedTabIndex,
  } = useFamilyRequest();

  const tierCode = useSelector(getUserTierCode);

  const isActionSucceeded = useRef(false);
  const rejectSliderRef = useRef();
  const approvalSliderRef = useRef();
  const accountType = tierCode === 'FAMILY';

  const {isKidAccount} = useKidAccount();

  useEffect(() => {
    const unmountOnFocus = navigation.addListener('focus', async () => {
      dispatch(SetIsTabsShowing(false));
      await getFamilyRequests(0);
    });
    return () => {
      dispatch(SetIsTabsShowing(true));
      unmountOnFocus();
    };
  }, [navigation, dispatch]);

  const backAction = useCallback(() => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{name: PrivateRoutes.MORENAV.MORENAV}],
      })
    );
    navigation.goBack();
  }, [navigation]);

  const updateCurrentSelectedItem = (item: GetFamilyRequestDetailsResType) => {
    setSelectedItem(item);
    currentSelectedItem.current = item;
  };

  const openApproveSlide = useCallback(
    async (item: GetFamilyRequestDetailsResType) => {
      updateCurrentSelectedItem(item);
      if (isDelinkOrMobileChange(item?.type)) {
        setIsSubmitting(true);
        try {
          const response =
            await API.API_Calls.FamilyRequest.updateFamilyRequest({
              familyRequestId: item.id,
              action: 'APPROVE',
            });
          setIsSubmitting(false);
          if (response.withError === true) {
            approvalSliderRef.current?.close();
            dispatch(
              SetToast(API.getErrorMessage(response.errorCode), 'danger')
            );
          } else {
            await checkFamily();
            approvalSliderRef.current?.close();
            updateStatuses(true);
            dispatch(SetToast(t(successMessage(item?.type)), 'success'));
          }
          await getFamilyRequests(0);
        } catch (e) {
          approvalSliderRef.current?.close();
          setIsSubmitting(false);
          return dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
        }
      }
    },
    [setIsSubmitting, dispatch, getFamilyRequests, t]
  );

  const onCloseSliders = async () => {
    if (!currentSelectedItem.current) {
      return;
    }
    if (isActionSucceeded.current) {
      await onRefreshRequestList();

      isActionSucceeded.current = false;
    }
  };
  const updateStatuses = (status: boolean = false) => {
    isActionSucceeded.current = true;
  };

  const handleRequestReject = useCallback(
    (item: GetFamilyRequestDetailsResType) => {
      setSelectedItem(item);
      rejectSliderRef.current?.open();
    },
    []
  );

  const handleRequestApprove = useCallback(
    (item: GetFamilyRequestDetailsResType) => {
      if (isDelinkOrMobileChange(item?.type)) {
        setSelectedItem(item);
        approvalSliderRef.current?.open();
      } else {
        navigation.navigate(
          PrivateRoutes.FAMILY_REQUEST.FAMILY_WALLET_LINKING,
          {
            item,
            onRefreshRequest,
            selectedTabIndex,
          }
        );
      }
    },
    [onRefreshRequest, selectedTabIndex]
  );

  const renderEmptyComponent = useCallback(() => {
    return (
      <EmptyRequestList
        isSubmitting={isSubmitting}
        selectedTabIndex={selectedTabIndex}
      />
    );
  }, [isSubmitting, selectedTabIndex]);

  const renderComponent = useCallback(
    ({item}: {item: GetFamilyRequestDetailsResType}) => (
      <Fragment>
        <RequestListItem
          item={item}
          onPressReject={handleRequestReject}
          onPressApprove={handleRequestApprove}
          selectedTabIndex={selectedTabIndex}
          onRefreshRequest={onRefreshRequest}
        />
        <PageSpace />
      </Fragment>
    ),
    [
      selectedTabIndex,
      onRefreshRequest,
      handleRequestReject,
      handleRequestApprove,
    ]
  );

  const refreshRequest = useCallback(async () => {
    await getFamilyRequests(0);
  }, [getFamilyRequests]);

  const isFamilyOrDefaultTier = useMemo(
    () => ['FAMILY', 'EXTERNAL_FAMILY', 'DEFAULT'].includes(tierCode),
    [tierCode]
  );

  return (
    <View
      {...getTestId('View.98838fd1-9e3f-44a2-87a3-cb7c25de4686')}
      style={styles.container}>
      <SummeryPageWrapper
        isScrollable={false}
        {...getTestId(
          'SummeryPageWrapper.a9635142-4003-42a1-a805-823f162a41fe'
        )}
        bgColor={
          isFamilyOrDefaultTier
            ? AppStylesV2.gradiant_color_2
            : AppStylesV2.gradiant_color_1
        }>
        <HeaderWithTab
          {...getTestId('HeaderWithTab.18690929-de28-46a2-be1f-4f372eb8f792')}
          activeIndex={selectedTabIndex}
          onTabChange={onTabChanged}
          backAction={backAction}
          headerTitle={t('WLinkingReq.Header')}
          tabs={[t('Pending.Tab'), t('Closed.Tab')]}
        />
        <PageContainer
          {...getTestId('PageContainer.57b53ac9-952c-4fb2-bd0f-9544067f3b75')}
          withScroll={false}
          withBottomPadding={true}
          bgColor={AppStylesV2.background_default}>
          <PageSpace
            size={5}
            {...getTestId('PageSpace.aa5e8173-bba6-46cb-8110-01f6a3f2819d')}
          />
          <View
            {...getTestId('View.b21964e5-c9dc-45ed-bf71-0b5e6cba575d')}
            style={{flex: 1}}>
            <ListView
              {...getTestId('ListView.7226328f-3ead-4c2b-bd34-72491251f586')}
              data={requests}
              isNoLineSeperater
              isSectionList={false}
              onLoadMore={onLoadMoreRequests}
              listContainerStyle={{
                paddingHorizontal: 0,
              }}
              ListEmptyComponent={renderEmptyComponent}
              renderComponent={renderComponent}
              listStyle={{backgroundColor: AppStylesV2.background_default}}
              onRefresh={onRefreshRequestList}
            />
          </View>
        </PageContainer>
      </SummeryPageWrapper>
      <RejectFamilyRequest
        {...getTestId(
          'RejectFamilyRequest.20bba499-4ee3-4995-b821-ec09cb35aa56'
        )}
        updateStatuses={refreshRequest}
        closeResult={onCloseSliders}
        selectedItem={selectedItem}
        ref={rejectSliderRef}
      />
      <ApproveFamilyRequest
        {...getTestId(
          'ApproveFamilyRequest.21057baa-4285-4732-8abe-8197b393ec26'
        )}
        closeResult={onCloseSliders}
        selectedItem={selectedItem}
        ref={approvalSliderRef}
        onConfirm={openApproveSlide}
      />
    </View>
  );
};
const style = (AppStylesV2) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: AppStylesV2.background_default,
    },
  });
