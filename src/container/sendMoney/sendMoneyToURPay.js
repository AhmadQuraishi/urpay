// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useNavigation} from '@react-navigation/core';
import {useDispatch, useSelector} from 'react-redux';
import _ from 'lodash';
import {useTranslation} from 'react-i18next';

import PageContainer from '../../components/PageContainer';
import {SendMoneyToURPayContactItem} from './sendMoneyToURPayContactItem';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {ListView} from '../../components/ListView';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {SearchInput} from '../../components/SearchInput/searchInput';
import ModalHeader from '../../components/modalHeader';
import {Dashboard_HeaderText} from '../dashboard/headerText';
import {PrivateRoutes} from '../../routes/RoutesList';
import {DirectTopUPSlider} from '../parentControlDashboard/directTopUPSlider';
import type {FamilyMemberType} from '../../api/family.types';

import API from 'urpay/api';
import {Util} from 'urpay/utils';
import {SetToast, SetIsTabsShowing} from 'urpay/redux/redux.actions';
import {
  getContactsList,
  getFamilyMembers,
  getOptimizedContacts,
  getUserTierCode,
  getUserWallets,
} from 'urpay/redux/redux.selectors';
import {FilterDataWithSearchKey} from 'src/components/contactsList/Util';
import languageUtil from 'urpay/utils/languageUtil';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};
export const SendMoneyToURPay = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const [openIndex, setOpenIndex] = React.useState(null);
  const [memberAccount, setMemberAccount] =
    React.useState<FamilyMemberType | null>(null);
  const [data, setData] = React.useState(null);
  const [searchList, setSearchList] = React.useState(null);
  const [contactsList, setContactsList] = React.useState([]);

  const {t, i18n} = useTranslation();

  const familyMembers = useSelector(getFamilyMembers);
  const contactsListData = useSelector(getContactsList);
  const userWallets = useSelector(getUserWallets);
  const optimizedContacts = useSelector(getOptimizedContacts);
  const tierCode = useSelector(getUserTierCode);

  const navigation = useNavigation();
  const listRef = React.useRef();
  const dispatch = useDispatch();
  const familyData = familyMembers;

  const topUpRefSlider = React.useRef<{
    open: (direction: string) => void,
  } | null>(null);

  React.useEffect(() => {
    (async () => {
      await checkAuthorization();
      await getMostFrequent();
      dispatch(SetIsTabsShowing(false));
    })();

    return () => {
      dispatch(SetIsTabsShowing(true));
    };
  }, []);

  React.useEffect(() => {
    if (contactsListData?.length > 0) {
      groupContactsAndSetState();
    }
  }, [contactsListData, data]);

  const getMostFrequent = async () => {
    try {
      const frequentContact =
        await API.API_Calls.General.consumerFrequentContactsDetailsInquir({
          walletId: userWallets[0].id,
        });
      if (frequentContact.withError === true) {
        setData([]);
      } else {
        let newData = frequentContact.body.contacts.splice(0, 5);
        //remove duplicate
        newData = _.unionBy(newData, (x) => x.otherWalletId);
        newData = newData.map((element) => {
          let name =
            optimizedContacts !== undefined
              ? optimizedContacts[element.mobile]
              : undefined;
          return {
            ...element,
            fullName:
              name !== undefined
                ? name
                : languageUtil.translate({
                    ar: element.otherWalletNameAr,
                    en: element.otherWalletNameEn,
                  }),

            isURPay: true,
            id: element.otherWalletId,
          };
        });
        setData(newData);
      }
    } catch (e) {
      setData([]);
      console.error(e);
    }
  };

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
    if (contactsListData?.length === 0) {
      setContactsList([]);
      return;
    }
    contacts = _.uniqBy(contactsListData, (x) => x.mobile);
    contacts = _.sortBy(contacts, (x) => {
      return x.fullName;
    });
    contacts = [
      ...(data !== null ? [{title: '', data: data}] : []),
      {title: t('sendMoney.contacts').toUpperCase(), data: contacts || []},
    ];
    ContactsList = contacts;
    setContactsList(contacts);
  };

  const navigateToTransferFlow = async (details) => {
    await navigation?.goBack();
    navigation.navigate(PrivateRoutes.TRANSFERS.SEND_MONEY_URPAY_PROCESS, {
      contact: details.contact,
      initialStep: details.initialStep,
    });
  };

  const itemRender = ({item, index}) => {
    const isArbTier =
      item.tier === 'EXTERNAL_FAMILY' && tierCode !== 'EXTERNAL_FAMILY';

    const onClick = () => {
      if (isArbTier) {
        dispatch(SetToast(t('Login.Contacts.ErrorMsg3'), 'danger'));
        return;
      }
      if (familyData) {
        const findAccount: FamilyMemberType = familyData.find(
          (value) => value.mobileNumber === item.mobile
        );
        if (findAccount) {
          setMemberAccount(findAccount);
          topUpRefSlider?.current?.open('top');
          return;
        }
      }
      navigateToTransferFlow({contact: item, initialStep: 1});
    };
    return (
      <SendMoneyToURPayContactItem
        {...getTestId(
          'SendMoneyToURPayContactItem.449683b8-319a-4957-a159-d4099abf9adc'
        )}
        isDisabled={isArbTier}
        setSelectedContact={setOpenIndex}
        selectedIndex={openIndex}
        mobile={item.mobile}
        scrollToItem={scrollToItem}
        index={index}
        name={item.fullName}
        secondRow={item.mobile}
        img={item.img}
        isURPay={item.isURPay}
        tier={item.tier}
        onClick={onClick}
      />
    );
  };

  const close = () => {
    navigation.goBack();
  };

  const listHeader = React.useCallback(() => {
    return (
      <View {...getTestId('View.3fd1033f-46c5-4ccd-b022-61a2db8fb2b3')}>
        <SearchInput
          onChange={onSearch}
          placeholder={t('general.searchByPlaceholder')}
          style={{
            borderRadius: 10,
            borderWidth: 1,
            borderColor: AppStylesV2.border_default,
            marginBottom: 30,
          }}
        />
        <Dashboard_HeaderText
          {...getTestId(
            'Dashboard_HeaderText.565686b6-04b6-42ca-97f4-ba4e95caffdc'
          )}
          title={t('general.frequentContacts')}
          capitalized={true}
          seeAllAction={navigateToTransferFlow.bind(this, {
            contact: {},
            initialStep: 0,
          })}
          iconName={'AddCircle'}
          titleSize={5}
          titleStyle={{color: AppStylesV2.content_paragraph}}
          iconText={t('sendMoney.addNewNumber')}
        />
        <PageSpace
          {...getTestId('PageSpace.0de62f2c-b71d-405a-8e44-3fa97bd945b4')}
        />
      </View>
    );
  }, [data]);

  const onLoading = () => {
    return Promise.resolve();
  };

  const scrollToItem = (params) => {
    listRef.current.scrollToLocation(params);
    listRef.current.recordInteraction();
  };
  let ContactsList = contactsList;
  const onSearch = (search: string) => {
    if (!search) {
      setSearchList(null);
    } else {
      const contactsCopy = [];
      ContactsList.forEach((x) => {
        // const result = _.filter(x.data, (y) => {
        // return searchFilter(y, search);
        // });
        const result = FilterDataWithSearchKey(
          x.data,
          ['fullName', 'mobile'],
          search
        );
        if (result?.length) {
          contactsCopy.push({title: x.title, data: result});
        }
      });

      setSearchList(contactsCopy);
    }
  };

  const searchFilter = (item, searchString) => {
    return (
      item.mobile?.includes(searchString) ||
      item.fullName?.toLowerCase()?.includes(searchString.toLowerCase())
    );
  };

  return (
    <PageContainer
      {...getTestId('PageContainer.1101b832-b313-4aef-8b6f-74c9ba4a9b9e')}
      withPadding={false}
      withScroll={false}
      bgColor={AppStylesV2.background_light}
      withBottomPadding={false}>
      <View
        {...getTestId('View.874c537b-3e02-4907-83b3-ecca7ee216c2')}
        style={{marginHorizontal: 13}}>
        <ModalHeader
          {...getTestId('ModalHeader.73e469f3-0352-4ad6-8cbf-5a0618c43a0e')}
          onClose={close}
          title={t('sendMoney.selectContacts')}
          subTitle={t('sendMoney.messages.selectContactsMsg')}
        />
      </View>
      <DirectTopUPSlider
        {...getTestId('DirectTopUPSlider.5ac3839b-e3ee-4909-a2fe-436c4b5bf6ef')}
        refreshAction={() => null}
        member={memberAccount}
        ref={topUpRefSlider}
      />
      <PageSpace
        {...getTestId('PageSpace.4cdfa068-bafc-4f72-937d-a394c5e6c075')}
      />
      <View
        {...getTestId('View.7aa6b20d-bc9c-4031-85ae-3c6acaf5862a')}
        style={{marginHorizontal: 25}}>
        {listHeader()}
      </View>
      {data === null ? (
        <View
          {...getTestId('View.8802173c-35c3-4f64-9af5-1f3ce7b3a09a')}
          style={{marginVertical: AppStylesV2.page_padding}}>
          <ActivityIndicator
            {...getTestId(
              'ActivityIndicator.d3a9e55e-0a04-4737-ba0d-28733c10bfb7'
            )}
          />
        </View>
      ) : (
        <View
          {...getTestId('View.c14a615e-bf19-4ccd-bc5b-d7ab69c76846')}
          style={{marginHorizontal: 13}}>
          <ListView
            {...getTestId('ListView.f11200e1-d385-4cdd-9692-9d8d135e6b89')}
            ref={listRef}
            data={searchList === null ? contactsList : searchList}
            onLoadMore={onLoading}
            onRefresh={onLoading}
            renderComponent={itemRender}
            // renderHeader={listHeader}
            isSectionList={true}
            sectionHeaderTextStyle={{
              marginLeft: 0,
              color: AppStylesV2.content_paragraph,
            }}
          />
        </View>
      )}
    </PageContainer>
  );
};
