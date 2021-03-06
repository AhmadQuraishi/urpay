// @flow
import * as React from 'react';
import {Text, StyleSheet, View, ScrollView, Animated, TouchableOpacity, Dimensions} from 'react-native';
import {useTranslation} from 'react-i18next';
import style from './style';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Util} from '../../util';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../App.style';
import {AddCardButton} from '../../components/AddCardButton';
import Card from '../../components/Card';
import Icon from '../../components/Icons';
import {CardDetailsContext} from '../cards';
import {SliderModal_Expandable} from '../../components/SliderModal.Expandable';

type Props = {
    cardInfo: { cardName: string, cardNumber: string, expirationDate: string, cvv: string },
};

export const Cards_Info = (props: Props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    // const cardDetailsContext = React.useContext(CardDetailsContext);
    const [data, setData] = React.useState<{ name: string, cardNumber: string, expiryDate: string, cvv: string }>(null);
    const reduxState: ReducerTypes = useSelector(state => state);

    React.useEffect(() => {

        callAPI(props.cardInfo.cardNumber);
    }, []);


    const callAPI = async (cardId) => {
        try {
            const randomKey = Util.Functions.GenerateRandomKey(16);
            const encryptedData = await Util.Functions.RSAEncryption(randomKey.base64Key, 'cardsEncryption');
            API.setHeaderData({cardEncryption: encryptedData});
            const response = await API.API_Calls.Cards.getCardsEmbossingInfo({
                vpan: cardId,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {
                for (const val in response.body) {
                    if (!response.body[val]) {
                        continue;
                    }
                    console.log('---->', val, Util.Functions.DecryptCardInformation(response.body[val], randomKey.key));
                }
            }
        } catch (e) {
            if (e?.errorCode === 'E430063') {
                if (data === null) {
                    setData([]);
                }
            } else {
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            }
        }
    };


    return (

        <SliderModal_Expandable ref={props.modalRef} showingHeight={200} totalHeight={200} blurBG={20}
                                bgColor={'#333333'}
                                bgOpacity={1}>
            <View style={style.tapAndPay}>
                <Text style={style.tapAndPayText}>{t('general.cardHolderName')}</Text>
                <Text style={style.apiText}>{props.cardInfo.cardName}</Text>
                <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                    <View>
                        <Text style={style.tapAndPayText}>{t('general.cardNumber')}</Text>
                        <Text style={style.apiNumber}>{props.cardInfo.cardNumber}</Text>
                    </View>
                    <Icon name={'Copy'} width={20} height={20} fill={AppStyles.base_color_10}/>
                </View>
                <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                    <View><Text style={style.tapAndPayText}>{t('general.expirationDate')}</Text>
                        <Text style={style.apiText}>{props.cardInfo.expirationDate}</Text>
                    </View>

                    <View><Text style={style.tapAndPayText}>{t('general.cvv')}</Text>
                        <Text style={style.apiText}>{props.cardInfo.cvv}</Text>
                    </View>
                    {data ? console.log(data) : null}
                </View>
            </View>
        </SliderModal_Expandable>


    );
};



