// @flow
import * as React from 'react';
import {StyleSheet, View, ScrollView, Animated, TouchableOpacity, Clipboard, Dimensions} from 'react-native';
import {useTranslation} from 'react-i18next';
import style from './style';
import API from '../../api';
import {SetToast} from '../../redux/redux.actions/setToast';
import {Util} from '../../util';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import {AppStyles} from '../../App.style';
import Icon from '../../components/Icons';
import {SliderModal} from '../../components/SliderModal';
import Passcode from '../../components/Passcode';
import Text from '../../components/Text';
import {PrivateRoutes} from '../../routes/RoutesList';
import {SliderModal_Expandable} from '../../components/SliderModal.Expandable';
import Button from '../../components/Button';


type Props = {
    close: ()=>void,
    cardInfo: { cardName: string, cardNumber: string, expirationDate: string, cvv: string },
};

export const Cards_Info = (props: Props) => {
    const {t} = useTranslation();
    const dispatch = useDispatch();
    // const cardDetailsContext = React.useContext(CardDetailsContext);
    const [data, setData] = React.useState<{ name: string, cardNumber: string, expiryDate: string, cvv: string }>(null);
    const reduxState: ReducerTypes = useSelector(state => state);
    const [passed, setPassed] = React.useState(false);
    const [submitting, setSubmitting] = React.useState(false);
    const isPasscodePassed = React.useRef(false);
    const height = Dimensions.get('window').height;
    const [heighted, setHeighted] = React.useState(height);
    const passcodeRef = React.useRef();
    const detailsRef = React.useRef();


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
                let obj = {};
                for (const val in response.body) {
                    if (!response.body[val]) {
                        continue;
                    }
                    console.log('---->', val, Util.Functions.DecryptCardInformation(response.body[val], randomKey.key));
                    obj[val] = Util.Functions.DecryptCardInformation(response.body[val], randomKey.key);

                }
                setData(obj);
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
    const onSubmit = React.useCallback(async (passcode) => {
        return new Promise(async (resolve, reject) => {
            setSubmitting(true);
            try {
                let consumerCode = await API.API_Calls.Authentication.consumerPrivilege({
                    password: passcode,
                    userName: reduxState.UserDetails.poiNumber,
                });
                if (consumerCode.withError === true) {
                    dispatch(SetToast(API.getErrorMessage(consumerCode.errorCode), 'danger'));
                    reject();
                    setSubmitting(false);
                    return;
                } else {
                    console.log('worked well passcode');
                    // detailsRef.current.close()
                    setHeighted(200);
                    setSubmitting(false);
                    setPassed(true);

                }
            } catch (e) {
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                reject();
            }

        });
    }, []);

    const close = () => {
        setPassed(null);
        props.close();

    };

    const date = (val) => {

        if (props.cardInfo) {
            let date = new Date(val);
            let mm = date.getMonth() + 1;
            let yyyy = date.getFullYear().toString();

            if (mm < 10) {
                mm = '0' + mm;
            }

            return mm + '/' + yyyy.substring(2, 4);
        }


    };

    if (passed) {
        return (
            <SliderModal selectedHeightIndex={1} isModal={false}
                         bgColor={'#000'}
                         heightSizes={[Util.Functions.GetDeviceDimensions().height * 0.5]}>
                <View style={{
                    flexDirection: 'row',
                    paddingHorizontal: 30,
                    paddingVertical:30,
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}><TouchableOpacity onPress={props.onStateChange}>
                    <Icon name={'Cancel'} width={15} height={15} fill={AppStyles.base_color_4}
                    /></TouchableOpacity>
                    <Text size={5}
                          style={{
                              alignSelf: 'center',
                              textAlign: 'center',
                              marginTop: -5,
                              color: AppStyles.base_color_6,
                          }}>
                        {t('cards.cardInfo')}
                    </Text><View></View></View>
                {data ? <View style={style.tapAndPay}>
                    <View/>
                    <View style={{flexDirection: 'column', justifyContent: 'space-between'}}>
                        <Text style={style.tapAndPayText}>{t('general.cardHolderName')}</Text>
                    </View>
                    <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                        <Text style={style.apiText}>{props.cardInfo.cardName}</Text>
                        <TouchableOpacity onPress={() => Clipboard.setString(props.cardInfo.cardName)}>
                            <Icon name={'Copy'} width={20} height={20} fill={AppStyles.base_color_10}
                                  onPress={() => Clipboard.setString(props.cardInfo.cardName)}/></TouchableOpacity>
                    </View>
                    <View style={{flexDirection: 'column', justifyContent: 'space-between'}}>
                        <Text style={style.tapAndPayText}>{t('general.cardNumber')}</Text>
                        <View>
                            <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                                <Text style={style.apiNumber}>{data.clearPan}</Text>
                                <TouchableOpacity onPress={() => Clipboard.setString(data.clearPan)}>
                                    <Icon name={'Copy'} width={20} height={20} fill={AppStyles.base_color_10}
                                          onPress={() => Clipboard.setString(data.clearPan)}/></TouchableOpacity>
                            </View>
                        </View>

                    </View>
                    <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                        <View><Text style={style.tapAndPayText}>{t('general.expirationDate')}</Text>
                            <Text
                                style={style.apiText}>{date(props.cardInfo.expirationDate)}</Text>
                        </View>

                        <View><Text style={style.tapAndPayText}>{t('general.cvv')}</Text>
                            <Text style={style.apiText}>{data.cvv2}</Text>
                        </View>
                    </View>
                </View> : null}
                {/*<Button label={"Close Info"} action={props.onStateChange}*/}
                {/*        style={{marginTop: 20, alignSelf: 'center',backgroundColor:"transparent",*/}
                {/*          borderRadius: 15,*/}
                {/*          padding: 10,*/}
                {/*  borderWidth: 1,*/}
                {/*  borderColor: AppStyles.base_color_4}}/>*/}
            </SliderModal>
        );
    } else {
        return (
            <><SliderModal closeOnClickOutside={false} showClose={true} ref={detailsRef} heightSizes={[heighted]}
                           blurBG={0}
                           bgColor={'#333333'} selectedHeightIndex={1} isModal={true}
                           closeIconColor={'white'}
                           bgOpacity={1} onClose={props.onStateChange} animationType={'slide'}>
                <Passcode submitting={false} navigation={props.navigation} close={close}
                          message={t('authentication.messages.4')} onSubmit={onSubmit}
                          route={props.route}
                          forgotPasswordVisable={false}
                          forgotPasswordAction={() => {
                          }}
                          title={t('authentication.passcode')}/></SliderModal>
            </>
        );


    }
    ;
};



