// @flow
import * as React from 'react';
import {Text, StyleSheet, View, ScrollView, Animated, TouchableOpacity, Dimensions} from 'react-native';
import {useTranslation} from 'react-i18next';
import style from './style';
import {AppStyles} from '../../App.style';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Util} from '../../util';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';


type Props = {
    cardStatus: string,
    availableBalance: string,
    cardType: string,
};

export const Cards_Pockets = (props: Props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    // const cardDetailsContext = React.useContext(CardDetailsContext);
    const [data, setData] = React.useState(null);
    const reduxState: ReducerTypes = useSelector(state => state);

    // React.useEffect(() => {
    //
    //   callAPI(props.cardInfo.cardNumber);
    // }, []);


    const callAPI = async (cardId) => {

    };
    const cardStatus = (cardStatusCode) => {
        let l;
        if (cardStatusCode === '00' && props.cardInfo.accountDetailsList) {
            return (<View>
                <Text
                    style={style.textColor}>{props.cardInfo.accountDetailsList[0].accountDetails.currency.alphaCode} {props.cardInfo.accountDetailsList[0].accountDetails.availableBalance}</Text>
                <Text style={style.textColor2}>{t('cards.availableLimit')}</Text>
            </View>);
        } else if (cardStatusCode === '00' && props.cardInfo.accountDetailsList) {
            console.log(Util.Constants.CARDS_STATUS);
        }
        const label = Util.Constants.CARDS_STATUS.forEach((elm) => {
            if (elm.value === cardStatusCode) {
                l = elm.label;
            }
        });
        return (<View><Text style={style.textColor}>{l}</Text></View>);
    };
    const cardType = (cardTypeCode) => {

        const label = Util.Constants.CARD_TYPES[cardTypeCode];
        return (<View style-={style.textColor}><Text style={style.textColor}>{label}</Text></View>);
    };
    const cardProduct = (cardProductCode) => {

        const label = Util.Constants.PRODUCTS[cardProductCode];
        return (<View><Text style={style.textColor}>{label}</Text></View>);
    };

    return (
        <View style={style.pocketContainer}>
            <View style={style.cardStatus}>
                <View>
                    {/*{props.cardInfo.accountDetailsList[0].availableBalance?<View><Text style={style.textColor}>{props.cardInfo.accountDetailsList[0].availableBalance}</Text></View>:null}*/}
                    {cardStatus(props.cardInfo.cardDetails.cardStatus)}
                    {/*{cardStatus === "pending"?<Text>{"Pending Activation"}</Text>:<Text>{props.availableBalance}</Text>}*/}
                </View>
                <View style={style.cardProduct}>
                    <View>{cardProduct(props.cardInfo.cardProduct.productCode)}</View>
                    <View>{cardType(props.cardInfo.cardDetails.userData)}</View>
                </View>
            </View>
        </View>


    );
};
