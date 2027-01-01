// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {FlatList, TextInput} from 'react-native';
import styles from './style';
import PageContainer from '../PageContainer';
import {AppHeader} from '../AppHeader';
import {useTranslation} from 'react-i18next';
import Icon from '../Icons';
import {useDispatch, useSelector} from 'react-redux';
import {URPayContacts_Item} from './item';
import _ from 'lodash';
import {Util} from 'urpay/utils';
import Card from '../Card';
import {PageSpace} from '../PageSpace/pageSpace';

import {SetToast} from 'urpay/redux/redux.actions';
import {useStyle} from 'src/Theme/useStyle';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  txnType: string,
  withHeader?: boolean,
  onContactSelect(): void,
  close: (contactsList: null | {name: string, mobile: string}[]) => void,
  selectedContactsList: {name: string, mobile: string}[],
};

export const Pages_URPayContacts = ({withHeader = true, ...props}: Props) => {
  const style = useStyle(styles);
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const ContactsList = useSelector(getContactsList);
  const [premited, setPremitted] = React.useState(false);
  const [urPayContacts, setUrPayContacts] = React.useState([]);
  const [filteredContacts, setFilteredContacts] = React.useState(null);
  const [selectedContacts, setSelectedContacts] = React.useState<string>([]);
  const [updatingList, setUpdatingList] = React.useState(false);
  // for chat
  const [oneContact, setContact] = React.useState(null);
  React.useEffect(() => {
    checkAuthorization();
  }, []);
  React.useEffect(() => {
    const premissionContact = async () => {
      if (ContactsList === null && !premited) {
        const isAuthorized =
          await Util.Functions.CheckContactsPermission(false);
        if (isAuthorized === false) {
          setTimeout(async () => {
            const isAuthorized =
              await Util.Functions.CheckContactsPermission(true);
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
    premissionContact().then();
  }, [premited]);

  const checkAuthorization = async () => {
    const isAuthorized = await Util.Functions.CheckContactsPermission(false);
    if (isAuthorized === false) {
      setTimeout(async () => {
        const isAuthorized = await Util.Functions.CheckContactsPermission(true);
        if (isAuthorized === true) {
          await Util.SharedProcess.GetContactsList();
          setPremitted(true);
        }
      }, 1000);
    } else {
      // groupContactsAndSetState();
      getContactsList();
    }
  };
  const onFinish = () => {
    if (selectedContacts.length > 10) {
      dispatch(SetToast(t('splitBill.messages.2'), 'warning', false));
      return;
    }
    props.close(selectedContacts);
  };

  const close = () => {
    props?.close?.(null);
  };

  const getContactsList = () => {
    setUpdatingList(true);
    let urPayContacts = _.filter(ContactsList, {isURPay: true});
    urPayContacts = _.uniqBy(urPayContacts, (x) => x.mobile);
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
      if (typeof props.onContactSelect === 'function') {
        props.onContactSelect(copiedList);
      }
    } else {
      if (selectedContacts.length > 10) {
        dispatch(SetToast(t('splitBill.messages.2'), 'warning'));
        return;
      }
      const list = [...selectedContacts, userId];
      setSelectedContacts(list);
      if (typeof props.onContactSelect === 'function') {
        props.onContactSelect(list);
      }
    }
  };

  const renderItem = ({item, index}) => {
    const isSelectedMobile = selectedContacts.indexOf(item.mobile) > -1;
    return (
      <>
        {props.txnType === 'chat' ? (
          <URPayContacts_Item
            {...getTestId(
              'URPayContacts_Item.9481448d-f8ca-4921-b193-ee500d594eb7'
            )}
            index={index}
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
            {...getTestId(
              'URPayContacts_Item.5aa45a7e-342f-4114-9a48-85ed20e4dcdf'
            )}
            index={index}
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
  return (
    <PageContainer
      {...getTestId('PageContainer.97afc759-13e0-4222-b4be-380823eeba34')}
      withScroll={false}
      withPadding={false}
      withBottomPadding={false}>
      {withHeader === true && (
        <AppHeader
          headerText={t('splitBill.contactsList')}
          leftIcon={{icon: 'Cancel', action: close}}
        />
      )}
      <Card style={style.searchContainer}>
        <Icon
          name={'Search'}
          width={25}
          height={25}
          fill={AppStylesV2.neutrals_300}
          style={style.searchIcons}
        />
        <TextInput
          {...getTestId('TextInput.ac070bf6-075a-4408-be7b-816fbb172475')}
          onChangeText={onSearch}
          style={style.searchInput}
          placeholder={t('general.pleaseEnter')}
          placeholderTextColor={AppStylesV2.content_paragraph}
        />
      </Card>
      <PageContainer
        {...getTestId('PageContainer.14dee52d-a9ff-46a5-9366-07b7d5222ecb')}
        withScroll={!!withHeader}
        withPadding={true}>
        <PageSpace
          {...getTestId('PageSpace.d284cd06-09f5-4dcf-be8f-78a6a326057a')}
        />
        <Card>
          <FlatList
            scrollEnabled={false}
            data={filteredContacts || urPayContacts}
            renderItem={renderItem}
            refreshing={updatingList}
            extraData={filteredContacts}
            keyExtractor={(item) => item.id}
          />
        </Card>
      </PageContainer>
    </PageContainer>
  );
};
