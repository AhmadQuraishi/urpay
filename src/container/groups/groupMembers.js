// @flow

import getTestId from 'urpay/utils/getTestId';
import React from 'react';

import {useDispatch, useSelector} from 'react-redux';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import PageContainer from '../../components/PageContainer';
import {ListView} from '../../components/ListView';
import {Member} from './expandGroupSlider.type';
import {ListView_FlatListItemTransactional} from '../../components/listView.FlatListItemTransactional';
import {Util} from 'urpay/utils';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import API from '../../api';
import {SetToast} from 'urpay/redux/redux.actions';
import {useTranslation} from 'react-i18next';
import {SliderModalTitle} from '../../components/SliderModalV2/sliderModalV2';
import {Dashboard_HeaderText} from '../dashboard/headerText';
import {GroupMemberItemType} from '../../features/Qatta/api/splitwise.types';
import type {GetUserExpenseGroupBalanceDetailsItem} from '../../features/Qatta/api/splitwise.types';
import {getUserMobile} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {
  members: Member,
};
export const GroupMembersList = (props: Props) => {
  const {AppStylesV2} = useTheme();
  const [members, setMembers]: GroupMemberItemType[] = React.useState([]);
  const MultiStepContext =
    React.useContext<ExpandGroupSlider>(MultiStepFlowContext);
  const dispatch = useDispatch();
  const {t} = useTranslation();
  React.useEffect(() => {
    getGroupMembers();
  }, []);
  const getGroupMembers = async () => {
    try {
      const response = await API.API_Calls.Splitwise.getExpenseGroupMembers({
        groupId: MultiStepContext.item.groupId,
        memberStatus: 'ALL',
        leaveFlag: false,
      });
      if (response.withError === true) {
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
      }

      setMembers(response.groupMembersList);
      MultiStepContext.setOriginalGroup(response.groupMembersList);
    } catch (e) {
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
    }
  };

  const itemRender = React.useCallback(
    ({item, index}: {item: GroupMemberItemType, index: number}) => {
      return (
        <GroupItem
          index={index}
          {...getTestId(
            'GroupItem.14ed1cbc-9d9e-4137-bce9-c66f9ecebccd' + index
          )}
          item={item}
        />
      );
    },
    []
  );

  const dataRender = (arra: []) => {
    const {wallet, nonWallet} = dataSplitter();
    let arr = [];
    if (wallet.length > 0) {
      arr.push({
        data: wallet,
        title: t('general.urpayContacts').toLocaleUpperCase(),
      });
    }
    if (nonWallet.length > 0) {
      arr.push({data: nonWallet, title: t('expenses.otherContacts')});
    }
    return arr;
  };

  /* Forming Two Sets Wallet ,NonWallet Users  */
  const dataSplitter = () => {
    const reduced = members.reduce(
      (a, b: GetUserExpenseGroupBalanceDetailsItem) => {
        if (b.userPartyId === undefined) {
          a.nonWallet.push(b);
        } else {
          a.wallet.push(b);
        }
        return a;
      },
      {wallet: [], nonWallet: []}
    );
    return reduced;
  };
  const HeaderRender = React.memo(() => {
    return (
      <Dashboard_HeaderText
        {...getTestId(
          'Dashboard_HeaderText.f54111a7-a7ac-47c5-8e46-0669bdecb63f'
        )}
        disabled={
          MultiStepContext.getCurrentDetails().groupBalanceDetails
            .groupStatus !== 'ACTIVE'
        }
        title={t('expenses.memberList')}
        seeAllAction={() => MultiStepContext.activeStepSetter(2)}
        iconName={'AddCircle'}
        iconText={t('expenses.addNewMemberToList')}
        style={{flex: 1, margin: 0}}
      />
    );
  });
  return (
    <PageContainer
      {...getTestId('PageContainer.3295990f-a31a-4ffc-a6cf-e5006b4dbd79')}
      style={{
        backgroundColor: AppStylesV2.background_light,
        justifyContent: 'center',
      }}>
      <PageSpace
        {...getTestId('PageSpace.2ed978fb-0fe5-48fd-8637-1ec84ca1a5cb')}
      />
      <SliderModalTitle
        {...getTestId('SliderModalTitle.46ae9c74-79c6-4347-b698-80448bbb9d41')}
        title={t('expenses.groupMembers')}
        icon={{
          name: 'Back',
          color: AppStylesV2.secondary_yellow,
          onPress: () => {
            MultiStepContext.activeStepSetter(0);
          },
        }}
        subTitle={t('expenses.messages.groupMemberExpenses', {
          groupName: MultiStepContext.item.groupName,
        })}
      />

      <ListView
        {...getTestId('ListView.9026598e-9bd6-493e-8f17-da30041907af')}
        renderHeader={HeaderRender}
        data={members}
        isScrollEnabled={false}
        sectionHeaderTextStyle={{color: AppStylesV2.content_paragraph}}
        sectionHeaderTextSize={7}
        onRefresh={getGroupMembers}
        onLoadMore={() => Promise.resolve()}
        renderComponent={itemRender}
        listStyle={{padding: 0, marginTop: 0}}
      />
    </PageContainer>
  );
};

type GroupItemProps = {
  item: GroupMemberItemType,
  index: number,
};

const GroupItem = React.memo(
  (props: GroupItemProps) => {
    const {AppStylesV2} = useTheme();
    const userMobile = useSelector(getUserMobile);
    let nickName = Util.Functions.returnSplitExpenseDisplayedContactNumber(
      props.item.mobile,
      props.item.nickName
    );
    const {t} = useTranslation();
    const segment = props.item.mobile === userMobile ? t('expenses.me') : '';
    return (
      <ListView_FlatListItemTransactional
        index={props.index}
        {...getTestId(
          'ListView_FlatListItemTransactional.fa7ce5b4-97d1-426b-9485-590cff150912' +
            props.index
        )}
        id={props.item.memberId}
        iconType={'text'}
        leftIcon={nickName}
        iconSettings={{
          bg: Util.Functions.GetNameBgColor(nickName),
          iconColor: AppStylesV2.content_inverted,
        }}
        firstRow={{
          leftValue: nickName + segment,
        }}
        isURPay={
          props.item.mobile === userMobile ||
          props.item?.isURPay ||
          props.item?.userPartyId
        }
        secRow={{
          rightValue:
            props.item.memberType === 'OWNER' ? t('expenses.admin') : '',
          leftValue: props.item.mobile,
        }}
      />
    );
  },
  () => true
);
