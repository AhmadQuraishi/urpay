// @flow
import * as React from 'react';
import {View} from 'react-native';
import _style from "./_style";
import Text from "../../components/Text";
import Cards_Transaction from "../../components/Cards.TranslistCard";
import {AppStyles} from "../../App.style";


type Props = {};
export const Dashboard_TransactionsList = (props: Props): * => {
    return (
        <View>
            <Text size={5} weight={'regular'}
                  style={{marginLeft: 5, paddingVertical: 5, color: AppStyles.base_color_1}}>
                Transaction History
            </Text>
            <Cards_Transaction style={_style.spaceBetweenContainers}
                               firstRow={{
                                   leftValue: 'issue new card',
                                   rightValue: '2020-10-06',
                               }}
                               secRow={{
                                   leftLabel: 'Transactions',
                                   leftValue: 'Destination',
                                   rightValue: '-800 SAR',
                               }}
            />
            <Cards_Transaction
                firstRow={{leftValue: 'WU transfer', rightValue: '2020-10-05'}}
                secRow={{
                    leftLabel: 'Transactions',
                    leftValue: 'Destination',
                    rightValue: '-300 SAR',
                }}
            />
        </View>
    );
};
