// @flow
import * as React from 'react';
import {View} from 'react-native';
import API from '../../api';
import Passcode from '../../components/Passcode';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {useDispatch, useSelector} from 'react-redux';
import type {APIResponseType, ConsumerOnBoardingResType, LoginResType} from '../../api/_types';
import {SetToast} from '../../redux/redux.actions/setToast';
import {LOGIN_STATUS, SetLoginStatus} from '../../redux/redux.actions/setLoginStatus';
import SetUserDetails from '../../redux/redux.actions/setUserDetails';
import AsyncStorage from '@react-native-community/async-storage';
import {Util} from '../../util';
import {SetLoginProcessDataAction} from '../../redux/redux.actions/loginProcessActions';
import i18n from '../../i18next/i18n';
import {useTranslation} from 'react-i18next';
import {PrivateRoutes} from '../../routes/RoutesList';


type Props = {};
export const Change_PinCode_Passcode_Confirm = (props: Props) => {
    const {t, i18n} = useTranslation();
    const reduxState: ReducerTypes = useSelector(state => state);
    const dispatch = useDispatch();
    const [submitting, setSubmitting] = React.useState(false);


    const onSubmit = React.useCallback(async (passcode) => {
console.log("REACHED IN THE PASSCODE SUBMITTING")
        return new Promise(async (resolve, reject) => {
            if (passcode !== reduxState.CardsFlow.newPinCode) {
                reject();
                dispatch(SetToast(t('authentication.messages.22'), 'warning'));
                // setSubmitting(false);
                return;
            }
            // try {
            //     const randomKey = Util.Functions.GenerateRandomKey(16);
            //     const encryptedData = await Util.Functions.RSAEncryption(randomKey.base64Key, 'cardsEncryption');
            //     const encryptedNewPin = Util.Functions.AESEncryption(reduxState.CardsFlow.newPinCode, randomKey.base64Key);
            //    const encryptedOldPin = Util.Functions.AESEncryption(reduxState.CardsFlow.oldPinCode, randomKey);
            //     API.setHeaderData({cardEncryption: encryptedData});
            //
            //     const response = await API.API_Calls.Cards.cardPinManage({
            //         vPan: reduxState.CardsFlow.vPan,
            //       //  oldPin: encryptedOldPin,
            //         newPin: encryptedNewPin,
            //         customerCode: reduxState.UserDetails.consumerId,
            //     });
            //     if (response.withError === true) {
            //         // console.log('_____________________________');
            //         // console.log('ERROR IN THE API CALL');
            //         // console.log('_____________________________');
            //         // console.log(response);
            //         // props.navigation.navigate(PrivateRoutes.CARDS.CHANGE_PIN_PASSCODE_SUCCESS);
            //         dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            //     } else {
            //
                    props.navigation.navigate(PrivateRoutes.CARDS.CHANGE_PIN_OTP,{
                        cardDetails: props.route.params.cardDetails,
                    });
            //     }
            // } catch (e) {
            //     dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
            //     reject();
            //     setSubmitting(false);
            //     return;
            // }
        });
    }, []);


    const close = () => {
        props.navigation.goBack();
    };

    return (
        <View style={{flex: 1}}>
            <Passcode submitting={false} navigation={props.navigation} close={close}
                      message={t('cards.messages.2')} onSubmit={onSubmit} route={props.route}
                      title={t('cards.renterNewPincode')}/>
        </View>
    );
};
