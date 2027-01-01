// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import PageContainer from '../../components/PageContainer';
import {useTranslation} from 'react-i18next';
import Icon from '../../components/Icons';
import {I18nManager, TextInput, View} from 'react-native';
import {AppHeader} from '../../components/AppHeader';
import {PrivateRoutes} from '../../routes/RoutesList';
import {useNavigation} from '@react-navigation/core';
import API from '../../api';
import {ListView} from '../../components/ListView';
import {Dashboard_HeaderText} from '../dashboard/headerText';
import {useDispatch} from 'react-redux';

import _ from 'lodash';
import {GroupExpense} from '../expenseAddGroupExpense';
import {SetToast} from 'urpay/redux/redux.actions';
import {GroupExpenseSlider} from './expandGroupSlider';
import {CloseGroupExpense} from '../expenseAddGroupExpense/closeGroupSlider';
import {GroupListItem} from './groupListItem';
import {ExpenseListEmptyListView} from '../expenseAddGroupExpense/expenssEptyView';
import {GetUserExpenseGroupsType} from '../../features/Qatta/api/splitwise.types';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};

export const AllGroups = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [filteredGroups, setFilteredGroups] = React.useState(null);
  const [groups, setGroups]: GetUserExpenseGroupsType[] = React.useState(null);
  const addGroupModelRef = React.useRef();
  const currentPage = React.useRef(0);
  const paginationDetails = React.useRef<{
    limit: number,
    totalRecords: number,
  }>({limit: 20, totalRecords: null});
  //const [item, setItem] = React.useState(null);
  const selectedGroup = React.useRef<GetUserExpenseGroupsType>(null);
  const closeRef = React.useRef();
  const expandRef = React.useRef();
  const expandSliderRef = React.useRef();
  React.useEffect(() => {
    groupListGetAction();
  }, []);

  const getGroups = async (pageNum?: number = 0) => {
    try {
      const groupResponse =
        await API.API_Calls.Splitwise.getUserExpenseGroupsWithBalance({
          limit: paginationDetails.current.limit,
          offset: pageNum * paginationDetails.current.limit,
          outputType: 'ALL_WITH_BALANCE',
        });
      if (groupResponse.withError === true) {
        dispatch(
          SetToast(API.getErrorMessage(groupResponse.withError), 'danger')
        );
        setGroups([]);
      }
      return groupResponse;
    } catch (e) {
      setGroups([]);
    }
    return Promise.resolve();
  };

  const updatePaginationData = (pageNum: number, response) => {
    paginationDetails.current = {
      ...paginationDetails.current,
      totalRecords: response.count,
    };
    if (pageNum === 0) {
      setGroups(response.groups);
    } else {
      setGroups((prevState) => {
        return [...(prevState || []), ...response.groups];
      });
    }
    if (selectedGroup.current === null) {
      return;
    }

    const newItem = response.groups.find(
      (element: GetUserExpenseGroupsType) =>
        element.groupId === selectedGroup.current.groupId
    );
    if (newItem !== undefined) {
      selectedGroup.current = newItem;
    }
  };

  const groupListGetAction = async (pageNum?: number = 0) => {
    const groupData = await getGroups(pageNum);
    if (groupData !== undefined) {
      updatePaginationData(pageNum, groupData);
    }
  };
  const getSelectedGroup = () => {
    return selectedGroup.current;
  };
  const setSelectedGroup = (group: any) => {
    selectedGroup.current = group;
    expandRef.current.changeGroup(selectedGroup.current);
  };

  const goBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      navigation.navigate(PrivateRoutes.DASHBOARD.DASHBOARD);
    }
  };

  const onSearch = (value) => {
    if (!value) {
      setFilteredGroups(null);
    } else {
      const result = _.filter(groups, (group) => {
        return (
          group.groupName.toLowerCase().indexOf(value.trim().toLowerCase()) > -1
        );
      });
      setFilteredGroups(result);
    }
  };

  const addNewGroup = () => {
    addGroupModelRef.current.open('top');
  };

  const expandDetails = () => {
    expandSliderRef.current.open('top');
  };
  const closeGroup = (newItem) => {
    closeRef.current.open();
  };

  const EptyList = () => {
    return (
      <PageContainer
        {...getTestId('PageContainer.23ed2652-ce7f-4df0-8364-7308f87b7561')}
        style={{backgroundColor: AppStylesV2.background_light}}>
        <Icon
          {...getTestId('Icon.db6dda79-29e0-4795-b724-7e87ba1fb433')}
          name={'ListEmptyComponent'}
          width={100}
          height={100}
          fill={AppStylesV2.content_paragraph}
        />
      </PageContainer>
    );
  };
  const onGroupCreated = async (creationStatus: boolean) => {
    addGroupModelRef.current.close();
    dispatch(SetToast(t('expenses.messages.createGroupSuccess', 'success')));
    await groupListGetAction();
  };
  const onGroupClosed = async () => {
    closeRef.current.close();
    await groupListGetAction();
  };

  const RenderItem = ({
    item,
    index,
  }: {
    item: GetUserExpenseGroupsType,
    index: number,
  }) => {
    return (
      <GroupListItem
        {...getTestId('GroupListItem.3abd3770-7e2a-47b4-99b6-307f8b8d8afc')}
        closeGroup={closeGroup}
        expandDetails={expandDetails}
        setSelectedGroup={setSelectedGroup}
        getSelectedGroup={getSelectedGroup}
        item={item}
        index={index}
      />
    );
  };

  const renderListHeader = () => {
    return (
      <View
        {...getTestId('View.d92adc03-4081-4f45-aa59-85a31e773800')}
        style={{paddingVertical: 20}}>
        <HeaderRender
          {...getTestId('HeaderRender.cf680574-fefb-47e8-90a8-1fbb97cf21ee')}
          addNewGroup={addNewGroup}
        />
      </View>
    );
  };

  const onLoadMore = () => {
    return new Promise(async (resolve) => {
      if (
        currentPage.current * paginationDetails.current.limit >
        paginationDetails.current.totalRecords
      ) {
        return resolve();
      }
      currentPage.current = currentPage.current + 1;
      await groupListGetAction(currentPage.current);
      return resolve();
    });
  };

  const onRefresh = async (tab) => {
    currentPage.current = 0;
    await groupListGetAction();
    return Promise.resolve();
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.0eacaedd-3e72-46c4-abf0-6f2ab0034442')}
      withScroll={false}
      withPadding={false}>
      <AppHeader
        icon={'ContactsWhite'}
        showHeaderTextAsTitle={true}
        headerText={t('expenses.groups')}
        withCurve={true}
        leftIcon={{icon: 'Back', action: goBack}}
      />
      <PageContainer
        {...getTestId('PageContainer.6884f9da-1908-45ff-8f71-a5bc3af0fb08')}
        withPadding={true}
        withScroll={false}>
        <PageSpace
          {...getTestId('PageSpace.d43ea820-eec2-41d9-be8d-1dd1329b02b9')}
        />
        <View
          {...getTestId('View.ee4eadd1-cfac-4649-b525-cd2f7e9258b8')}
          style={{
            backgroundColor: AppStylesV2.background_light,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: 50,
            paddingHorizontal: AppStylesV2.page_padding,
            borderRadius: AppStylesV2.border_radius,
          }}>
          <Icon
            {...getTestId('Icon.7747f9fb-e1d1-4702-b2ed-c7fcdfcfad67')}
            name={'Search'}
            width={25}
            height={25}
            fill={AppStylesV2.content_paragraph}
            style={{
              position: 'absolute',
              marginHorizontal: AppStylesV2.page_padding,
            }}
          />
          <TextInput
            {...getTestId('TextInput.b44e56a7-cd2d-4686-8427-fa8b3bca354b')}
            onChangeText={onSearch}
            style={{
              flex: 1,
              height: '100%',
              textAlign: I18nManager.isRTL ? 'right' : 'left',
              paddingLeft: AppStylesV2.page_padding + 10,
            }}
            placeholder={t('expenses.searchForAGroup')}
            placeholderTextColor={AppStylesV2.content_paragraph}
          />
        </View>
        <PageSpace
          {...getTestId('PageSpace.ca7e05cc-919f-4ebb-8fe8-73fd5ded81c9')}
        />
        <View {...getTestId('View.4b2da2a1-cca5-46d5-8156-1763d7d0853d')}>
          <PageSpace
            {...getTestId('PageSpace.bd69d490-98b0-4d31-b602-3680a92f980d')}
          />
          <ListView
            {...getTestId('ListView.1be326c9-69ed-4c3a-bad6-07e2f9d1e308')}
            onRefresh={onRefresh}
            renderHeader={renderListHeader}
            listStyle={{
              paddingTop: 0,
              paddingBottom: AppStylesV2.tabs_height,
            }}
            ListEmptyComponent={ExpenseListEmptyListView}
            data={filteredGroups === null ? groups : filteredGroups}
            keyExtractor={'groupId'}
            onLoadMore={onLoadMore}
            renderComponent={({item, index}) => (
              <RenderItem
                index={index}
                {...getTestId(
                  'RenderItem.ec394eb8-740a-4655-8fc6-178066e6cd27' + index
                )}
                item={item}
              />
            )}
          />
        </View>
      </PageContainer>

      <GroupExpenseSlider
        {...getTestId(
          'GroupExpenseSlider.cc50cb03-228c-49d7-aa21-288b8c3e7c9b'
        )}
        ref={expandRef}
        expandSliderRef={expandSliderRef}
        updateGroupList={groupListGetAction}
        getSelectedGroup={getSelectedGroup}
      />
      <GroupExpense
        {...getTestId('GroupExpense.f2af5b40-8db5-4441-ba11-1091299dd424')}
        groupListGetAction={groupListGetAction}
        ref={addGroupModelRef}
        getSelectedGroup={getSelectedGroup}
        onSuccess={() => groupListGetAction(0)}
      />
      <CloseGroupExpense
        {...getTestId('CloseGroupExpense.5beca4aa-911c-472f-87dc-5ecf46c257b0')}
        onSuccess={onGroupClosed}
        ref={closeRef}
        getSelectedGroup={getSelectedGroup}
      />
    </PageContainer>
  );
};
const HeaderRender = React.memo(({addNewGroup}) => {
  const {t} = useTranslation();
  return (
    <Dashboard_HeaderText
      {...getTestId(
        'Dashboard_HeaderText.512f9df4-efe5-4f22-8581-a79a3b33aba2'
      )}
      title={t('expenses.groups')}
      style={{}}
      seeAllAction={addNewGroup}
      iconName={'AddCircle'}
      iconText={t('expenses.AddNewGroup')}
    />
  );
});
