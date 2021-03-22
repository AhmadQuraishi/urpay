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
    accountDetailsList: [],
    cardType: string,
    cardProdact: string,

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
        if (cardStatusCode === "00") {
            return (<View>
                <Text
                  style={style.textColor}>{props.accountDetailsList[0].accountDetails.currency.alphaCode} {props.accountDetailsList[0].accountDetails.availableBalance}</Text>
                <Text style={style.textColor2}>{t("cards.availableLimit")}</Text>
            </View>);
        }
        const label = Util.Constants.CARDS_STATUS.forEach((elm) => {
            if (elm.value === cardStatusCode) {
                l = elm.label;
            }
        });
        return (<View><Text style={{ color: Util.Functions.ColorCode(cardStatusCode) }}>{l}</Text></View>);
    };
    const cardType = (cardTypeCode) => {

        const label = Util.Constants.CARD_TYPES[cardTypeCode];
        return (<View style-={style.textColor3}><Text style={style.textColor3}>{label}</Text></View>);
    };
    const cardProduct = (cardProductCode) => {

        const label = Util.Constants.PRODUCTS[cardProductCode];
        return (<View><Text style={style.textColor3}>{label}</Text></View>);
    };

    return (
        <View style={style.pocketContainer}>
            <View style={style.cardStatus}>
                <View>
                    {/*{props.cardInfo.accountDetailsList[0].availableBalance?<View><Text style={style.textColor}>{props.cardInfo.accountDetailsList[0].availableBalance}</Text></View>:null}*/}
                    {cardStatus(props.cardStatus)}
                    {/*{cardStatus === "pending"?<Text>{"Pending Activation"}</Text>:<Text>{props.availableBalance}</Text>}*/}
                </View>
                <View style={style.cardProduct}>
                    <View>{cardProduct(props.cardProdact)}</View>
                    <View>{cardType(props.cardType)}</View>
                </View>
            </View>
        </View>


    );
};
