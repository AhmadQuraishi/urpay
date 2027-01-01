// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {Util} from 'urpay/utils';
import {Tabs} from '../../components/Tabs';
import PageContainer from '../../components/PageContainer';
import {useTranslation} from 'react-i18next';

import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import _ from 'lodash';
import Icon from '../../components/Icons';
import {DeviceEventEmitter, View} from 'react-native';
import Text from '../../components/Text';
import {ContactCard} from '../expenses/contactCard';
import {ListView} from '../../components/ListView';
import {Dashboard_HeaderText} from '../dashboard/headerText';
import {useImperativeHandle, useRef} from 'react';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {SearchInput} from '../../components/SearchInput/searchInput';
import API from '../../api';
import {GroupExpense} from '../expenseAddGroupExpense';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import type {GetUserExpenseGroupBalanceDetailsItem} from '../../features/Qatta/api/splitwise.types';
import type {newNumberType} from '../expenseAddGroupExpense/addNewNumber';
import {AddNewNumberForm} from '../expenseAddGroupExpense/addNewNumberForm';
import {getContactsList} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  addParticipants?: () => {}, // in case of inside modal
  groupMembers?: Object[],
  isAddParticipants?: boolean,
  counterRef?: any,
};

export const AddExpenseAddContact: * = React.forwardRef(
  (props: Props, ref): * => {
    const {AppStylesV2} = useTheme();
    const {t} = useTranslation();
    const multiStepContext = React.useContext(MultiStepFlowContext);
    const ContactsList = useSelector(getContactsList);
    const [permitted, setPermitted] = React.useState(false);
    const [urPayContacts, setUrPayContacts] = React.useState(null);
    const [groupContacts, setGroupContacts] = React.useState(null);
    const [filteredList, setFilteredList] = React.useState({
      searchable: null,
    });
    const [selectedTap, setSelectedTap] = React.useState(0);
    const [submitting, setSubmitting] = React.useState(false);
    const [nonUrpayContact, setNonUrpayContact] = React.useState();
    const [loading, setLoading] = React.useState(false);
    const [selectedGroup, setSelectedGroup] = React.useState(null);
    const modalRef = useRef();
    const dispatch = useDispatch();
    const [groupsList, setGroupsList] = React.useState([]);
    const addGroupModelRef = React.useRef();
    const selectedContacts = React.useRef(props.selectedContacts);
    const [newNumbers, setNewNumbers] = React.useState([]);
    const addNewContactRef = React.useRef();
    React.useEffect(() => {
      if (props.groupMembers) {
        let groupContacts = props.groupMembers;
        setGroupContacts(groupContacts);
      } else {
        checkAuthorization();
      }
    }, []);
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
    });
    React.useEffect(() => {
      if (ContactsList?.length > 0 && props.groupMembers === null) {
        getContacts();
      }
    }, [ContactsList]);
    const addNewMember = (item: newNumberType) => {
      const newItem = {
        fullName: item.name,
        mobile: item.mobile,
        isURPay: item.isUrpay,
        newContact: true,
        isActivated: true,
      };
      const isAdded = onItemSelectionChange(newItem, 'add');

      setNewNumbers((pre) => [...pre, newItem]);
    };

    const removeNewItem = (item) => {
      onItemSelectionChange(item, 'remove');
      const newList = newNumbers.filter(
        (element) => element.mobile !== item.mobile
      );
      setNewNumbers(newList);
    };

    const checkAuthorization = async () => {
      const isAuthorized = await Util.Functions.CheckContactsPermission(false);
      if (isAuthorized === false) {
        setTimeout(async () => {
          const isAuthorized =
            await Util.Functions.CheckContactsPermission(true);
          if (isAuthorized === true) {
            setPermitted(true);
            // await Util.SharedProcess.GetContactsList();
          }
        }, 1000);
      } else {
        getContacts();
      }
    };

    const getContacts = () => {
      if (ContactsList?.length === 0) {
        setUrPayContacts([]);
        return;
      }
      setUrPayContacts(ContactsList);
    };

    const getGroups = async () => {
      setLoading(true);
      try {
        const response =
          await API.API_Calls.Splitwise.getUserExpenseGroupsWithBalance({
            outputType: 'ALL_WITH_BALANCE',
            groupStatus: ['ACTIVE'],
          });
        if (response.withError === true) {
          dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
          setLoading(false);
        }
        setGroupsList(response.groups);
      } catch (e) {
        console.error('getGroups', e);
        dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      }
      setLoading(false);
    };

    const onSearch = (value) => {
      if (!value) {
        setFilteredList({searchable: null});
      } else {
        let result;

        if (selectedTap == 0) {
          result = _.filter(groupContacts || urPayContacts, (contact) => {
            return (
              contact.fullName
                ?.toLowerCase()
                .indexOf(value.trim().toLowerCase()) > -1 ||
              contact.nickName
                ?.toLowerCase()
                .indexOf(value.trim().toLowerCase()) > -1 ||
              contact.mobile.indexOf(value.trim().toLowerCase()) > -1
            );
          });
        } else if (selectedTap == 1) {
          result = _.filter(groupsList, (group) => {
            return (
              group.groupName
                .toLowerCase()
                .indexOf(value.trim().toLowerCase()) > -1
            );
          });
        }
        setFilteredList({searchable: result});
      }
    };

    const openGroupModal = (group) => {
      setSelectedGroup(group);
      modalRef.current.open();
    };
    const closeGroupModal = () => {
      modalRef.current.close();
    };

    const onContactSelect = (selectedContact) => {
      const selectedUserIndex = _.findIndex(
        selectedContacts.current,
        (contact) => contact.mobile === selectedContact.mobile
      );
      const copiedList = [...selectedContacts.current];
      if (selectedUserIndex > -1) {
        copiedList.splice(selectedUserIndex, 1);
        selectedContact.selectedContacts = copiedList;
        //props.counterRef.current = copiedList.length - 1;
      } else {
        let item = _.find(
          props.groupMembers !== undefined
            ? groupContacts
            : selectedContact.isURPay
              ? urPayContacts
              : nonUrpayContact,
          (contact) => contact.mobile === selectedContact.mobile
        );

        selectedContacts.current = [...selectedContacts, {...item}];
        if (props.isAddParticipants) {
          props.setFieldValue(`amount.${selectedContact.mobile}`, '0');
        }
      }
    };

    const onGroupSelect = (group) => {
      setSelectedGroup(group);
    };

    const renderGroup = React.useCallback(
      ({item, index}) => {
        const selected = item.groupId == selectedGroup?.groupId;
        return (
          <ContactCard
            index={index}
            {...getTestId(
              'ContactCard.5a7b7247-24d5-468e-af52-b4f9a6737a0a' + index
            )}
            item={item}
            id={item.groupId}
            name={item.groupName}
            isSelected={selected}
            secondRow={item.groupCount + ' ' + t('expenses.members')}
            isHighlighted={selected}
            img={Util.Functions.GetProfileImageURI(item.groupAvatar)}
            rightIcons={[{icon: '', action: () => null}]}
            onClick={onGroupSelect}
            showCheckBox={true}
            //isAlreadyAdded={alreadySelected}
          />
        );
      },
      [selectedGroup]
    );

    const contactsHeaderRender = () => {
      if (props?.groupMembers === null || props?.groupMembers === undefined) {
        return (
          <Dashboard_HeaderText
            {...getTestId(
              'Dashboard_HeaderText.3579955b-600c-47ab-a069-1db52c62cffa'
            )}
            title={t('expenses.contacts').toUpperCase()}
            titleSize={5}
            seeAllAction={() => addNewContactRef.current.open('top')}
            iconName={'AddCircle'}
            iconText={t('expenses.addNewContact2')}
            titleWeight={'bold'}
          />
        );
      }
      return (
        <Dashboard_HeaderText
          {...getTestId(
            'Dashboard_HeaderText.c6ee9b7c-f0b2-4394-8616-b1e8cc525f54'
          )}
          title={t('expenses.contacts').toUpperCase()}
          titleSize={5}
        />
      );
    };

    const groupsHeaderRender = () => {
      return (
        <Dashboard_HeaderText
          {...getTestId(
            'Dashboard_HeaderText.71aff996-6896-4486-900a-1f21027740d9'
          )}
          title={t('expenses.groups').toUpperCase()}
          seeAllAction={addNewGroup}
          iconName={'AddCircle'}
          iconText={t('expenses.addGroup')}
          titleSize={5}
          titleWeight={'bold'}
        />
      );
    };

    const nonUrPayContactsHeaderRender = () => {
      return (
        <Dashboard_HeaderText
          {...getTestId(
            'Dashboard_HeaderText.7c055f1a-a6c8-43c9-a52d-1a5991e9189e'
          )}
          title={t('expenses.otherContacts').toUpperCase()}
          titleSize={5}
          titleWeight={'bold'}
        />
      );
    };
    const groupCreated = (group) => {
      // getGroups();
      if (group === null) {
        return;
      }

      props.addParticipants(selectedTap, group);

      if (
        multiStepContext?.contextData?.expenseDetails.expenseTransactionId !==
        undefined
      ) {
        multiStepContext.setActiveStep(2);
      } else if (!props.isAddParticipants) {
        multiStepContext.setActiveStep(1);
      }
    };

    const renderEmpty = () => {
      return (
        <View
          {...getTestId('View.d8261c8a-3cf5-453f-b02a-8c9c0616cf72')}
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            paddingVertical: 15,
          }}>
          <Icon
            {...getTestId('Icon.47b65c59-549e-43d8-b29d-7ec9a67a16a4')}
            name={'EmptyGroups'}
            width={200}
            height={150}
          />
          <Text
            {...getTestId('Text.1f1b5f85-a8d7-4159-a0e3-4156b8b5ce65')}
            color={AppStylesV2.content_paragraph}
            size={7}
            style={{paddingVertical: 15}}>
            {t('expenses.messages.emptyGroupList')}
          </Text>
        </View>
      );
    };

    const addNewGroup = () => {
      addGroupModelRef.current.open('top');
    };
    const isItemInList = (item: any) => {
      const foundItem = selectedContacts.current.find(
        (element) => element.mobile === item.mobile
      );
      return foundItem !== undefined;
    };

    const onItemSelectionChange = (item, selectionType: 'add' | 'remove') => {
      if (selectionType === 'add') {
        if (isItemInList(item)) {
          return Util.Functions.Alert(
            t('expense.isInList'),
            t('expense.messages.thisItemIsAlreadyAdded'),
            'aa',
            t('expenses.okay'),
            null,
            () => {}
          );
        }
        selectedContacts.current.push(item);
        return true;
      } else {
        const newList = _.filter(
          selectedContacts.current,
          (x) => x.mobile !== item.mobile
        );

        selectedContacts.current = newList;
        return true;
      }
    };
    useImperativeHandle(ref, () => ({
      setSelected() {
        let disabled;
        if (selectedTap == 0) {
          if (multiStepContext?.contextData?.includeMe) {
            disabled = selectedContacts.current.length == 1;
          } else {
            disabled = selectedContacts.current.length == 0;
          }
        } else {
          if (selectedGroup !== null) {
            disabled = false;
          } else {
            disabled = true;
          }
        }
        if (selectedGroup) {
          props.addParticipants(selectedTap, selectedGroup.groupId);
        } else {
          props.addParticipants(selectedTap, selectedContacts.current);
        }
        if (
          multiStepContext?.contextData?.expenseDetails.expenseTransactionId !==
          undefined
        ) {
          multiStepContext.setActiveStep(2);
        } else if (!disabled && !props.isAddParticipants) {
          multiStepContext.setActiveStep(1);
        }
      },
    }));

    const HeaderRender = () => {
      return (
        <ListView
          {...getTestId('ListView.fbfa4fa9-078d-492d-ba0c-07c79c98f433')}
          onRefresh={() => Promise.resolve()}
          onLoadMore={() => Promise.resolve()}
          sectionHeaderTextSize={7}
          showsVerticalScrollIndicator={false}
          data={newNumbers}
          footerComponent={() => (
            <View
              {...getTestId('View.7fef911c-ce3d-4b4d-9127-c10a104eb393')}
              style={{
                borderBottomColor: AppStylesV2.border_default,
                borderBottomWidth: newNumbers.length > 0 ? 0.8 : 0,
              }}
            />
          )}
          listContainerStyle={{
            paddingTop: 0,
            marginTop: 0,
            marginBottom: 0,
            paddingBottom: 0,
          }}
          listStyle={{
            paddingTop: 10,
            margin: 0,
            marginBottom: 0,
            paddingBottom: 0,
          }}
          renderHeader={contactsHeaderRender}
          isScrollEnabled={false}
          renderComponent={({item, index}) => (
            <RenderNewNumber
              index={index}
              {...getTestId(
                'RenderNewNumber.5861713e-c93b-472f-b695-8a28bbdc8a75' + index
              )}
              item={item}
              removeItem={removeNewItem}
            />
          )}
        />
      );
    };
    const changeTap = (val) => {
      selectedContacts.current = [];
      setSelectedGroup(null);
      setFilteredList({searchable: null});
      setSelectedTap(val);
      if (val === 0) {
        checkAuthorization();
      } else {
        getGroups();
      }
    };
    return (
      <>
        <View {...getTestId('View.32f02b5f-f812-404a-826f-44cb6c4e39a1')}>
          {(props?.groupMembers === null ||
            props?.groupMembers === undefined) && (
            <SearchInput
              onChange={onSearch}
              placeholder={t('general.searchByPlaceholder')}
              withBorder={true}
              style={{marginHorizontal: AppStylesV2.page_padding}}
            />
          )}
          {!props.isAddParticipants && (
            <Tabs
              {...getTestId('Tabs.bc40b6dc-2d06-4245-a50a-f3d5cd3be671')}
              onPress={changeTap}
              items={[t('expenses.contacts'), t('expenses.groups')]}
              type={2}
              activeTab={selectedTap}
              style={{marginHorizontal: AppStylesV2.page_padding}}
            />
          )}
          <PageContainer
            {...getTestId('PageContainer.ed3d9fac-5552-4fb9-8143-06bc2641a38f')}
            withScroll={false}
            withPadding={false}
            bgColor={AppStylesV2.background_light}>
            {loading || (permitted && urPayContacts === null) ? (
              <View
                {...getTestId('View.523849f5-7f47-455d-9a8b-abc8a72e9251')}
                style={{marginVertical: AppStylesV2.page_padding}}>
                <ActivityIndicator
                  {...getTestId(
                    'ActivityIndicator.9aaafca9-4d0e-4dec-8741-e9d33700b25d'
                  )}
                />
              </View>
            ) : selectedTap === 0 ? (
              <View {...getTestId('View.9a7d2a1a-a7af-4bf2-99cb-8faf5544a425')}>
                {filteredList.searchable !== null ? (
                  <ListView
                    {...getTestId(
                      'ListView.e7215965-ba40-471d-9b35-a4ab3fc0de53'
                    )}
                    data={filteredList.searchable}
                    renderComponent={({item, index}) => (
                      <RenderContact
                        index={index}
                        {...getTestId(
                          'RenderContact.69d9236f-dc59-4562-a5c7-6dee5b689c55' +
                            index
                        )}
                        item={item}
                        isItemInList={isItemInList(item)}
                        updateContact={onItemSelectionChange}
                      />
                    )}
                    sectionHeaderTextSize={7}
                    renderHeader={HeaderRender}
                    sectionHeaderTextStyle={{
                      color: AppStylesV2.content_paragraph,
                    }}
                    onRefresh={getContacts}
                    onLoadMore={() => {}}
                    isScrollEnabled={false}
                  />
                ) : (
                  <View
                    {...getTestId('View.5a5c7fec-231b-44ae-99e3-2d9ed6d16f68')}
                    style={{flex: 1}}>
                    {groupContacts?.length > 0 ? (
                      <ListView
                        {...getTestId(
                          'ListView.dc250ff8-b0e7-40ee-b1ed-4657ff4bb153'
                        )}
                        data={groupContacts}
                        renderComponent={({item, index}) => (
                          <RenderGroupContact
                            index={index}
                            {...getTestId(
                              'RenderGroupContact.40005015-8623-4ab8-b7ba-96a00fe2ae18' +
                                index
                            )}
                            item={item}
                            isItemInList={isItemInList(item)}
                            updateContact={onItemSelectionChange}
                          />
                        )}
                        listStyle={{paddingTop: 0, margin: 0}}
                        onRefresh={getContacts}
                        keyExtractor={(item) => item.id}
                        renderHeader={contactsHeaderRender}
                        onLoadMore={() => {}}
                        isScrollEnabled={false}
                      />
                    ) : urPayContacts?.length > 0 ? (
                      <ListView
                        {...getTestId(
                          'ListView.fb8aa9b3-93b8-4f0f-8403-e48391dcac2c'
                        )}
                        listContainerStyle={{
                          paddingTop: 0,
                          margin: 0,
                        }}
                        listStyle={{
                          paddingTop: 0,
                          marginTop: 0,
                        }}
                        data={groupContacts || urPayContacts}
                        renderHeader={HeaderRender}
                        renderComponent={({item, index}) => (
                          <RenderContact
                            index={index}
                            {...getTestId(
                              'RenderContact.04c665fa-2e0f-4c04-a897-6cd0a5a6e853' +
                                index
                            )}
                            item={item}
                            isItemInList={isItemInList(item)}
                            updateContact={onItemSelectionChange}
                          />
                        )}
                        onRefresh={getContacts}
                        onLoadMore={() => {}}
                        isScrollEnabled={false}
                      />
                    ) : null}
                  </View>
                )}
              </View>
            ) : (
              <ListView
                {...getTestId('ListView.ebd9c39c-61dc-4020-9b4a-3b5d65675983')}
                data={filteredList.searchable || groupsList}
                renderComponent={renderGroup}
                renderHeader={groupsHeaderRender}
                ListEmptyComponent={renderEmpty}
                onLoadMore={() => {}}
                isScrollEnabled={false}
              />
            )}
          </PageContainer>
        </View>
        {/*<Button
          disabled={
            selectedTap == 0
              ? selectedContacts.length == 0
              : selectedGroup == null
          }*
          label={
            selectedTap == 0
              ? t('general.nextIsSelected', {
                  num:
                    (selectedContacts.length ? selectedContacts.length : 1) - 1,
                })
              : t('splitBill.next')
          }
          action={setSelected}
          style={{
            width: '92%',
            marginHorizontal: AppStylesV2.page_padding,
          }}
        />*/}
        <GroupExpense ref={addGroupModelRef} onSuccess={groupCreated} />
        <AddNewNumberForm
          {...getTestId(
            'AddNewNumberForm.1185c347-6d5f-46c0-8d8d-ae374b54100a'
          )}
          onSuccess={() => addNewContactRef.current.close()}
          addNewMobileRef={addNewContactRef}
        />
      </>
    );
  }
);

const RenderNewNumber = React.memo(({item, removeItem}) => {
  const [isSelected, setIsSelected] = React.useState(true);
  const onContactSelect = () => {
    removeItem(item);
  };

  return (
    <ContactCard
      {...getTestId('ContactCard.24bef087-aade-43f8-a2b6-22de8dbffa0a')}
      item={item}
      isURPay={item.isURPay || item.userPartyId !== undefined}
      id={item.id}
      name={item.fullName || item.nickName}
      isSelected={isSelected}
      secondRow={item.mobile}
      isHighlighted={isSelected}
      img={item.img}
      rightIcons={[{icon: '', action: () => null}]}
      onClick={onContactSelect}
      showCheckBox={true}
    />
  );
});

const RenderContact = React.memo(
  ({item, updateContact, isItemInList, index}) => {
    const [isSelected, setIsSelected] = React.useState(isItemInList);

    const onContactSelect = () => {
      if (isSelected) {
        updateContact(item, 'remove');
      } else {
        updateContact(item, 'add');
      }

      setIsSelected((pre) => !pre);
    };

    return (
      <ContactCard
        {...getTestId(
          'ContactCard.be2e4e49-7ce0-4a68-b774-f0ea005298da' + index
        )}
        item={item}
        isURPay={item.isURPay || item.userPartyId !== undefined}
        id={item.id}
        name={item.fullName || item.nickName}
        isSelected={isSelected}
        secondRow={item.mobile}
        isHighlighted={isSelected}
        img={item.img}
        rightIcons={[{icon: '', action: () => null}]}
        onClick={onContactSelect}
        showCheckBox={true}
      />
    );
  }
);

const RenderGroupContact = React.memo(({item, updateContact, isItemInList}) => {
  const [isSelected, setIsSelected] = React.useState(isItemInList);
  const onContactSelect = () => {
    if (isSelected) {
      updateContact(item, 'remove');
    } else {
      updateContact(item, 'add');
    }

    setIsSelected((pre) => !pre);
  };
  return (
    <ContactCard
      {...getTestId('ContactCard.54bea718-e603-400b-b3fd-712dbf0fc9cd')}
      item={item}
      isURPay={item.isURPay || item.userPartyId !== undefined}
      id={item.mobile}
      name={Util.Functions.returnSplitExpenseDisplayedContactNumber(
        item.mobile,
        item.nickName
      )}
      isSelected={isSelected}
      secondRow={item.mobile}
      isHighlighted={isSelected}
      img={item.img}
      rightIcons={[{icon: '', action: () => null}]}
      onClick={onContactSelect}
      showCheckBox={true}
    />
  );
});
