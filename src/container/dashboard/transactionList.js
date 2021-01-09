// @flow
import * as React from 'react';
import {ScrollView} from 'react-native';
import API from '../../api';
import {SliderModal_Expandable} from '../../components/SliderModal.Expandable';
import {Dashboard_Headers} from './headers';
import {ListView_FlatListItemTransactional} from '../../components/listView.FlatListItemTransactional';
import {AppStyles} from '../../App.style';
import {useDispatch} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';


type Props = {};
export const Dashboard_TransactionsList = (props: Props): * => {
    const dispatch = useDispatch();
    const [txnList, setTxnList] = React.useState(null);

    React.useEffect(() => {
        getTransactionsList();
    }, []);

    const getTransactionsList = async () => {
        try {
            const response = await API.API_Calls.Transfers.transactionHistory({offset: 0, limit: 5});
            if (response.withError !== true) {
                const txn = response.body.transactions.map(x => (x.data));
                setTxnList(response.body.transactions);
            }
        } catch (e) {
            //todo we have to check if the error is empty list
        }
    };

    const seeAllAction = React.useCallback(() => {

    }, []);

    const onTxnPressed = React.useCallback(() => {

    }, []);

    if (txnList === null) {
        return null;
    }
    return (
        <SliderModal_Expandable showingHeight={140} blurBG={10} bgColor={'#fff'} bgOpacity={1}>
            <Dashboard_Headers title={'Last Transaction'} seeAllAction={seeAllAction}/>
            <ScrollView scrollEnabled={false}
                        contentContainerStyle={{padding: AppStyles.page_padding, backgroundColor: 'transparent'}}>
                <ListView_FlatListItemTransactional iconType={'text'} onPress={onTxnPressed}
                                                    secRow={{leftValue: 'Testing', rightValue: '12-Aug-20'}}
                                                    firstRow={{
                                                        leftValue: 'Khaled Jabari',
                                                        rightValue: {val: 23.34, currency: 'sar'},
                                                    }} id={2}/>
                <ListView_FlatListItemTransactional iconType={'text'} onPress={onTxnPressed}
                                                    secRow={{leftValue: 'Testing', rightValue: '12-Aug-20'}}
                                                    firstRow={{
                                                        leftValue: 'Khaled Jabari',
                                                        rightValue: {val: 23.34, currency: 'sar'},
                                                    }}
                                                    id={2}/>
                <ListView_FlatListItemTransactional iconType={'text'} onPress={onTxnPressed}
                                                    secRow={{leftValue: 'Testing', rightValue: '12-Aug-20'}}
                                                    firstRow={{
                                                        leftValue: 'Khaled Jabari',
                                                        rightValue: {val: 23.34, currency: 'sar'},
                                                    }}
                                                    id={2}/>
            </ScrollView>
        </SliderModal_Expandable>

    );
};
