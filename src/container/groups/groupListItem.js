// @flow

import getTestId from 'urpay/utils/getTestId';
import {ListView_FlatListItemTransactional} from '../../components/listView.FlatListItemTransactional';
import {Util} from 'urpay/utils';
import {TransactionDetails} from '../../components/TransactionDetails/transactionDetails';
import React from 'react';

import {useSelector} from 'react-redux';
import {useTranslation} from 'react-i18next';
import {LeaveGroup} from './leaveGroup';
import {getUserConsumerId} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

export const GroupListItem = React.memo(
  ({
    item,
    index,
    setItem,
    expandDetails,
    closeGroup,
    getSelectedGroup,
    setSelectedGroup,
    refreshGroups,
  }) => {
    const {AppStylesV2} = useTheme();
    const userConsumerId = useSelector(getUserConsumerId);
    const {t} = useTranslation();
    const newItem = item;
    const leaveRef = React.useRef();

    const getGroupStatusLabel = (item: string) => {
      if (item.groupStatus === 'TO_BE_CLOSED') {
        return t('expenses.toBeClosed');
      }
      if (item.groupStatus === 'CLOSED') {
        return t('expenses.closed');
      } else {
        switch (item.groupBalanceStatus) {
          case 'SETTLED':
            return t('expenses.settled');
          case 'NO_Expenses':
            return t('expenses.noExpenses');
          case 'OWED':
            return t('expenses.youOwed');
          case 'OWE':
            return t('expenses.youOwe');
          case 'BALANCED':
            return t('expenses.balanced');
          default:
            return t('expenses.noExpenses');
        }
      }
    };
    let actions = (item) => {
      let listOfActions = [
        {
          key: 1,
          label: t('expenses.groupDetails'),
          action: async () => {
            setSelectedGroup(item);
            expandDetails();
          },
          icon: 'QattaDetails',
        },
        ...(newItem.groupStatus !== 'CLOSED' &&
        newItem.groupStatus !== 'TO_BE_CLOSED'
          ? [
              ...(newItem.groupOwnerPartyId === userConsumerId
                ? [
                    {
                      key: 2,
                      label: t('expenses.close'),
                      action: async () => {
                        setSelectedGroup(item);
                        closeGroup(item);
                      },
                      icon: 'Cancel',
                    },
                  ]
                : [
                    {
                      key: 3,
                      label: t('expenses.leaveGroup'),
                      action: async () => {
                        setSelectedGroup(item);
                        openLeaveModal();
                      },
                      icon: 'Cancel',
                    },
                  ]),
            ]
          : []),
      ];

      return listOfActions;
    };

    const openLeaveModal = () => {
      leaveRef.current.open();
    };

    const closeLeaveModal = () => {
      leaveRef.current.close();
    };

    return (
      <>
        <ListView_FlatListItemTransactional
          index={index}
          {...getTestId(
            'ListView_FlatListItemTransactional.648be153-6849-4b08-926c-34a8e6af27ce' +
              index
          )}
          isDisabled={newItem.leaveFlag}
          key={newItem.groupId}
          id={newItem.groupId}
          iconType={'img'}
          onExpand={() => {
            setSelectedGroup(newItem);
          }}
          leftIcon={Util.Functions.GetProfileImageURI(newItem.groupAvatar)}
          iconSettings={{
            bg: Util.Functions.GetNameBgColor(newItem.groupName),
            iconColor: AppStylesV2.content_inverted,
          }}
          firstRow={{
            leftValue: newItem.groupName,
            rightValue: {
              val: Util.Functions.MoneyFormat(
                newItem.groupBalanceAmount === undefined
                  ? 0
                  : Math.abs(newItem.groupBalanceAmount)
              ),
              currency: newItem.groupCurrency,
            },
          }}
          secRow={{
            leftValue: newItem.groupCount + ' ' + t('expenses.members'),
            rightValue: getGroupStatusLabel(newItem),
          }}
          transactionType={
            Math.abs(newItem.groupBalanceAmountOwed) ===
            Math.abs(newItem.groupBalanceAmountOwe)
              ? 'DEFAULT'
              : Math.abs(newItem.groupBalanceAmountOwed) >
                  Math.abs(newItem.groupBalanceAmountOwe)
                ? Util.Constants.TRANSACTION_TYPES.CREDIT
                : Util.Constants.TRANSACTION_TYPES.DEBIT
          }>
          {item.leaveFlag === false && (
            <TransactionDetails
              {...getTestId(
                'TransactionDetails.a13cafd1-9996-40b5-a618-cc8f0249c0c1'
              )}
              actions={actions(newItem)}
              data={[]}
              style={{marginTop: 20, flex: 1}}
            />
          )}
        </ListView_FlatListItemTransactional>
        <LeaveGroup
          {...getTestId('LeaveGroup.84859eed-6810-4682-b881-fedb344ab9cd')}
          ref={leaveRef}
          isSettled={
            item.groupBalanceAmountOwed === 0 &&
            item.groupBalanceAmountOwe === 0
          }
          groupName={item.groupName}
          groupId={item.id}
          refreshGroups={refreshGroups}
        />
      </>
    );
  },
  (prev, next) => false
);
