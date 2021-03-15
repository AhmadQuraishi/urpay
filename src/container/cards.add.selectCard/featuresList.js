// @flow
import * as React from 'react';
import {View} from 'react-native';
import style from './style';
import Text from '../../components/Text';
import {Amount} from '../../components/Amount';
import {AppStyles} from '../../App.style';
import {Util} from '../../util';

type Props = {
    selectedCardIndex: number,
};
export const Cards_SelectCard_Features = (props: Props) => {

    const renderFeature = (title: string, subTitle: string, sideValue: { value: string, currency: string, type: 'currency' | 'percentage' }) => {
        return (
            <View style={style.features_item_container}>
                <View style={{paddingRight: 10}}>
                    <Text size={5} weight={'regular'} style={{marginBottom: 5}}>{title}</Text>
                    <Text size={3} weight={'regular'} style={{color: AppStyles.base_color_4}}>{subTitle}</Text>
                </View>
                {
                    sideValue.type === null ? null :
                        sideValue.type === 'currency' ?
                            <Amount amountSize={5} currencySize={2} amount={sideValue.value}
                                    currency={sideValue.currency}/>
                            :
                            <Text size={5} weight={'regular'}>{sideValue.value}%</Text>
                }
            </View>
        );
    };
    return (
        <View style={{flexDirection: 'column'}}>
            {
                Util.Constants.CARDS_PRODUCTS_LIST[props.selectedCardIndex].features.map((feature, index) => {

                        return (
                            renderFeature(feature.title, feature.subTitle, {
                                value: feature.value, currency: feature.currency,
                                type: feature.valueType,
                            })
                        );
                    },
                )
            }
        </View>
    );
};
