// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';
import {useDispatch} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {useNavigation} from '@react-navigation/core';
import {useFocusEffect} from '@react-navigation/native';

import PageContainer from '../../components/PageContainer';
import {AppHeader} from '../../components/AppHeader';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {ListView} from '../../components/ListView';
import {SendMoneyToLocalBeneficiaryItem} from './sendMoneyToLocalBeneficiaryItem';
import {SendMoneyToLocalBeneficiaryCreateNew} from './sendMoneyToLocalBeneficiaryCreateNew';

import API from 'urpay/api';
import {SetToast} from 'urpay/redux/redux.actions';
import {SetIsTabsShowing} from 'urpay/redux/redux.actions';

type Props = {};

export const SendMoneyToLocalBeneficiary = (props: Props): React.Node => {
  const [beneficiariesList, setBeneficiariesList] = React.useState<any>(null);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {t} = useTranslation();
  const currentPage = React.useRef(0);
  const paginationDetails = React.useRef<{
    limit: number,
    totalRecords: number,
  }>({limit: 20, totalRecords: null});

  useFocusEffect(
    React.useCallback(() => {
      dispatch(SetIsTabsShowing(false));
    }, [])
  );

  React.useEffect(() => {
    getBeneficiariesList().then();
  }, []);

  const goBack = () => {
    navigation.goBack();
  };

  const getBeneficiariesList = async (pageNumber: number = 0) => {
    try {
      const response = await API.API_Calls.Beneficiaries.getBeneficiaries({
        limit: paginationDetails.current.limit,
        offset: pageNumber * paginationDetails.current.limit,
        type: 'LOCAL',
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        return;
      }
      paginationDetails.current = {
        ...paginationDetails.current,
        totalRecords: response.body.count,
      };
      if (pageNumber === 0) {
        setBeneficiariesList(response.body.beneficiariesList);
      } else {
        setBeneficiariesList([
          ...beneficiariesList,
          ...response.body.beneficiariesList,
        ]);
      }
    } catch (e) {}
    return Promise.resolve();
  };

  const onRefresh = async () => {
    return new Promise(async (resolve) => {
      await getBeneficiariesList(0);
      resolve();
    });
  };
  const onLoadMore = () => {
    return new Promise(async (resolve) => {
      if (currentPage.current * 20 > paginationDetails.current.totalRecords) {
        resolve();
      }
      currentPage.current = currentPage.current + 1;
      await getBeneficiariesList(currentPage.current);
      resolve();
    });
  };
  const renderItem = ({item, index}) => {
    return (
      <SendMoneyToLocalBeneficiaryItem
        index={index}
        {...getTestId(
          'SendMoneyToLocalBeneficiaryItem.a829a799-d6cd-4e20-b022-9740ea775bfd' +
            index
        )}
        name={item.accountHolderName}
        id={item.beneficiaryId}
        refreshBeneficiaries={onRefresh}
        countryCode={item.countryCode}
        bankName={item.bankName}
        status={item.status}
      />
    );
  };
  return (
    <PageContainer
      {...getTestId('PageContainer.16ada69f-d91b-4131-88e4-8cb4926bb923')}
      withPadding={false}
      withScroll={false}>
      <AppHeader
        icon={'ContactsWhite'}
        showHeaderTextAsTitle={true}
        headerText={t('beneficiaries.localBeneficiary')}
        withCurve={true}
        leftIcon={{icon: 'Back', action: goBack}}
      />
      {beneficiariesList === null ? (
        <ActivityIndicator
          {...getTestId(
            'ActivityIndicator.a3751881-0bfe-484b-8d40-bef0647787d6'
          )}
          size={'small'}
        />
      ) : (
        <PageContainer
          {...getTestId('PageContainer.6fc14b01-611a-451e-9b7e-af9388ca38c9')}
          withScroll={false}
          withPadding={true}
          withBottomPadding={false}
          style={{marginTop: 15}}>
          <ListView
            {...getTestId('ListView.37286152-1dbb-4549-9d8a-6ca961ccdf50')}
            data={beneficiariesList}
            onRefresh={onRefresh}
            onLoadMore={onLoadMore}
            renderComponent={renderItem}
            headerProps={{onRefresh: onRefresh}}
            renderHeader={SendMoneyToLocalBeneficiaryCreateNew}
          />
        </PageContainer>
      )}
    </PageContainer>
  );
};
