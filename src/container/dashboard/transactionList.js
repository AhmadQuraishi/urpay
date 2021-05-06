// @flow
import * as React from 'react';
import {ScrollView, View, TouchableOpacity} from 'react-native';
import API from '../../api';
import {SliderModal_Expandable} from '../../components/SliderModal.Expandable';
import {Dashboard_Headers} from './headerText';
import {ListView_FlatListItemTransactional} from '../../components/listView.FlatListItemTransactional';
import {AppStyles} from '../../App.style';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {Util} from '../../util';
import {useNavigation} from '@react-navigation/core';
import {PrivateRoutes} from '../../routes/RoutesList';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {EmptyView} from '../../components/ListView/emptyView';
import {useTranslation} from 'react-i18next';
import Text from '../../components/Text';


type Props = {
    modalRef?: any,
    txnListStatus: (empty: boolean)=>void,//used to let parent know if we have transactions
};
export const Dashboard_TransactionsList = (props: Props): * => {
    const dispatch = useDispatch();
    const {t} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const modalRef = React.useRef();
    const navigation = useNavigation();
    const [txnList, setTxnList] = React.useState(null);

    React.useEffect(() => {
        getTransactionsList();
    }, []);

    const getTransactionsList = async () => {
        try {
            const data = [];
            const response = await API.API_Calls.Transfers.transactionHistory({
                offset: 0,
                limit: 5,
                walletNum: reduxState.UserDetails.wallets[0].id,
            });
            if (response.withError !== true) {
                for (let x = 0; x < response.body.transactions.length; x++) {
                    const dataToMerge = response.body.transactions[x].data;
                    data.push(...dataToMerge);
                }
                if (data.length === 0) {
                    props.modalRef.current.close();
                } else {
                    setTxnList(data);
                }
            }
        } catch (e) {
            setTxnList([]);
            props.modalRef.current.close();
            props.txnListStatus(false);
            //todo we have to check if the error is empty list
        }
    };

    const seeAllAction = React.useCallback(() => {
        navigation.push(PrivateRoutes.DASHBOARD.TRANSACTIONS_LIST);
    }, []);

    const onTxnPressed = React.useCallback((id) => {
        props.modalRef.current.returnToInitial();
        navigation.push(PrivateRoutes.DASHBOARD.TRANSACTION_DETAILS, {txnId: id});
    }, []);

    return (
        <SliderModal_Expandable ref={props.modalRef} showingHeight={160} totalHeight={400} blurBG={10} bgColor={'#fff'}
                                bgOpacity={1}>
            {/*<Dashboard_Headers title={t('dashboard.lastTxn')} seeAllAction={seeAllAction}/>*/}

            <Text size={5} style={{textAlign: 'center', marginTop: -5, color: AppStyles.base_color_6}}>
                {t('dashboard.lastTxn')}
            </Text>
            {
                txnList === null ?
                    <ActivityIndicator style={{marginTop: 20}}/> :
                    <ScrollView scrollEnabled={false}
                                contentContainerStyle={{
                                    padding: AppStyles.page_padding,
                                    backgroundColor: 'transparent',
                                }}>
                        {
                            txnList && txnList.length ?
                                <View>
                                    {
                                        txnList.map((x, index) => {
                                            const data = Util.Functions.GetTransactionListData(x);
                                            return (
                                                <ListView_FlatListItemTransactional key={`${data.id}_${index}`}
                                                                                    id={data.id}
                                                                                    iconType={data.logoType}
                                                                                    leftIcon={data.icon?.icon}
                                                                                    iconSettings={{
                                                                                        bg: data.icon?.bg,
                                                                                        iconColor: data.icon?.color,
                                                                                    }}
                                                                                    onPress={onTxnPressed}
                                                                                    transactionType={data.type}
                                                                                    secRow={{
                                                                                        leftValue: data.subTitle,
                                                                                        rightValue: data.dateTime,
                                                                                    }}
                                                                                    firstRow={{
                                                                                        leftValue: data.title,
                                                                                        rightValue: {
                                                                                            val: data.amount,
                                                                                            currency: data.currency,
                                                                                        },
                                                                                    }}/>
                                            );

                                        })
                                    }
                                    <TouchableOpacity onPress={seeAllAction}
                                                      hitSlop={{top: 5, bottom: 5, left: 5, right: 5}}>
                                        <Text size={5}
                                              style={{textAlign: 'center', color: AppStyles.primary_color_2}}>
                                            {t('dashboard.seeAll')}
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                                : <EmptyView/>
                        }
                    </ScrollView>

            }
        </SliderModal_Expandable>

    );
};
;
;
