// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {SectionList, View} from 'react-native';
import _ from 'lodash';
import {SendMoney_Item} from '../../components/Pages.ContactsList/item';
import {useSelector} from 'react-redux';
import Text from '../../components/Text';
import PageContainer from '../../components/PageContainer';
import {Util} from 'urpay/utils';
import {useTranslation} from 'react-i18next';
import {SearchInput} from '../../components/SearchInput/searchInput';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {getContactsList} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  onPress: (id: string) => void,
};
export const ChatContacts = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const ContactsList = useSelector(getContactsList);
  const [contactsList, setContactsList] = React.useState(null);
  const {t} = useTranslation();
  const [searchList, setSearchList] = React.useState(null);

  React.useEffect(() => {
    checkAuthorization();
  }, []);
  React.useEffect(() => {
    groupContactsAndSetState();
  }, [ContactsList]);
  const checkAuthorization = async () => {
    const isAuthorized = await Util.Functions.CheckContactsPermission(false);
    if (isAuthorized === false) {
      setTimeout(async () => {
        const isAuthorized = await Util.Functions.CheckContactsPermission(true);
        if (isAuthorized === true) {
          await Util.SharedProcess.GetContactsList();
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
    contacts = _.groupBy(contacts, (x) => x.isURPay);
    contacts = [
      {title: t('dashboard.URPayContact'), data: contacts.true || []},
    ];
    setContactsList(contacts);
  };

  const sectionHeaderRender = ({section}) => {
    return (
      <Text
        {...getTestId('Text.c0771ba9-12f8-438c-a581-2f52846193e6')}
        size={5}
        weight={'regular'}
        style={{color: AppStylesV2.content_paragraph, marginBottom: 20}}>
        {section.title}
      </Text>
    );
  };

  const searchFilter = (item, searchString) => {
    return (
      item.mobile?.includes(searchString) ||
      item.fullName?.toLowerCase()?.includes(searchString.toLowerCase())
    );
  };
  const onSearch = (search: string) => {
    if (!search) {
      setSearchList(null);
    } else {
      const contactsCopy = [];
      contactsList.forEach((x) => {
        const result = _.filter(x.data, (y) => {
          return searchFilter(y, search);
        });
        if (result?.length) {
          contactsCopy.push({title: x.title, data: result});
        }
      });

      setSearchList(contactsCopy);
    }
  };

  const listHeader = React.useCallback(() => {
    return (
      <View {...getTestId('View.865b0284-7929-4dca-8b0f-3a294bdf9a6b')}>
        <SearchInput
          onChange={onSearch}
          placeholder={t('general.searchByPlaceholder')}
        />

        <PageSpace
          {...getTestId('PageSpace.d2e73d5d-78a9-4dca-b40f-63d91d5eb47d')}
        />
      </View>
    );
  }, [contactsList]);

  const itemRender = React.useCallback(({item, index}) => {
    return (
      <Contact
        {...getTestId('Contact.65818b16-10dc-4e68-a2eb-1af058842364')}
        item={item}
        index={index}
        onPress={props.onPress}
      />
    );
  });
  return (
    <PageContainer
      {...getTestId('PageContainer.d4bb8bee-6774-4293-a72e-437c1fa43bb8')}
      withPadding={true}
      withScroll={false}
      style={{marginTop: 20}}>
      <SectionList
        {...getTestId('SectionList.80107015-8930-488e-a52b-78fe838230f1')}
        scrollEnabled={false}
        stickySectionHeadersEnabled={false}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        sections={searchList === null ? contactsList : searchList}
        keyExtractor={(item, index) => item.mobile}
        renderItem={itemRender}
        ListHeaderComponent={listHeader}
      />
    </PageContainer>
  );
};

const Contact = React.memo(
  ({item, index, onPress}) => {
    return (
      <SendMoney_Item
        {...getTestId('SendMoney_Item.74f463ae-65fa-449e-8ab1-5096dfbac83d')}
        onPress={onPress.bind(this, item)}
        id={item.mobile}
        index={index}
        name={item.fullName}
        secondRow={item.mobile}
        type={'mobile'}
        img={item.img}
        isUrPay={item.isURPay}
      />
    );
  },
  () => true
);
