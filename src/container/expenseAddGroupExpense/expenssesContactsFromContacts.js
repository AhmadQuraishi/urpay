// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {
  DeviceEventEmitter,
  View,
  TouchableWithoutFeedback,
  FlatList,
} from 'react-native';
import {useTranslation} from 'react-i18next';
import _ from 'lodash';
import {Util} from 'urpay/utils';
import {ListView} from '../../components/ListView';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import type {AddGroupContextType} from './index.type';

import {useDispatch, useSelector} from 'react-redux';
import {newNumberType} from './addNewNumber';
import {Dashboard_HeaderText} from '../dashboard/headerText';

import {CircleIconView} from '../../components/CircleIconView';
import Text from '../../components/Text';
import {CheckBox} from '../../components/Checkbox';
import {SetToast} from 'urpay/redux/redux.actions';
import {getContactsList} from 'urpay/redux/redux.selectors';
import {FilterDataWithSearchKey} from 'src/components/contactsList/Util';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  searchValue: string,
  groupMembers: Array<any>,
  setGroupMembers: (members: Array<any>) => void,
  openNewNumber: () => void,
  updateGroupMember: (item: any) => void,
  isItemInGroup: (item: any) => boolean,
  disableOnSelect: boolean,
  isInOriginalGroup?: (user: any) => boolean,
  initialNewContacts?: any,
  allMembers?: any,
};

export const Contacts = (props, ref) => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const ContactsList = useSelector(getContactsList);
  const [contactsList, setContactsList] = React.useState(
    props.allMembers === undefined ? [] : props.allMembers
  );
  const [searchList, setSearchList] = React.useState(null);
  const [newNumbers, setNewNumbers] = React.useState(
    props.initialNewContacts === undefined ? [] : props.initialNewContacts
  );
  const dispatch = useDispatch();
  const selectedList = React.useRef(props.groupMembers);
  const addNewContactRef = React.useRef();
  React.useEffect(() => {
    DeviceEventEmitter.addListener(
      Util.Constants.EVENTS_LIST.ADD_NEW_NUMBER,
      addNewMember
    );

    return () => {
      DeviceEventEmitter.removeListener(
        Util.Constants.EVENTS_LIST.ADD_NEW_NUMBER,
        addNewMember
      );
    };
  }, []);
  React.useEffect(() => {
    if (props.allMembers === undefined) {
      checkAuthorization();
    }
  }, [ContactsList]);
  React.useEffect(() => {
    searchListRender(props.searchValue);
  }, [props.searchValue]);

  const checkAuthorization = async () => {
    const isAuthorized = await Util.Functions.CheckContactsPermission(false);
    if (isAuthorized === false) {
      setTimeout(async () => {
        const isAuthorized = await Util.Functions.CheckContactsPermission(true);
        if (isAuthorized === true) {
          await Util.SharedProcess.GetContactsList();
          groupContactsAndSetState();
        }
      }, 1000);
    } else {
      groupContactsAndSetState();
    }
  };

  const groupContactsAndSetState = () => {
    let contacts = [];
    if (ContactsList?.length === 0) {
      setContactsList([]);
      return;
    }
    contacts = _.uniqBy(ContactsList, (x) => x.mobile);
    contacts = _.sortBy(contacts, (x) => {
      return x.fullName;
    });

    setContactsList(contacts);
  };

  const addNewMember = (item: newNumberType) => {
    if (props.disableOnSelect) {
      if (props?.isInOriginalGroup(item)) {
        return dispatch(SetToast(t('expenses.CannotAddUser'), 'danger'));
      }
    }
    const ItemInNewNumbers = newNumbers.find(
      (element) => element.mobile === item.mobile
    );
    if (props.isItemInGroup(item) && ItemInNewNumbers !== undefined) {
      return Util.Functions.Alert(
        t('expenses.isInList'),
        t('expense.messages.thisItemIsAlreadyAdded'),
        'aa',
        t('expenses.okay'),
        null,
        () => {}
      );
    }
    const newItem = {
      fullName: item.name,
      mobile: item.mobile,
      isUrpay: item.isUrpay,
      newContact: true,
      isActivated: true,
    };
    props.updateGroupMember(newItem);
    setNewNumbers((pre) => [newItem, ...pre]);
  };

  const removeNewMember = (item) => {
    const newItem = {...item, newContact: true, isActivated: true};
    props.updateGroupMember({...item, newContact: true});
    let listOfNewNumbers = newNumbers.filter((element) => {
      element.mobile !== item.mobile;
    });
    setNewNumbers(listOfNewNumbers);
  };
  const dataSection = React.useCallback(() => {
    return contactsList;
  }, [contactsList, selectedList]);

  const searchListRender = (search) => {
    if (!search) {
      setSearchList(null);
    } else {
      const contactsCopy = FilterDataWithSearchKey(
        contactsList,
        ['fullName', 'mobile'],
        search
      );

      if (contactsCopy.length === 0) {
        setSearchList(null);
      } else {
        setSearchList(contactsCopy);
      }
    }
  };

  const newNumberListHeader = () => {
    return (
      <Text
        {...getTestId('Text.3cc98d0c-7754-44d8-829e-8b43363b21e1')}
        color={AppStylesV2.content_paragraph}
        size={7}>
        {t('expenses.addedNumbers')}
      </Text>
    );
  };

  const renderItemFun = ({item, index}) => {
    return (
      <GroupMember
        index={index}
        {...getTestId(
          'GroupMember.fda037c8-9871-49dc-ac74-ed436ce7ae48' + index
        )}
        key={index}
        item={item}
        updateUser={
          item.newContact === true
            ? () => removeNewMember(item)
            : () => props.updateGroupMember(item)
        }
        isActive={props.isItemInGroup(item) || item.newContact === true}
        disableOnSelect={props.disableOnSelect}
        isInOriginalGroup={
          props.disableOnSelect ? props.isInOriginalGroup(item) : false
        }
      />
    );
  };

  const HeaderRender = React.useMemo(() => {
    return (
      <View
        {...getTestId('View.a0e86259-bbd3-4063-82cb-35f4843c86b4')}
        style={{marginTop: 0}}>
        <ListView
          {...getTestId('ListView.1ebd71f8-64a9-4ca4-b662-e841b3adf0a2')}
          onRefresh={() => Promise.resolve()}
          onLoadMore={() => Promise.resolve()}
          showsVerticalScrollIndicator={false}
          data={newNumbers}
          renderHeader={() => (
            <Dashboard_HeaderText
              {...getTestId(
                'Dashboard_HeaderText.78bd6a35-9498-4a41-84df-8758c1ca6056'
              )}
              title={t('expenses.contacts')}
              seeAllAction={
                props.allMembers === undefined ? props.openNewNumber : () => {}
              }
              iconName={props.allMembers === undefined ? 'AddCircle' : ''}
              titleSize={5}
              iconText={
                props.allMembers === undefined
                  ? t('expenses.addNewContact2')
                  : undefined
              }
              style={{paddingVertical: 20}}
            />
          )}
          isScrollEnabled={false}
          renderComponent={renderItemFun}
          withFooter={false}
          style={{
            borderBottomColor: AppStylesV2.border_default,
            borderBottomWidth: newNumbers.length > 0 ? 0.8 : 0,
          }}
          listContainerStyle
          ListFooter={() => (
            <View
              {...getTestId('View.f3585bb3-536b-4ec7-9d2c-1ab5d55594dd')}
              style={{
                borderBottomColor: AppStylesV2.border_default,
                borderBottomWidth: 0.8,
              }}
            />
          )}
          listStyle={{paddingTop: 0, marginBottom: 0}}
          renderItem={renderItemFun}
        />
      </View>
    );
  }, [newNumbers]);
  const sectionHeader = React.useCallback(({section: {title, key, data}}) => {
    if (data[0]?.isURPay === true) {
      return null;
    }
    if (!title) {
      return null;
    }
    return (
      <>
        <Text
          {...getTestId('Text.5f4504bb-6ff6-4dae-b9e5-8a4eb56dadc1')}
          size={7}
          style={{color: AppStylesV2.content_paragraph}}>
          {title}
        </Text>
      </>
    );
  }, []);

  return (
    <View
      {...getTestId('View.991c94a4-2a53-4298-98a4-58a3100de72b')}
      style={{flex: 1, width: '100%'}}>
      <FlatList
        {...getTestId('FlatList.ad3e3a45-19ae-4449-ae24-7e29bb9e9641')}
        sectionHeaderTextStyle={{color: AppStylesV2.content_paragraph}}
        sectionHeaderTextSize={7}
        showsVerticalScrollIndicator={false}
        renderHeader={HeaderRender}
        refreshing={false}
        windowSize={5}
        initialNumToRender={20}
        onRefresh={() => Promise.resolve()}
        listStyle={{padding: 0, marginTop: 0}}
        onLoadMore={() => Promise.resolve()}
        sections={searchList === null ? dataSection() : searchList}
        scrollEnabled={false}
        data={searchList === null ? dataSection() : searchList}
        isSectionList={true}
        stickySectionHeadersEnabled={false}
        renderSectionHeader={sectionHeader}
        ListHeaderComponent={HeaderRender}
        keyExtractor={(item, index) => {
          return item.mobile;
        }}
        renderItem={renderItemFun}
      />
    </View>
  );
};
Contacts.deafultProps = {
  disableOnSelect: false,
  setGroupMembers: () => {},
};
type Item = {
  groupId: string,
  memberId: string,
  mobile: string,
  nickName: string,
  userPartyId: string,
};
type GroupMemberProps = {
  item: any,
  updateUser: (item: any, selected: boolean) => void,
  isActive: boolean,
  disableOnSelect: boolean,
  isInOriginalGroup: boolean,
};
const GroupMember = React.memo(
  (props: GroupMemberProps) => {
    const {AppStylesV2} = useTheme();
    const [selected, setSelected] = React.useState(props.isActive);
    const {t} = useTranslation();
    const onUserSelect = () => {
      setSelected((pre) => !pre);

      props.updateUser(props.item);
    };

    return (
      <TouchableWithoutFeedback
        {...getTestId(
          'TouchableWithoutFeedback.7b8ad50b-552a-4eae-9aa6-33d54e6906db'
        )}
        disabled={props.isInOriginalGroup === true}
        onPress={onUserSelect}>
        <View
          {...getTestId('View.213f2aaa-057d-4794-8b38-c63d605e99a8')}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 5,
            borderBottomColor: AppStylesV2.border_default,
            width: '100%',
            padding: 10,
            paddingHorizontal: 0,
            paddingVertical: 6,

            borderBottomWidth: 0.8,
            ...AppStylesV2.shadow(),
          }}>
          <CircleIconView
            {...getTestId(
              'CircleIconView.99c3b05c-dfb5-4b6b-902a-43c47bf07b88'
            )}
            type={props.item.img ? 'img' : 'text'}
            icon={
              props.item.img
                ? {name: props.item.img}
                : {color: AppStylesV2.content_inverted}
            }
            size={50}
            ratio={1}
            bg={Util.Functions.GetNameBgColor(props.item.fullName)}
            label={props.item.fullName}
            withUrPayLogo={props.item.isURPay}
          />
          <View
            {...getTestId('View.036e1135-f7d6-4fba-9dd6-4d20d2b6bd1a')}
            style={{
              flex: 1,
              flexDirection: 'column',
              marginStart: 10,
              paddingEnd: 20,
            }}>
            <Text
              {...getTestId('Text.c004a5b1-583d-4a84-a1dd-38b35ee22932')}
              size={5}
              numberOfLines={1}
              weight={'regular'}
              style={{color: AppStylesV2.primary_600}}>
              {props.item.fullName}
            </Text>

            <Text
              {...getTestId('Text.02e13efb-a4ba-4f84-837f-3bd71b2c53dc')}
              size={3}
              numberOfLines={1}
              weight={'regular'}
              style={{color: AppStylesV2.content_paragraph, marginTop: 2}}>
              {props.item.mobile}
            </Text>
          </View>
          <View
            {...getTestId('View.53122c3d-ee06-4f3c-ab12-47cb4797d5b0')}
            style={{
              marginStart: 'auto',
              // flexDirection: 'row',
              alignItems: 'flex-end',
            }}>
            {props.disableOnSelect && props?.isInOriginalGroup ? (
              <Text
                {...getTestId('Text.fc76f20d-52a8-47d0-989c-c81f57e961fd')}
                size={3}
                numberOfLines={1}
                weight={'regular'}
                style={{color: AppStylesV2.secondary_yellow, marginTop: 2}}>
                {t('expenses.alreadyAdded')}
              </Text>
            ) : (
              <CheckBox
                isActive={selected}
                color={AppStylesV2.secondary_yellow}
                style={{borderColor: AppStylesV2.border_default}}
                size={25}
                id={props.item.mobile}
                onClick={onUserSelect} // test if isAlreadyAdded then not clickable
              />
            )}
          </View>
        </View>
      </TouchableWithoutFeedback>
    );
  },
  (pre: GroupMemberProps, next: GroupMemberProps) => true
);
Contacts.deafultProps = {
  groupMembers: [],
};

type ExpenssesContactsFromContactsContextProps = {
  searchable: string,
};

export const ExpenssesContactsFromContacts = (
  props: ExpenssesContactsFromContactsContextProps
) => {
  const MultiStepContext: AddGroupContextType =
    React.useContext(MultiStepFlowContext);

  return (
    <Contacts
      {...getTestId('Contacts.73dfb913-b525-4d3e-937a-d4331fdd976a')}
      searchValue={props.searchValue}
      groupMembers={MultiStepContext.groupMembers}
      openNewNumber={MultiStepContext.openNewNumber}
      updateGroupMember={MultiStepContext.updateGroupMember}
      setGroupMembers={MultiStepContext.setGroupMembers}
      isItemInGroup={MultiStepContext.isItemInGroup}
    />
  );
};
