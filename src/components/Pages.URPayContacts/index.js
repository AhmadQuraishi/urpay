// @flow
import * as React from 'react';
import {FlatList, TextInput, TouchableOpacity, View} from 'react-native';
import style from './style';
import PageContainer from '../PageContainer';
import {AppHeader} from '../AppHeader';
import {AppStyles} from '../../App.style';
import {useTranslation} from 'react-i18next';
import Icon from '../Icons';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {URPayContacts_Item} from './item';
import _ from 'lodash';
import {Util} from '../../util';
import Button from '../Button';
import {SetToast} from '../../redux/redux.actions/setToast';

type Props = {
  txnType: string,
  close: (contactsList: null | {name: string, mobile: string}[]) => void,
  selectedContactsList: {name: string, mobile: string}[],
};
export const Pages_URPayContacts = (props: Props) => {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const reduxState: ReducerTypes = useSelector((state) => state);
  const [premited, setPremitted] = React.useState(false);
  const [urPayContacts, setUrPayContacts] = React.useState([]);
  const [filteredContacts, setFilteredContacts] = React.useState(null);
  const [selectedContacts, setSelectedContacts] = React.useState<string>([]);
  const [updatingList, setUpdatingList] = React.useState(false);
  // for chat
  const [oneContact, setContact] = React.useState(null);

  React.useEffect(() => {
    const premissionContact = async () => {
      if (reduxState.ContactsList === null && !premited) {
        const isAuthorized = await Util.Functions.CheckContactsPermission(
          false,
        );
        if (isAuthorized === false) {
          setTimeout(async () => {
            const isAuthorized = await Util.Functions.CheckContactsPermission(
              true,
            );
            if (isAuthorized === true) {
              await Util.SharedProcess.GetContactsList();
              setPremitted(true);
            }
          }, 1000);
        }
      } else {
        getContactsList();
      }
    };
    premissionContact();
  }, [premited]);

  const onFinish = () => {
    if (selectedContacts.length > 10) {
      dispatch(SetToast(t('splitBill.messages.2'), 'warning', false));
      return;
    }
    props.close(selectedContacts);
  };

  const close = () => {
    props.close(null);
  };

  const getContactsList = () => {
    setUpdatingList(true);
    const urPayContacts = _.filter(reduxState.ContactsList, {isURPay: true});
    setUrPayContacts(urPayContacts);

    setTimeout(() => {
      setSelectedContacts(props.selectedContactsList);
    }, 200);

    setUpdatingList(false);
  };

  const onSearch = (value) => {
    if (!value) {
      setFilteredContacts(null);
    }

    const result = _.filter(urPayContacts, (contact) => {
      return (
        contact.fullName.toLowerCase().indexOf(value.trim().toLowerCase()) >
          -1 || contact.mobile.indexOf(value.trim().toLowerCase()) > -1
      );
    });

    setFilteredContacts(result);
  };
  // for chat
  const onNamePress = (item) => {
    setContact(item);
    props.close({mobile: item.mobile, name: item.fullName});
  };

  const onUserSelect = (userId: string) => {
    const selectedUserIndex = selectedContacts.indexOf(userId);
    const copiedList = [...selectedContacts];
    if (selectedUserIndex > -1) {
      copiedList.splice(selectedUserIndex, 1);
      setSelectedContacts(copiedList);
    } else {
      setSelectedContacts([...selectedContacts, userId]);
    }
  };

  const renderItem = ({item}) => {
    const isSelectedMobile = selectedContacts.indexOf(item.mobile) > -1;
    return (
      <>
        {props.txnType === 'chat' ? (
          <URPayContacts_Item
            id={item.mobile}
            name={item.fullName}
            isSelected={isSelectedMobile}
            secondRow={item.mobile}
            img={item.img}
            rightIcons={[{icon: '', action: () => null}]}
            onClick={onNamePress.bind(this, item)}
            type={'chat'}
          />
        ) : (
          <URPayContacts_Item
            id={item.mobile}
            name={item.fullName}
            isSelected={isSelectedMobile}
            secondRow={item.mobile}
            img={item.img}
            rightIcons={[{icon: '', action: () => null}]}
            onClick={onUserSelect}
          />
        )}
      </>
    );
  };
  console.log('this ---->', oneContact);
  return (
    <PageContainer withPadding={false} bgColor={AppStyles.body_bg_color_5}>
      <AppHeader
        headerText={'Contacts List'}
        statusBarColor={AppStyles.primary_color_2}
        leftIcon={{icon: 'Cancel', action: close}}
        // rightIcon={[{icon: 'Filter', action: this.showFilterToggle}]}
      />
      <View style={style.searchContainer}>
        <Icon
          name={'Search'}
          width={25}
          height={25}
          fill={AppStyles.base_color_5}
          style={style.searchIcons}
        />
        <TextInput
          onChangeText={onSearch}
          style={style.searchInput}
          placeholder={'Please enter'}
          placeholderTextColor={AppStyles.base_color_4}
        />
      </View>
      <PageContainer
        withScroll={true}
        withPadding={true}
        bgColor={AppStyles.body_bg_color_5}
        style={{paddingTop: 30, paddingBottom: 100}}>
        <FlatList
          data={filteredContacts || urPayContacts}
          renderItem={renderItem}
          refreshing={updatingList}
          extraData={filteredContacts}
          keyExtractor={(item) => item.id}
        />
      </PageContainer>
      {props.txnType != 'chat' && (
        <Button
          label={`Next (${selectedContacts.length} is selected)`}
          action={onFinish}
          style={{width: '100%', height: 70, borderRadius: 0}}
        />
      )}
    </PageContainer>
  );
};
