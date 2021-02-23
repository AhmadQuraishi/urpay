// @flow
import * as React from 'react';
import {View} from 'react-native';
import _ from 'lodash';
import style from './style';
import API from '../../api';
import {AppHeader} from '../../components/AppHeader';
import {useTranslation} from 'react-i18next';
import Text from '../../components/Text';
import {AppStyles} from '../../App.style';
import {Pages_TransactionalDetails} from '../../components/Pages.TransactionalDetails';
import {useDispatch, useSelector} from 'react-redux';
import {SetToast} from '../../redux/redux.actions/setToast';
import type {ReducerTypes} from '../../redux/redux.reducers';
import {Util} from '../../util';
import {ActivityIndicator} from '../../components/ActivityIndicator';
import {PrivateRoutes} from '../../routes/RoutesList';
import {SetIsTabsShowing} from '../../redux/redux.actions/setIsMenuShow';
import Constants from '../../util/constants';

type DataStateType = {
    id: string,
    topContainer: { key1: string, value1: string, key2: string, value2: string }[],
    bottomContainer: { key1: string, value1: string, key2: string, value2: string }[],
    actionsList: string[],
}
type Props = null | {
    route: {
        params: {
            id: string,
        }
    }
};
export const Requests_RequestDetails = (props: Props): * => {
    const reduxState: ReducerTypes = useSelector(state => state);
    const {t, i18n} = useTranslation();
    const dispatch = useDispatch();
    const [data, setData] = React.useState<DataStateType>(null);

    React.useEffect(() => {
        dispatch(SetIsTabsShowing(false));
        const params = props.route.params;
        getTxnDetails(params.id);
        return (() => {
            dispatch(SetIsTabsShowing(true));
        });
    }, []);

    const getTxnDetails = async (id: string) => {
        try {
            const response = await API.API_Calls.MoneyRequest.moneyRequestDetailsInquiry({
                moneyRequestId: id,
            });
            if (response.withError === true) {
                dispatch(SetToast(API.getErrorMessage(response.errorCode), 'danger'));
            } else {
                const isSend = response.body.requesterWalletNumber === reduxState.UserDetails.wallets[0].id;
                const dateTimeFormat = response.body.requestDateAndTime.format(`${Util.Constants.DATE_FORMAT} ${Util.Constants.TIME_FORMAT}`);
                const receiverName = i18n.language === 'en' ? response.body.receiverNameEn : response.body.receiverNameAr;
                const senderName = i18n.language === 'en' ? response.body.requesterNameEn : response.body.requesterNameAr;
                const receiverSenderLabel = isSend ? receiverName : senderName;
                const purposeOfTransfer = _.find(Util.Constants.PURPOSE_OF_TRANSFER, {value: response.body.transactionPurpose});
                setData({
                    id: id,
                    topContainer: [
                        {
                            key1: t('requests.type'),
                            value1: t('requests.paymentRequest'),
                            key2: t('requests.category'),
                            value2: isSend ? t('requests.sent') : t('requests.received'),
                        },
                        {
                            key1: t('requests.regNo'),
                            value1: id,
                            key2: t('requests.date'),
                            value2: dateTimeFormat,
                        },
                        {
                            key1: isSend ? t('requests.sentTo') : t('requests.receivedFrom'),
                            value1: receiverSenderLabel,
                            key2: `${t('requests.amountIn')} ${response.body.amount.currency}`,
                            value2: Util.Functions.MoneyFormat(response.body.amount.value),
                        },
                    ],
                    bottomContainer: [
                        ...isSend ? response.body.receiverMobileNumber ? [
                            {
                                key1: t('requests.receivedMobile'),
                                value1: response.body.receiverMobileNumber,
                                key2: ' ',
                                value2: ' ',
                            },
                        ] : [] : [],
                        ...isSend === false ? response.body.requesterMobileNumber ? [
                            {
                                key1: t('requests.senderMobile'),
                                value1: response.body.requesterMobileNumber,
                                key2: ' ',
                                value2: ' ',
                            },
                        ] : [] : [],
                        {
                            key1: t('requests.purposeOfTransfer'),
                            value1: purposeOfTransfer?.label,
                            key2: t('requests.note'),
                            value2: response.body.transactionDescription,
                        },
                    ],
                    actionsList: [Util.Constants.ACTIONS_LIST.SHARE],
                });
            }
        } catch (e) {
            // setData({});
            console.log(e);
            dispatch(SetToast(API.getErrorMessage(e.errorCode), 'danger'));
        }
    };

    const goBack = React.useCallback(() => {
        props.navigation.goBack();
    }, []);

    const share = () => {
        Util.Functions.Share('TXN Details');
    };

    const split = () => {
        props.navigation.navigate(PrivateRoutes.DASHBOARD.SPLIT_BILL, {id: data.id});
    };

    const actionsList = () => {
        if (data === null) {
            return [];
        }
        return data.actionsList.map(action => {
            switch (action) {
                case Util.Constants.ACTIONS_LIST.SHARE:
                    return ({
                        label: t('general.share'),
                        icon: 'Share',
                        action: share,
                    });
                case Util.Constants.ACTIONS_LIST.SPLIT:
                    return ({
                        label: t('general.split'),
                        icon: 'SplitBill',
                        action: split,
                    });
                default:
                    return ({
                        label: t('general.share'),
                        icon: 'Share',
                        action: share,
                    });

            }
        });
    };

    return (
        <Pages_TransactionalDetails pageTitle={'Request Details'} onGoBack={goBack}
                                    topContainerRowsData={data?.topContainer}
                                    actionsList={actionsList()}
                                    bottomContainerRowsData={data?.bottomContainer}/>
    );
};
