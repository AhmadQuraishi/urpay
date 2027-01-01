import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';

import API from 'src/api';
import { SetToast } from 'src/redux/redux.actions';
import { getUserConsumerId, getUserWallets } from 'src/redux/redux.selectors';
import { Util } from 'src/util';
import { PrivateRoutes } from 'src/v2/routes/RoutesList';
import { useCardsContext } from '../../../../../context';

const useActivateCardOTPController = () => {
    const [loading, setLoading] = useState(false);
    const [forceResend, setForceResend] = useState(false);

    const { t } = useTranslation();
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const userWallets = useSelector(getUserWallets);
    const userConsumerId = useSelector(getUserConsumerId);
    const { vpan, cardsDetails } = useCardsContext();

    const onSubmit = async (otpResponse) => {
        try {
            setLoading(true);

            // The OTP token should already be set in headers by ScreenWithOTP
            // Now proceed with card activation
            const randomKey = Util.Functions.GenerateRandomKey(16);
            const encryptedData = await Util.Functions.RSAEncryption(
                randomKey.base64Key,
                'cardsEncryption'
            );

            API.setHeaderData({ 
                cardEncryption: encryptedData,
            });

            const response = await API.API_Calls.CardsV2.cardActivationInitiate({
                walletNumber: userWallets[0].id,
                cardInfo: {
                    Vpan: vpan || '',
                    ExpiryDate: cardsDetails?.expiryDate || '',
                },
            } as any);

            if (response.withError === true) {
                dispatch(
                    SetToast(API.getErrorMessage(response.errorCode), 'danger')
                );
            } else {
                // Navigate to IVR screen (use requestId as bulkId for card activation)
                (navigation as any).navigate(PrivateRoutes.CARDS.SETTINGS.ACTIVATE.IVR, {
                    requestId: response.header?.requestId,
                });
            }
        } catch (e: any) {
            dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
        } finally {
            setLoading(false);
        }
    };

    return {
        onSubmit,
        loading,
        forceResend,
    };
};

export default useActivateCardOTPController;
