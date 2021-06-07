// @flow
import * as React from 'react';
import {Animated, View, Text} from 'react-native';
import Passcode from '../../components/Passcode';
import {Loader} from '../../components/Loader';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {SetLoginProcessDataAction} from '../../redux/redux.actions/loginProcessActions';
import {Util} from '../../util';
import {useTranslation} from 'react-i18next';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {PrivateRoutes, PublicRoutes} from '../../routes/RoutesList';
import {AppStyles} from '../../App.style';
import {AppHeader} from '../../components/AppHeader';
import {Tabs} from '../../components/Tabs';
import {Cards_CreditCard2} from '../../components/Cards.CreditCard2';
import {Cards_Pockets} from '../cards.pockets';
import style from '../cards/style';
import {Field} from 'formik';
import i18n from '../../i18next/i18n';
import Button from '../../components/Button';
import FormBody from '../../components/FormBody';
import {Form} from '../../components/Form';
import InputField from '../../components/inputFields/TextInputField';
import {ListView_FlatListItemTransactional} from '../../components/listView.FlatListItemTransactional';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {ListView} from '../../components/ListView';

export const Card_Dispute_List = (props: Props) => {
  const reduxState: ReducerTypes = useSelector((state) => state);
  const {t} = useTranslation();
  const [cardsDetails, setCardsDetails] = React.useState(
    props.route.params.cardDetails,
  );
  const [data, setData] = React.useState(props.route.params.cardDetails);
  const dispatch = useDispatch();
  React.useEffect(() => {
    callAPI();
  }, []);

  const cancel = () => {};

  const callAPI = async (val) => {
    console.log(props.route.params.vPan);
    try {
      console.log('HOPEFULL__________________________________000');
      const response = await API.API_Calls.Cards.cardClaimsInquiry({
        customerCode: reduxState.UserDetails.consumerId,
        cardId: props.route.params.vPan,
      });

      if (response.withError === true) {
        console.log('HOPEFULL__________________________________111');
        dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
        console.log('WE REACHED AFTER TH API OF LOCK BUT WITH AN ERROR');
        return;
      } else {
        console.log('HOPEFULL__________________________________22');
        dispatch(SetToast('list is displaying', 'success'));
        setData(response.body);
        console.log('called successfully');
        console.log(response.body[0]);
      }
    } catch (e) {
      console.log('first catch');
      dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
      return;
    }
  };

  const goBack = () => {
    props.navigation.goBack();
  };
  const onRefresh = async () => {
    // return new Promise(async (resolve) => {
    //   //get list and start from page 0
    //   await callAPI(1);
    //   pageDetails.current = { ...pageDetails.current, pageNumber: 1 };
    //   resolve();
    // });
  };
  const onLoadMore = async () => {
    // return new Promise(async (resolve) => {
    //   const { numberOfRecords, pageNumber, recordPerPage } = pageDetails.current;
    //   if ((pageNumber * recordPerPage) >= numberOfRecords) {
    //     resolve();
    //   } else {
    //     const newPageNumber = pageNumber + 1;
    //     await callAPI(newPageNumber);
    //     pageDetails.current = { ...pageDetails.current, pageNumber: newPageNumber };
    //     resolve();
    //   }
    // });
  };
  const itemRender = React.useCallback((x) => {
    const showData = x;

    return (
      <ListView_FlatListItemTransactional
        key={`${showData.ClaimId}_${x.index}`}
        id={showData.ClaimId}
        // iconType={showData.logoType}
        // leftIcon={showData.icon?.icon}
        // iconSettings={{
        //   bg: showData.icon?.bg,
        //   iconColor: showData.icon?.color,
        // }}
        onPress={() => {}}
        transactionType={showData.type}
        secRow={{
          leftValue: showData.subTitle,
          rightValue: showData.dateTime,
        }}
        firstRow={{
          leftValue: showData.title,
          rightValue: {
            val: showData.amount,
            currency: showData.currency,
          },
        }}
      />
    );
  }, []);
  return (
    <View style={{flex: 1, backgroundColor: AppStyles.body_bg_color_4}}>
      <AppHeader
        headerText={t('cards.disputeList')}
        leftIcon={{icon: 'Back', action: goBack}}
        style={{backgroundColor: AppStyles.primary_color_2}}
      />
      <View>
        <View style={{paddingVertical: 20}}>
          <Text
            size={6}
            weight={'bold'}
            style={{
              color: AppStyles.base_color_5,
              marginLeft: 20,
              padding: 15,
            }}>
            {t('cards.selectedCard')}
          </Text>
          <View>
            <Cards_CreditCard2
              type={'VISA'}
              cardNum={
                props.route.params.cardDetails.cardDetailsList[0].cardDetails
                  .responseCardIdentifier.vPan
              }
              userName={
                props.route.params.cardDetails.cardDetailsList[0].cardDetails
                  .fullName
              }
              maskPan={
                props.route.params.cardDetails.cardDetailsList[0].cardDetails
                  .responseCardIdentifier.maskedPan
              }
              style={style.cards}
              key={0}
            />
            <Cards_Pockets
              cardInfo={props.route.params.cardDetails}
              cardStatus={
                props.route.params.cardDetails.cardDetailsList[0].cardDetails
                  .cardStatus
              }
              cardProdact={
                props.route.params.cardDetails.cardDetailsList[0].cardProduct
                  .productCode
              }
              cardType={
                props.route.params.cardDetails.cardDetailsList[0].cardDetails
                  .userData
              }
              accountDetailsList={
                props.route.params.cardDetails.accountDetailsList
              }
            />
          </View>
          <View
            style={{
              borderTopWidth: 1,
              borderTopColor: AppStyles.base_color_7,
              padding: 15,
            }}>
            <Text
              size={6}
              weight={'bold'}
              style={{
                color: AppStyles.base_color_5,
                marginLeft: 20,
                padding: 15,
              }}>
              {t('cards.disputeTransaction')}
            </Text>
          </View>

          {
            /*show the list*/
            props.data === null ? (
              <ActivityIndicator />
            ) : (
              <ListView
                data={data}
                isSectionList={false}
                onLoadMore={onLoadMore}
                renderComponent={itemRender}
                onRefresh={onRefresh}
              />
            )
          }
        </View>
      </View>
    </View>
  );
};
