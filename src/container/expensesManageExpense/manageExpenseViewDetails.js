// @flow

import getTestId from 'urpay/utils/getTestId';
import * as React from 'react';
import {View} from 'react-native';
import {useTranslation} from 'react-i18next';
import {useDispatch, useSelector} from 'react-redux';
import {Util} from 'urpay/utils';
import {ModalRoutes} from '../../routes/RoutesList';
import {MultiStepFlowContext} from '../../components/MultiStepFlow/multiStepFlow';
import Text from '../../components/Text';
import {PageSpace} from '../../components/PageSpace/pageSpace';
import {Loader} from '../../components/Loader';
import {SplitContactCard} from '../expensesAddExpense/splitContactCard';
import {ManageExpenseShareDetails} from './manageExpenseShareDetails';
import {ListView} from '../../components/ListView';
import {SettleIndividualExpenseSlider} from './settleindividualExpenseSlider';
import {SendReminderIndividualExpense} from './sendReminderIndividualExpense';
import type {
  GetUserGroupExpenseSharesListItem,
  GetUserGroupExpenseSharesListExpenseItem,
  GetUserExpenseGroupBalanceDetailsItem,
} from '../../features/Qatta/api/splitwise.types';
import {useNavigation} from '@react-navigation/native';
import {useSurveyGetStatus} from '../survey/hooks/useSurveyGetStatus';
import {SurveyTemplate} from '../../api/survey.types';
import {ActionCard} from '../../components/Cards.Action/actionCard';
import {getUserConsumerId} from 'urpay/redux/redux.selectors';
import {useTheme} from 'src/Theme/useTheme';

type Props = {};
export const ManageExpenseViewDetails = (props: Props): React.Node => {
  const {AppStylesV2} = useTheme();
  const {t} = useTranslation();
  const consumerId = useSelector(getUserConsumerId);
  const multiStepContext = React.useContext(MultiStepFlowContext);
  const [submitting, setSubmitting] = React.useState(false);
  const dispatch = useDispatch();
  const settleSingleSlider = React.useRef();
  const sendReminder = React.useRef();
  const myShare: GetUserGroupExpenseSharesListItem =
    multiStepContext.data.expenseDetails.shares.find(
      (element: GetUserGroupExpenseSharesListItem) =>
        element.sharePartyId !== undefined &&
        element.sharePartyId === consumerId
    );

  const navigation = useNavigation();
  const {getStatus, data, getStatusLoading} = useSurveyGetStatus();

  const dataRender = () => {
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
    const reduced = multiStepContext.data.expenseDetails.shares.reduce(
      (a, b) => {
        if (
          b?.sharePartyId !==
          multiStepContext.data.expenseDetails?.expensePaidByPartyId
        ) {
          if (b.sharePartyId === undefined) {
            a.nonWallet.push(b);
          } else {
            a.wallet.push(b);
          }
        }
        return a;
      },

      {wallet: [], nonWallet: []}
    );

    return reduced;
  };
  const isUserSetteled = () => {
    return myShare.shareSettled === true;
  };
  const openSettleSingleSlider = () => {
    return settleSingleSlider.current.open('top');
  };
  const openSendReminderSlider = () => {
    sendReminder.current.open('top');
  };

  const openSurvey = () => {
    multiStepContext.close();

    if (props.onRateClose && typeof props.onRateClose === 'function') {
      props.onRateClose();
    }

    navigation.navigate(ModalRoutes.SURVEYS.SURVEY, {
      templateId: SurveyTemplate.CSAT_SOCIAL_EXPENSE_SETTLEMENT,
      recordId: multiStepContext.data?.expenseDetails?.expenseId,
    });
  };

  React.useEffect(() => {
    getStatus(
      {
        recordId: multiStepContext.data?.expenseDetails?.expenseId,
        templateId: SurveyTemplate.CSAT_SOCIAL_EXPENSE_SETTLEMENT,
      },
      true
    );
  }, []);

  return getStatusLoading ? (
    <Loader
      {...getTestId('Loader.6b600a32-a332-4321-ac15-e45aad5329bc')}
      visible={getStatusLoading}
    />
  ) : (
    <>
      <View
        {...getTestId('View.c40931bd-5403-488c-bfbc-003fe10e8b81')}
        style={{marginHorizontal: AppStylesV2.page_padding}}>
        <Text
          {...getTestId('Text.af8e3bbc-8044-4afd-bf00-6039956b19d3')}
          color={AppStylesV2.content_paragraph}
          size={6}
          weight={'bold'}>
          {t('expenses.expensePaidBy')}
        </Text>
        <SplitContactCard
          {...getTestId(
            'SplitContactCard.e1b2750b-08e1-4b92-bfae-ccab7fbd3ac5'
          )}
          type={'confirm'}
          name={multiStepContext.data.expenseDetails.expensePaidByNickname}
          mobile={multiStepContext.data.expenseDetails.expensePaidByPartyMobile}
          id={multiStepContext.data.expenseDetails.expensePaidByPartyMobile}
          index={multiStepContext.data.expenseDetails.expensePaidByPartyMobile}
          amount={multiStepContext.data.expenseDetails.expenseAmount}
          sharePartyId={
            multiStepContext.data.expenseDetails.expensePaidByPartyId
          }
          currency={'SAR'}
          status={{
            text: Util.Functions.FormatDateRelativeToToday(
              multiStepContext.data.expenseDetails.expenseDateTime
            ),
            color: AppStylesV2.content_paragraph,
            action: '',
          }}
        />
        <PageSpace
          {...getTestId('PageSpace.ce5fe342-8a89-4a7c-b741-ddeae6c3b32f')}
        />
        {/*<LabelValue data={multiStepContext.values?.details} /> */}
        <PageSpace
          {...getTestId('PageSpace.222fa8a3-3366-4075-be15-06a81ccbd654')}
        />
        <Text
          {...getTestId('Text.eed57634-6494-4096-ae17-bcebf6b04963')}
          color={AppStylesV2.content_paragraph}
          size={6}
          weight={'bold'}>
          {t('expenses.splitDetails')}
        </Text>

        <ListView
          {...getTestId('ListView.14029d93-a304-483e-b55e-0bf2bfcf4ea7')}
          onRefresh={() => Promise.resolve()}
          onLoadMore={() => Promise.resolve()}
          sectionHeaderTextSize={7}
          showsVerticalScrollIndicator={false}
          sectionHeaderTextStyle={{color: AppStylesV2.content_paragraph}}
          data={multiStepContext.data.expenseDetails.shares}
          isScrollEnabled={false}
          renderComponent={({item, index}) => (
            <ManageExpenseShareDetails
              index={index}
              {...getTestId(
                'ManageExpenseShareDetails.a9e3254b-da18-4b61-9fcc-7442f2bc7651' +
                  index
              )}
              splitOption={
                multiStepContext.data.expenseDetails.expenseSplitMethod
              }
              share={item}
              key={item.shareId}
            />
          )}
          listStyle={{padding: 0, margin: 0}}
          listContainerStyle={{paddingHorizontal: 0, margin: 0}}
        />

        {data?.templateEnabled && data?.surveyId ? (
          <ActionCard
            style={{marginHorizontal: 5, flex: 1}}
            label={t('survey.rate')}
            icon={'RateUsOrg'}
            action={openSurvey}
          />
        ) : null}
        {/*{multiStepContext.data.expenseDetails.shares.map((share) => {*/}
        {/*  if (*/}
        {/*    share.sharePartyId ===*/}
        {/*    multiStepContext.data.expenseDetails.expensePaidByPartyId || share.sharePartyId === undefined*/}
        {/*  ) {*/}
        {/*    return;*/}
        {/*  }*/}
        {/*  // make ref for each share*/}
        {/*  return <ManageExpenseShareDetails share={share} key={share.shareId} />;*/}
        {/*})}`*/}
        {/*<PageSpace />*/}
        {/*<View*/}
        {/*  style={{*/}
        {/*    width: '100%',*/}
        {/*    direction: 'row',*/}
        {/*    alignItems: 'center',*/}
        {/*    justifyContent: 'center',*/}
        {/*    // marginHorizontal: AppStylesV2.page_padding,*/}
        {/*  }}>*/}
        {/*  <Button*/}
        {/*    label={'Send Reminders'}*/}
        {/*    action={() => {}}*/}
        {/*    type={'primary'}*/}
        {/*    style={{width: '90%'}}*/}
        {/*  />*/}
        {/*  <TouchableOpacity*/}
        {/*    style={{*/}
        {/*      flexDirection: 'row',*/}
        {/*      alignItems: 'center',*/}
        {/*      marginTop: 15,*/}
        {/*    }}*/}
        {/*    onPress={() => {}}>*/}
        {/*    <Icon*/}
        {/*      name={'Share'}*/}
        {/*      width={15}*/}
        {/*      height={15}*/}
        {/*      fill={`${AppStylesV2.secondary_yellow}`}*/}
        {/*      style={{marginTop: 2}}*/}
        {/*    />*/}
        {/*    <Text*/}
        {/*      color={AppStylesV2.secondary_yellow}*/}
        {/*      size={5}*/}
        {/*      style={{marginLeft: 6}}>*/}
        {/*      {'Mark as settled'}*/}
        {/*    </Text>*/}
        {/*  </TouchableOpacity>*/}
        {/*</View>*/}
      </View>
    </>
  );
};
