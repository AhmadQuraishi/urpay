import { useCallback, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Util } from 'urpay/utils';
import { SetToast } from 'urpay/redux/redux.actions';
import API from 'urpay/api';
import { getUserConsumerId } from 'urpay/redux/redux.selectors';

const useController = () => {
    const [isLoading, setIsLoading] = useState(false);
    const { t, i18n } = useTranslation();
    const navigation = useNavigation<any>();
    const dispatch = useDispatch();
    const consumerId = useSelector(getUserConsumerId);

    const onSubmit = useCallback(async (passcode: string) => {
        return new Promise(async (resolve, reject) => {
            setIsLoading(true);
            try {
                // Validate passcode with soft login
                await Util.SharedProcess.softLogin({
                    passcode: passcode,
                    lang: i18n.language,
                });

                // Enable biometric
                await Util.Functions.EnabledBio(consumerId, passcode);

                // Save biometric status to AsyncStorage
                await AsyncStorage.setItem(Util.Constants.ASYNC_STORAGE_KEYS.BIO, 'true');

                // Show success toast
                dispatch(SetToast(t('authentication.messages.29'), 'success'));

                // Navigate back
                navigation.goBack();
                resolve(true);
            } catch (e: any) {
                dispatch(SetToast(API.getErrorMessage(e.errorCode, e), 'danger'));
                reject();
            } finally {
                setIsLoading(false);
            }
        });
    }, [consumerId, dispatch, i18n.language, navigation, t]);

    return {
        isLoading,
        onSubmit,
    };
};

export default useController;
