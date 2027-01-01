//@flow

import getTestId from 'urpay/utils/getTestId';
import {Tabs} from '../../components/Tabs';
import React from 'react';
import PageContainer from '../../components/PageContainer';
import {Style} from '../expenseAddGroupExpense/addContactsGroup.style';
import {SearchInput} from '../../components/SearchInput/searchInput';
import Text from '../../components/Text';
import {useTranslation} from 'react-i18next';
import {SliderModalTitle} from '../../components/SliderModalV2/sliderModalV2';
import {ContactsGroup} from '../expenseAddGroupExpense/expenssesContactsFromGroup';
import {Contacts} from '../expenseAddGroupExpense/expenssesContactsFromContacts';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {AddNonContact} from '../expenseAddGroupExpense/addNewNumber';
import type {AddExpenseContextType2} from './newAddExpense';
import {useTheme} from 'src/Theme/useTheme';
type Props = {
  withTabs: boolean,
  setGroupMembers: () => void,
  groupMembers: any,
  updateGroupMember: () => void,
  isItemInGroup: (item: any) => void,
  initialNewContacts: any,
  allMembers: any,
  updateMembersFromGroup: () => void,
  resetContacts: () => void,
};

export const ExpensesContactsPage = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const [tab, setTab] = React.useState(0);
  const [searchable, setSearchable] = React.useState(null);
  const {t} = useTranslation();
  const addNewNumberRef = React.useRef();

  const openAddNewNumber = () => {
    addNewNumberRef.current.open('top');
  };
  const tabChanger = (index) => {
    props.resetContacts();

    setTab(index);
  };

  return (
    <>
      <PageContainer
        {...getTestId('PageContainer.fc359de1-d6f8-4512-b9ec-d86f8f659f64')}
        style={Style.mainContainer}
        withPadding={true}>
        <SliderModalTitle
          {...getTestId(
            'SliderModalTitle.cb96e0bd-d43e-4d54-bda6-8dd23987c086'
          )}
          title={t(
            tab === 0 ? 'expenses.selectContacts' : 'expenses.selectGroup'
          )}
        />
        <Text
          {...getTestId('Text.7c498a13-f326-47f5-903c-7d1adc14d410')}
          style={{
            paddingVertical: AppStylesV2.page_padding,
            textAlign: 'center',
          }}
          color={AppStylesV2.content_paragraph}
          size={6}>
          {t('expenses.messages.addContact')}
        </Text>
        <SearchInput
          withBorder={true}
          onChange={setSearchable}
          placeholder={t('expenses.searchForAContact')}
          placeholderTextColor={AppStylesV2.content_paragraph}
        />
        {props.withTabs && (
          <Tabs
            {...getTestId('Tabs.0ea7d32e-48f6-479c-b583-4de31b2082ba')}
            type={2}
            items={[t('expenses.contacts'), t('expenses.groups')]}
            activeTab={tab}
            onPress={tabChanger}
          />
        )}
        {(tab == 0) === true && (
          <Contacts
            {...getTestId('Contacts.ad7ea7cf-ea58-465d-a9f6-12a3b7e677ac')}
            updateGroupMember={props.updateGroupMember}
            groupMembers={props.groupMembers}
            setGroupMembers={props.setGroupMembers}
            isItemInGroup={props.isItemInGroup}
            openNewNumber={openAddNewNumber}
            searchValue={searchable}
            initialNewContacts={props.initialNewContacts}
            allMembers={props.allMembers}
          />
        )}
        {tab === 1 && (
          <ContactsGroup
            {...getTestId('ContactsGroup.73818db2-de73-4170-ae94-071e7e7036d4')}
            getGroupMembers={props.updateMembersFromGroup}
            searchValue={searchable}
          />
        )}
      </PageContainer>
      <AddNonContact
        {...getTestId('AddNonContact.c4350d8c-a825-4007-82b9-f972601c9510')}
        ref={addNewNumberRef}
      />
    </>
  );
};

export const ExpensesContactsPageContext = (props) => {
  const multiStepContext: AddExpenseContextType2 =
    React.useContext(MultiStepFlowContext);

  return (
    <ExpensesContactsPage
      {...getTestId(
        'ExpensesContactsPage.f3dfe581-b652-4d5e-9650-1bf6743105b3'
      )}
      withTabs={props.withTabs}
      resetContacts={multiStepContext.resetContacts}
      updateMembersFromGroup={multiStepContext.updateFromGroupMembers}
      setGroupMembers={multiStepContext.setGroupMembers}
      updateGroupMember={multiStepContext.updateGroupMember}
      isItemInGroup={multiStepContext.isItemInGroup}
      initialNewContacts={multiStepContext.getInitialNewContacts()}
      groupMembers={
        Object.keys(multiStepContext.config.participants).length === 0
          ? []
          : Object.values(multiStepContext.config.participants)
      }
    />
  );
};
