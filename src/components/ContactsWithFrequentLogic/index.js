// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import API from '../../api';
import _ from 'lodash';
import {useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {Util} from 'urpay/utils';
import {useDispatch} from 'react-redux';
import {SetToast} from 'urpay/redux/redux.actions';
import {
  getContactsList,
  getUserConsumerName,
  getUserMobile,
  getUserWallets,
  getOptimizedContacts,
} from 'urpay/redux/redux.selectors';

import type {ContactType} from '../../redux/types';
import {FilterDataWithSearchKey} from '../contactsList/Util';
import languageUtil from 'urpay/utils/languageUtil';
type Props = {
  withSection?: boolean,
  urPayOnly?: boolean,
  customHeaders: React.Node[],
  telecomProviderEnName: string,
  withoutHeader?: boolean,
  onlyUrpay?: boolean,
  data?: ContactType[],
  removeContacts?: string[],
};
const UseContactsWithFrequentLogicHock = (props: Props): React.Node => {
  const userMobile = useSelector(getUserMobile);
  const contactsListData = useSelector(getContactsList);
  const userWallets = useSelector(getUserWallets);
  const userConsumerName = useSelector(getUserConsumerName);
  const optimizedContacts = useSelector(getOptimizedContacts);

  const {i18n, t} = useTranslation();
  const [contactsList, setContactsList] = React.useState([]);
  const [searchList, setSearchList] = React.useState(null);
  const [mostFqContacts, setMostFqContacts] = React.useState(null);
  const [recentRechargedNumber, setRecentRechargedNumber] =
    React.useState(null);
  const [customHeaders, setCustomHeaders] = React.useState([]);
  const dispatch = useDispatch();
  React.useEffect(() => {
    recentRecharged();
    checkAuthorization();
    getMostFrequent();
  }, []);

  React.useEffect(() => {
    if (props.data && Array.isArray(props.data)) {
      setContactsList((items) => [{data: [...(props.data || []), ...items]}]);
    }
  }, [props.data]);

  const userContact = [
    {
      fullName: languageUtil.translate(userConsumerName),
      mobile: userMobile,
    },
  ];
  React.useEffect(() => {
    const hasContacts = contactsListData?.length > 0 || props.data?.length > 0;

    if (hasContacts) {
      groupContactsAndSetState();
    } else {
      initializeHeader();
    }
  }, [contactsListData, mostFqContacts, props.data]);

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

  const getMostFrequent = async () => {
    try {
      const frequentContact =
        await API.API_Calls.General.consumerFrequentContactsDetailsInquir({
          walletId: userWallets[0].id,
        });
      if (frequentContact.withError === true) {
        setMostFqContacts([]);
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
        setMostFqContacts(newData);
      }
    } catch (e) {
      setMostFqContacts([]);
      console.error('consumerFrequentContactsDetailsInquir', e);
    }
  };
  const recentRecharged = async () => {
    try {
      const recentRechargedContact =
        await API.API_Calls.SawaRecharge.getRecentRechargedNumbers({
          walletNumber: userWallets[0].id,
          transactionRequestType: props?.telecomProviderEnName,
          kRechargedNumber: 5,
        });
      if (recentRechargedContact.withError === true) {
        setRecentRechargedNumber([]);
      } else {
        let newData = recentRechargedContact.body.recentRechargedMobileNumbers;

        // newData = _.unionBy(newData, (x) => x.otherWalletId);

        newData = newData.map((element) => {
          let name2 = _.find(contactsListData, {
            mobile: element,
          })?.fullName;

          let name =
            optimizedContacts !== undefined
              ? optimizedContacts[element]
              : undefined;

          return {
            mobile: element,
            fullName: name2 !== undefined ? name2 : '-',
            isURPay: true,
          };
        });
        setRecentRechargedNumber(newData);
      }
    } catch (e) {
      setRecentRechargedNumber([]);
      dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
    }
  };

  const groupContactsAndSetState = () => {
    let contacts = [];
    const HeadersList_1 = customHeaders[0];
    const HeadersList_2 = customHeaders[1];
    const HeadersList_3 = customHeaders[2];

    contacts = _.uniqBy(contactsListData, (x) => x.mobile);
    if (props.onlyUrpay === true) {
      contacts = _.filter(contacts, (item) => item.isURPay === true);
    }

    contacts = _.sortBy(contacts, (x) => {
      return x.fullName;
    });
    // contacts = _.groupBy(contacts, (x) => x.isURPay);
    if (props.withoutHeader === true) {
      contacts = [
        // ...(mostFqContacts !== null
        //   ? [
        //       {
        //         title: HeadersList_1 ? (
        //           <HeadersList_1
        // {...getTestId('HeadersList_1.07766706-08be-46da-95f7-c947594d1c44')}
        //  />
        //         ) : (
        //           t('general.frequentContacts')
        //         ),
        //         data: mostFqContacts,
        //       },
        //     ]
        //   : []),

        {
          data: [...(props.data || []), ...contacts].filter((item) => {
            if (props.removeContacts) {
              return !props.removeContacts.includes(item.mobile);
            }
            return item;
          }),
        },
        // {
        //   title: HeadersList_3 ? (
        //     <HeadersList_3
        // {...getTestId('HeadersList_3.323b13de-2102-453d-b6c6-9769821d6ecf')}
        //  />
        //   ) : (
        //     t('general.notRegisteredContacts')
        //   ),
        //   data: contacts.false || [],
        // },
      ];
      setContactsList(contacts);
    } else {
      contacts = [
        {
          title: HeadersList_1 ? (
            <HeadersList_1
              {...getTestId(
                'HeadersList_1.b636ee83-85ef-4f06-8d5f-55a784fd87a6'
              )}
            />
          ) : (
            ''
          ),
          data: userContact,
        },
        ...(mostFqContacts !== null
          ? [
              {
                title: t('general.frequentContacts'),
                data: mostFqContacts,
              },
            ]
          : []),

        {
          title: HeadersList_2 ? (
            <HeadersList_2
              {...getTestId(
                'HeadersList_2.56420b10-2d81-460b-bcd1-ac026178eb1d'
              )}
            />
          ) : (
            t('sawaRecharge.contacts')
          ),
          data: [...(props.data || []), ...contacts].filter((item) => {
            if (props.removeContacts) {
              return !props.removeContacts.includes(item.mobile);
            }
            return item;
          }),
        },
        // {
        //   title: HeadersList_3 ? (
        //     <HeadersList_3
        // {...getTestId('HeadersList_3.0c2870aa-7506-4493-921d-3da5872d14d3')}
        //  />
        //   ) : (
        //     t('general.notRegisteredContacts')
        //   ),
        //   data: contacts.false || [],
        // },
      ];
      setContactsList(contacts);
    }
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
      [...(props.data || []), ...contactsList]
        .filter((item) => {
          if (props.removeContacts) {
            return !props.removeContacts.includes(item.mobile);
          }
          return item;
        })
        .forEach((x) => {
          // const result = _.filter(x.data, (y) => {
          //   return searchFilter(y, search);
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

  const setSearch = (value) => {
    onSearch(value);
  };

  const initializeHeader = () => {
    const HeadersList_1 = customHeaders[0];
    const HeadersList_2 = customHeaders[1];
    const HeadersList_3 = customHeaders[2];
    const contacts = [
      {
        title: HeadersList_1 ? (
          <HeadersList_1
            {...getTestId('HeadersList_1.a6153d91-e236-45e9-8a41-f8e5e7879f8f')}
          />
        ) : (
          t('sawaRecharge.myNumber')
        ),
        data: [],
      },
      ...(mostFqContacts !== null
        ? [
            {
              title: t('general.frequentContacts'),
              data: mostFqContacts,
            },
          ]
        : []),
      {
        title: HeadersList_2 ? (
          <HeadersList_2
            {...getTestId('HeadersList_2.deea86e3-82b8-41c4-a6c0-f1a31c027ac6')}
          />
        ) : (
          t('Contacts.Label')
        ),
        data: [],
      },
      // {
      //   title: HeadersList_3 ? (
      //     <HeadersList_3
      // {...getTestId('HeadersList_3.c6d800ff-7683-4576-a3db-b85d3e0ff4b7')}
      //  />
      //   ) : (
      //     t('general.notRegisteredContacts')
      //   ),
      //   data: [],
      // },
    ];
    setContactsList(contacts);
  };

  return [contactsList, searchList, setSearch, setCustomHeaders];
};

export default UseContactsWithFrequentLogicHock;
