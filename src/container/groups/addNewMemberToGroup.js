//@flow

import getTestId from 'urpay/utils/getTestId';
import {View} from 'react-native';
import React from 'react';
import {Contacts} from '../expenseAddGroupExpense/expenssesContactsFromContacts';
import {SearchInput} from '../../components/SearchInput/searchInput';
import type {GroupMemberType} from '../expenseAddGroupExpense/index.type';
import API from '../../api';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import {SetToast} from 'urpay/redux/redux.actions';
import {useDispatch} from 'react-redux';
import {Loader} from '../../components/Loader';
import {useTranslation} from 'react-i18next';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  openNewNumber: () => void,
};

export const GroupDetailsAddNewMember = React.memo(
  (props: Props) => {
    const {AppStylesV2} = useTheme();
    const {t} = useTranslation();
    const [searchedValue, setSearchedValue] = React.useState(false);
    const groupMembersRef = React.useRef([]);
    const dispatch = useDispatch();
    const [loading, setLoading] = React.useState(false);
    const MultiStepContext =
      React.useContext<ExpandGroupSlider>(MultiStepFlowContext);
    React.useEffect(() => {
      MultiStepContext.action.current = addMembers;
      MultiStepContext.updateButtons(true);
    }, []);

    const addMembers = async () => {
      return new Promise(async (resolve, reject) => {
        const formattedContact = groupMembersRef.current.map((element) => ({
          mobile: element.mobile,
          memberType: 'USER',
          nickName: element.fullName,
        }));
        try {
          setLoading(true);
          const addResponse =
            await API.API_Calls.Splitwise.addMemberToExpenseGroup({
              groupId: MultiStepContext.item.groupId,
              addMembersList: formattedContact,
            });
          if (addResponse.withError === true) {
            setLoading(false);
            dispatch(
              SetToast(API.getErrorMessage(addResponse.errorCode), 'danger')
            );
            resolve();
          }
          setLoading(false);
          dispatch(
            SetToast(t('expenses.messages.addMembersSuccessfully'), 'success')
          );

          MultiStepContext.activeStepSetter(1);
          resolve();
        } catch (e) {
          setLoading(false);
          dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
          reject(e);
        }
      });
    };
    const addToGroupMember = (item) => {
      if (groupMembersRef.current.length === 0) {
        MultiStepContext.updateButtons(false);
      }
      groupMembersRef.current.push(item);
    };

    const removeFromGroupMember = (item) => {
      groupMembersRef.current = groupMembersRef.current.filter((element) => {
        return element.mobile != item.mobile;
      });
      if (groupMembersRef.current.length === 0) {
        MultiStepContext.updateButtons(true);
      }
    };
    const updateGroupMembers = (item: GroupMemberType) => {
      let isItemInArray = isItemInGroup(item);

      if (isItemInArray === false) {
        addToGroupMember(item);
      } else {
        removeFromGroupMember(item);
      }
    };

    const setGroupMembers = (array: Array<any>) => {};
    const isItemInGroup = (item) => {
      const element = groupMembersRef.current.find(
        (element) => element.mobile === item.mobile
      );
      if (element === undefined) {
        return false;
      }
      return true;
    };
    const searchingFun = (value: string) => {
      setSearchedValue(value);
    };

    return (
      <View
        {...getTestId('View.cde3d266-f177-43d8-8e60-cd8ce4744799')}
        style={{padding: AppStylesV2.page_padding}}>
        <SearchInput
          withBorder={true}
          onChange={searchingFun}
          placeholder={t('expenses.searchForAContact')}
          placeholderTextColor={AppStylesV2.content_paragraph}
        />
        <Contacts
          {...getTestId('Contacts.c54338a9-19d8-4656-878d-ec9412a562a3')}
          searchValue={searchedValue}
          groupMembers={[]}
          isInOriginalGroup={MultiStepContext.isInOriginalGroup}
          setGroupMember={setGroupMembers}
          openNewNumber={MultiStepContext.openNewNumber}
          updateGroupMember={updateGroupMembers}
          isItemInGroup={isItemInGroup}
          disableOnSelect={true}
        />
        <Loader
          {...getTestId('Loader.12a4780c-46de-4d8e-9849-7ff161702fa4')}
          visible={loading}
        />
      </View>
    );
  },
  () => true
);
