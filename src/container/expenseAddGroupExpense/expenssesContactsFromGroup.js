// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import _ from 'lodash';
import {ListView} from '../../components/ListView';
import type {AddGroupContextType, GroupMemberType} from './index.type';
import {useDispatch, useSelector} from 'react-redux';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {ExpenseListEmptyListView} from './expenssEptyView';
import type {AddExpenseContextType2} from '../expensesAddExpense/newAddExpense';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import Card from '../../components/Card';
import {CircleIconView} from '../../components/CircleIconView';
import {Util} from 'urpay/utils';
import Text from '../../components/Text';
import {CheckBox} from '../../components/Checkbox';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {useTheme} from 'src/Theme/useTheme';

export type ExpenseGroupType = {
  groupName: string,
  groupAvatar: string,
  groupBalanceAmount: number,
  groupBalanceAmountOwe: number,
  groupBalanceAmountOwed: number,
  groupBalanceStatus: string,
  groupCurrency: string,
  groupId: string,
  groupMembersList: {
    groupId: string,
    memberId: string,
    mobile: string,
    nickName: string,
    userPartyId: string,
  }[],
};
type Props = {
  searchValue: string,
  titleSetter: (title: string) => void,
  getGroupMembers: (group: {
    groupMembers: GroupMemberType,
    groupId: string,
  }) => void,
  getOnlyUrPay: boolean,
  groupId: string,
};

export const ContactsGroup = React.memo((props: Props) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch;
  const [groups, setGroups] = React.useState(null);
  const [filteredGroups, setFilteredGroups] = React.useState(null);
  const MultiStepContext: AddExpenseContextType2 =
    React.useContext(MultiStepFlowContext);
  React.useEffect(() => {
    getGroups();
  }, []);

  React.useEffect(() => {
    onSearch(props.searchValue);
  }, [props.searchValue]);

  const onSearch = (value) => {
    if (!value) {
      setFilteredGroups(null);
    }

    const result = _.filter(groups, (group) => {
      return group.groupName.toLowerCase().indexOf(value.trim().toLowerCase());
    });
    setFilteredGroups(result);
  };

  const getGroups = async () => {
    try {
      const groupResponse =
        await API.API_Calls.Splitwise.getUserExpenseGroupsWithBalance({
          outputType: 'ALL_WITH_MEMBERS',
        });
      if (groupResponse.withError === true) {
        dispatch(
          SetToast(API.getErrorMessage(groupResponse.withError), 'danger')
        );
      }
      setGroups(groupResponse.groups);
    } catch (e) {
      console.error(e);
    }
  };

  const updateGroupMembers = (
    index: number,
    item: ExpenseGroupType,
    isSelected: boolean = true
  ) => {
    let newGroupMemers;
    newGroupMemers = item.groupMembersList;

    getGroupMembers(newGroupMemers, item.groupId);
  };

  const getGroupMembers = (list, groupId) => {
    return props.getGroupMembers({list, groupId});
  };

  if (groups === null) {
    return (
      <ActivityIndicator
        {...getTestId('ActivityIndicator.c848767a-855b-4dee-b7f2-04a89797d7e9')}
      />
    );
  }
  return (
    <GroupLists
      {...getTestId('GroupLists.29b847f3-a136-4b2c-bb97-f86e7e08ff8a')}
      groups={groups}
      updateGroupMembers={updateGroupMembers}
    />
  );
});

const GroupLists = (props: {groups: any, updateGroupMembers: () => void}) => {
  const selectedUserIndex = React.useRef(null);
  const groupsListRefs = new Array(props.groups.length)
    .fill(null)
    .map((x) => React.useRef());

  const updateGroupMembers = (index, a, b) => {
    if (
      selectedUserIndex.current !== null &&
      selectedUserIndex.current !== index
    ) {
      groupsListRefs[selectedUserIndex.current].current?.toggle();
    }
    selectedUserIndex.current = index;

    props.updateGroupMembers(index, a, b);
  };

  // React.useEffect(() => {
  //   setTimeout(() => {
  //     groupsListRefs[1]?.current?.toggle();
  //   }, 5000);
  // }, []);

  return (
    <View
      {...getTestId('View.9d3413de-f7ae-4c16-9f3e-07e571c53429')}
      style={{flex: 1}}>
      <ListView
        {...getTestId('ListView.3263d4a8-aba7-4911-bf18-33e55c5b305c')}
        ListEmptyComponent={ExpenseListEmptyListView}
        data={props.groups}
        isScrollEnabled={false}
        renderComponent={({item, index}) => (
          <ContactGroupItem
            index={index}
            {...getTestId(
              'ContactGroupItem.5eea634a-7dc5-4cc8-8b9a-f1264842cbab' + index
            )}
            parentRef={groupsListRefs[index]}
            item={item}
            updateUser={updateGroupMembers.bind(this, index)}
            isActivate={false}
          />
        )}
      />
    </View>
  );
};

export const ExpensesContactsFromGroup = (props) => {
  const MultiStepContext: AddExpenseContextType2 =
    React.useContext(MultiStepFlowContext);

  const getGroupMembers = (list, groupId) => {
    MultiStepContext.setSelectedGroup(groupId);
    MultiStepContext.setGroupMembers(list);
  };
  return (
    <ContactsGroup
      {...getTestId('ContactsGroup.cfdffe7a-6589-4037-a8ef-9f57b9fd4f3f')}
      searchValue={props.searchValue}
      titleSetter={props.titleSetter}
      getGroupMembers={getGroupMembers}
      getOnlyUrPay={false}
      groupId={props.groupId}
    />
  );
};
type ContacGroupItemProps = {
  item: ExpenseGroupType,
  updateUser: (item: any, selected: boolean) => void,
  isActivate: boolean,
};
const ContactGroupItem = (props: ContacGroupItemProps) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const [active, setActive] = React.useState(false);

  const toggle = () => {
    const newState = !active;
    setActive(newState);
  };

  const changeSelection = () => {
    const newState = true;
    props.updateUser(props.item, newState);
    setActive(true);
  };

  React.useImperativeHandle(props.parentRef, () => ({
    toggle: toggle,
  }));

  return (
    <Card
      onPress={changeSelection}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 5,
        borderColor: AppStylesV2.border_default,
        width: '100%',
        borderBottomWidth: 0.5,
      }}>
      <CircleIconView
        {...getTestId('CircleIconView.16ea0d34-938f-4ccd-b806-74dae01a5262')}
        withSecure={true}
        type={props.item.groupAvatar ? 'img' : 'text'}
        icon={
          props.item.groupAvatar
            ? {
                name: Util.Functions.GetProfileImageURI(props.item.groupAvatar),
              }
            : {color: AppStylesV2.content_inverted}
        }
        size={50}
        ratio={0.5}
        bg={Util.Functions.GetNameBgColor(props.item.groupAvatar)}
        label={props.item.groupName}
      />
      <View
        {...getTestId('View.d2d97ba1-83b2-4f00-b991-d36dbbd37f56')}
        style={{
          flex: 1,
          flexDirection: 'column',
          marginStart: 10,
          paddingEnd: 20,
        }}>
        <Text
          {...getTestId('Text.898fd8b2-8724-443b-bba9-56994b3062b6')}
          size={5}
          numberOfLines={1}
          weight={'regular'}
          style={{color: AppStylesV2.primary_600}}>
          {props.item.groupName}
        </Text>
        <Text
          {...getTestId('Text.9eb62275-af1d-4711-bf09-4c93c790c08b')}
          size={3}
          numberOfLines={1}
          weight={'regular'}
          style={{color: AppStylesV2.primary_600}}>
          {props.item.groupMembersList.length} {t('expenses.members')}
        </Text>
      </View>
      <View
        {...getTestId('View.156aef63-28f3-447d-b275-573af8314781')}
        style={{
          marginStart: 'auto',
          // flexDirection: 'row',
          alignItems: 'flex-end',
        }}>
        <CheckBox
          isActive={active}
          color={AppStylesV2.secondary_yellow}
          size={25}
          id={props.item.groupName}
          onClick={changeSelection} // test if isAlreadyAdded then not clickable
        />
      </View>
    </Card>
  );
};
