// @flow
import * as React from 'react';
import {ScrollView} from 'react-native';
import {SliderModal_Expandable} from '../../components/SliderModal.Expandable';
import {Dashboard_Headers} from './headers';
import {ListView_FlatListItemTransactional} from '../../components/listView.FlatListItemTransactional';
import {AppStyles} from '../../App.style';


type Props = {};
export const Dashboard_TransactionsList = (props: Props): * => {

    const seeAllAction = React.useCallback(() => {

    }, []);

    const onTxnPressed = React.useCallback(() => {

    }, []);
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
